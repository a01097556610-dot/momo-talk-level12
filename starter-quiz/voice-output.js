'use strict';
// MOMO TALK teacher output. Never attach to microphones, effects or separate BGM.
(()=>{
 const AudioCtor=window.AudioContext||window.webkitAudioContext;
 if(!AudioCtor)return;
 const GAIN=Math.pow(10,8/20), routes=new Map(), bypassed=new WeakSet();
 let ctx;
 const live=s=>!!s?.getAudioTracks?.().some(t=>t.readyState==='live');
 const eligible=e=>e instanceof HTMLMediaElement&&(
   ['remoteAudio','voice','lessonTutorVideo','lessonVideo'].includes(e.id)||
   e.dataset.sidaVoice==='1'
 );
 const energy=b=>{let s=0;for(const x of b)s+=x*x;return s/b.length};
 function restore(e){
   const r=routes.get(e);if(!r)return;
   routes.delete(e);clearInterval(r.watch);
   r.out.gain.value=0;
   for(const n of r.nodes)try{n.disconnect()}catch{}
   if(r.active&&e.muted)e.muted=r.originalMute;
   // Captured tracks belong to our route; a peer's remote track does not.
   if(r.captured)for(const t of r.stream.getTracks())try{t.stop()}catch{}
 }
 function activate(e){
   if(!eligible(e)||e.paused||e.ended||bypassed.has(e)||!ctx||ctx.state!=='running')return;
   const prior=routes.get(e);
   if(prior){
     if(!live(prior.stream)||(!prior.captured&&prior.stream!==e.srcObject))restore(e);
     else return;
   }
   if(e.muted||e.volume===0)return;
   let stream=e.srcObject,captured=false,nodes=[];
   try{
     if(!live(stream)){
       const capture=e.captureStream||e.mozCaptureStream;
       if(typeof capture!=='function'||e.readyState<2)return;
       stream=capture.call(e);captured=true;
       if(!live(stream)){for(const t of stream.getTracks())t.stop();return;}
     }
     const c=ctx,source=c.createMediaStreamSource(stream);nodes.push(source);
     const input=c.createAnalyser();nodes.push(input);input.fftSize=1024;
     const gain=c.createGain();nodes.push(gain);gain.gain.value=GAIN;
     const limiter=c.createDynamicsCompressor();nodes.push(limiter);
     limiter.threshold.value=-3;limiter.knee.value=0;limiter.ratio.value=20;
     limiter.attack.value=.003;limiter.release.value=.12;
     const output=c.createAnalyser();nodes.push(output);output.fftSize=1024;
     const out=c.createGain();nodes.push(out);out.gain.value=0;
     source.connect(input);input.connect(gain);gain.connect(limiter);limiter.connect(output);output.connect(out);out.connect(c.destination);
     const a=new Float32Array(input.fftSize),b=new Float32Array(output.fftSize);
     const r={stream,captured,nodes,out,active:false,originalMute:e.muted,missing:0,quiet:0,confirmed:0};
     routes.set(e,r);
     // Wait for real audio on both sides before disabling the native output.
     // During silence, native playback still works before the switch.
     r.watch=setInterval(()=>{
       if(routes.get(e)!==r)return;
       if(!captured&&e.srcObject!==stream){restore(e);activate(e);return;}
       if(c.state!=='running'||e.paused||e.ended||!e.isConnected||!live(stream)){restore(e);return;}
       try{
         input.getFloatTimeDomainData(a);output.getFloatTimeDomainData(b);
         const i=energy(a),o=energy(b);
         if(!r.active){
           if(e.muted||e.volume===0){restore(e);return;}
           if(i>1e-7&&o>1e-10){
             r.active=true;e.muted=true;out.gain.value=e.volume;
           }
         }else{
           if(!e.muted){bypassed.add(e);restore(e);return;}
           if(i>1e-7&&o<1e-10){if(++r.missing>=5){bypassed.add(e);restore(e);return;}}
           else r.missing=0;
           // Some media-capture implementations lose the signal after muting.
           // Restore native playback after sustained silence in captured media.
           if(captured&&r.confirmed<2){
             if(i>1e-7&&o>1e-10){r.confirmed++;r.quiet=0;}
             else if(++r.quiet>=12){bypassed.add(e);restore(e);return;}
           }
           out.gain.value=e.volume;
         }
       }catch{bypassed.add(e);restore(e)}
     },125);
   }catch{
     for(const n of nodes)try{n.disconnect()}catch{}
     if(captured)for(const t of stream?.getTracks?.()||[])try{t.stop()}catch{}
   }
 }
 function scan(){for(const e of document.querySelectorAll('audio,video'))activate(e)}
 function unlock(){
   try{
     if(!ctx||ctx.state==='closed'){
       ctx=new AudioCtor();
       ctx.addEventListener('statechange',()=>{
         if(ctx.state==='running')scan();
         else for(const e of [...routes.keys()])restore(e);
       });
     }
     if(ctx.state==='running')scan();
     else ctx.resume().then(()=>{if(ctx.state==='running')scan()}).catch(()=>{});
   }catch{}
 }
 for(const name of ['pointerdown','touchend','keydown','click'])window.addEventListener(name,unlock,{capture:true,passive:true});
 for(const name of ['play','playing','loadeddata','canplay'])document.addEventListener(name,ev=>activate(ev.target),true);
 for(const name of ['pause','ended','emptied','abort','error'])document.addEventListener(name,ev=>{
   if(eligible(ev.target)){restore(ev.target);bypassed.delete(ev.target);}
 },true);
 window.addEventListener('pagehide',()=>{for(const e of [...routes.keys()])restore(e)});
})();
