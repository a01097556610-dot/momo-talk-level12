'use strict';
// Opt-in experimental speaker output: loaded only by /volume-trial.
// Do not re-route the microphone or replace the remote audio element's stream.
(()=>{
 const player=document.getElementById('remoteAudio');
 const button=document.getElementById('voiceBoost');
 const note=document.getElementById('voiceBoostNote');
 if(!player||!button||!note)return;
 let context,route=null,busy=false,watch=null;
 const normal='🔊 음량 강화 시험 (+4dB)';
 function restore(message='기존 음량으로 돌아왔어요.'){
   const old=route;route=null;
   clearInterval(watch);watch=null;
   if(old){
     if(old.onState)old.context.removeEventListener('statechange',old.onState);
     for(const n of old.nodes)try{n.disconnect();}catch{}
   }
   player.muted=false;player.volume=1;
   button.textContent=normal;note.textContent=message;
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
     const gain=c.createGain();nodes.push(gain);gain.gain.value=1.6;
     const limiter=c.createDynamicsCompressor();nodes.push(limiter);
     limiter.threshold.value=-3;limiter.knee.value=0;limiter.ratio.value=20;
     limiter.attack.value=.003;limiter.release.value=.12;
     source.connect(gain);gain.connect(limiter);limiter.connect(c.destination);
     // Unlike the failed experiment, output directly to the speakers, not a
     // new MediaStreamDestination. Keep the original element and stream alive.
     const r={context:c,stream,nodes,onState:null};
     r.onState=()=>{if(route===r&&c.state!=='running')restore('음량 강화가 중단되어 기존 음성으로 돌아왔어요.');};
     c.addEventListener('statechange',r.onState);
     route=r;player.muted=true;
     button.textContent='🔉 기존 음량으로 돌아가기';
     note.textContent='강화 시험 중입니다. 잘 들리지 않으면 위 버튼을 눌러 바로 되돌리세요.';
     watch=setInterval(()=>{
       if(route===r&&(player.srcObject!==stream||!stream.getAudioTracks().some(t=>t.readyState==='live')))restore('음성 연결이 종료되어 기존 음량으로 돌아왔어요.');
     },300);
   }catch{
     for(const n of nodes)try{n.disconnect();}catch{}
     restore('이 기기에서 음량 강화가 지원되지 않아 기존 음성을 유지합니다.');
   }finally{busy=false;button.disabled=false;}
 };
 window.addEventListener('pagehide',()=>restore());
})();
