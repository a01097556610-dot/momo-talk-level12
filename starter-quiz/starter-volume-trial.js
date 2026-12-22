'use strict';
// Opt-in experimental speaker output: loaded only by /volume-trial.
// Do not re-route the microphone or replace the remote audio element's stream.
(()=>{
 const player=document.getElementById('remoteAudio');
 const button=document.getElementById('voiceBoost');
 const note=document.getElementById('voiceBoostNote');
 const meter=document.getElementById('voiceBoostMeter');
 if(!player||!button||!note||!meter)return;
 let context,route=null,busy=false,watch=null;
 const normal='🔊 음량 강화 시험 (+8dB)';
 const TARGET_GAIN=2.5; // approximately +8 dB pre-limiter, not a promise of speaker loudness
 function meanSquare(buf){let x=0;for(const sample of buf)x+=sample*sample;return x/buf.length;}
 const db=energy=>10*Math.log10(Math.max(energy,1e-12));
 function restore(message='기존 음량으로 돌아왔어요.'){
   const old=route;route=null;
   clearInterval(watch);watch=null;
   if(old){
     if(old.onState)old.context.removeEventListener('statechange',old.onState);
     for(const n of old.nodes)try{n.disconnect();}catch{}
   }
   player.muted=false;player.volume=1;
   button.textContent=normal;note.textContent=message;meter.hidden=true;meter.textContent='';
 }
 button.onclick=async()=>{
   if(busy)return;
   if(route){restore();return;}
   const stream=player.srcObject;
   if(!stream?.getAudioTracks?.().some(t=>t.readyState==='live')){
     note.textContent='시다의 음성 수업이 연결된 뒤 눌러 주세요.';return;
   }
   busy=true;button.disabled=true;
   const nodes=[];
   try{
     const AudioCtor=window.AudioContext||window.webkitAudioContext;
     if(!AudioCtor)throw Error('unavailable');
     if(!context||context.state==='closed')context=new AudioCtor();
     const c=context;
     // Call resume inside this explicit button gesture. Bound any stalled resume.
     let delay;
     try{await Promise.race([c.resume(),new Promise((_,reject)=>{delay=setTimeout(()=>reject(Error('resume timeout')),2000);})]);}
     finally{clearTimeout(delay);}
     if(c.state!=='running'||player.srcObject!==stream)throw Error('inactive');
     const source=c.createMediaStreamSource(stream);nodes.push(source);
     const input=c.createAnalyser();nodes.push(input);input.fftSize=2048;
     const gain=c.createGain();nodes.push(gain);gain.gain.value=TARGET_GAIN;
     const limiter=c.createDynamicsCompressor();nodes.push(limiter);
     limiter.threshold.value=-3;limiter.knee.value=0;limiter.ratio.value=20;
     limiter.attack.value=.003;limiter.release.value=.12;
     const output=c.createAnalyser();nodes.push(output);output.fftSize=2048;
     source.connect(input);input.connect(gain);gain.connect(limiter);limiter.connect(output);output.connect(c.destination);
     const inData=new Float32Array(input.fftSize),outData=new Float32Array(output.fftSize),recent=[];
     let silentOutput=0;
     // Unlike the failed experiment, output directly to the speakers, not a
     // new MediaStreamDestination. Keep the original element and stream alive.
     const r={context:c,stream,nodes,onState:null};
     r.onState=()=>{if(route===r&&c.state!=='running')restore('음량 강화가 중단되어 기존 음성으로 돌아왔어요.');};
     c.addEventListener('statechange',r.onState);
     route=r;player.muted=true;
     button.textContent='🔉 기존 음량으로 돌아가기';
     note.textContent='강화 시험 중입니다. 잘 들리지 않으면 위 버튼을 눌러 바로 되돌리세요.';
     meter.hidden=false;meter.textContent='시다의 발화 신호를 기다리는 중…';
     watch=setInterval(()=>{
       if(route!==r)return;
       if(player.srcObject!==stream||!stream.getAudioTracks().some(t=>t.readyState==='live')){
         restore('음성 연결이 종료되어 기존 음량으로 돌아왔어요.');return;
       }
       // Only measure anonymous signal energy locally. Never record/upload audio.
       try{
         input.getFloatTimeDomainData(inData);output.getFloatTimeDomainData(outData);
         const a=meanSquare(inData),b=meanSquare(outData);
         // Ignore pauses so the estimate is not distorted by silent frames.
         if(a<0.0001)return;
         if(b<1e-10){
           if(++silentOutput>=5)restore('강화 출력 신호가 없어 기존 음성으로 자동 복구했어요.');
           return;
         }
         silentOutput=0;recent.push([a,b]);if(recent.length>12)recent.shift();
         const aAvg=recent.reduce((acc,v)=>acc+v[0],0)/recent.length;
         const bAvg=recent.reduce((acc,v)=>acc+v[1],0)/recent.length;
         const delta=db(bAvg)-db(aAvg);
         meter.textContent='신호 측정: '+db(aAvg).toFixed(1)+' → '+db(bAvg).toFixed(1)+' dBFS ('+(delta>=0?'+':'')+delta.toFixed(1)+'dB)';
       }catch{
         // An unavailable meter must not interrupt otherwise valid audio playback.
         meter.hidden=true;
       }
     },125);
   }catch{
     for(const n of nodes)try{n.disconnect();}catch{}
     restore('이 기기에서 음량 강화가 지원되지 않아 기존 음성을 유지합니다.');
   }finally{busy=false;button.disabled=false;}
 };
 window.addEventListener('pagehide',()=>restore());
})();
