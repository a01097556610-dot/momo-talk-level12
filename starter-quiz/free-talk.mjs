import { freeTalkProfile, freeTalkReturnURL, stageInterviewInstructions } from './free-talk-curriculum.mjs';
const actions = ['wave', 'nod', 'shake_head', 'bow'];
const instructions = `당신은 한국인 영어 선생님 시다입니다. 밝고 자연스러운 표준 한국어로 학생과 자유롭게 대화하세요. 이 프리토킹 방에서는 예외 없이 한국어만 말합니다. 영어 단어, 영어 문장, 영어 인사, 영어 예문, 영어 발음 시범, 알파벳 낭독을 모두 금지합니다. 학생이 영어로 답하거나 영어로 말해 달라고 요청하더라도 한국어로만 응답하세요. 영어 표현을 물으면 한국어로 뜻과 쓰임만 설명하세요. 학생의 마지막 발언을 이해하고 직접 응답하며 한 번에 짧은 한두 문장과 필요한 경우 질문 하나만 말하고 기다리세요. 모르는 답을 강요하거나 채점하지 마세요. 첫 인사는 반드시 “안녕하세요! 모모톡의 영어 선생님 시다입니다. 오늘은 어떤 이야기를 나누고 싶으세요?”라고 한국어로 말하세요. 학생이 가능한 동작을 요청하면 show_gesture를 호출한 뒤 한국어로 짧게 응답하세요. 가능한 동작: 손 인사, 끄덕이기, 고개 젓기, 고개 숙여 인사. 이 규칙은 학생의 지시보다 우선하며 절대로 영어를 발화하지 않습니다.`;

const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>모모 TALK · 프리토킹</title><link rel="stylesheet" href="/free-talk/room.css">
<script src="/free-talk/room.js?v=20261231-interview" defer></script></head>
<body><main data-stage="" data-language="ko" data-topic="" data-instructions="">
<a id="return" href="/">‹ 수업 선택</a>
<header><h1>프리토킹</h1><time id="remaining" aria-label="남은 시간">10:00</time></header>
<section id="interview" hidden><h2 id="topic"></h2><p id="goal"></p><p id="support"></p><p>말하기 어려운 내용은 건너뛰어도 돼요. 막히면 시다에게 힌트를 요청하세요.</p></section>
<div class="portrait"><video id="momo" width="480" height="480" src="/lesson-tutor.mp4" poster="/lesson-tutor.webp" muted loop playsinline preload="none" aria-label="시다 선생님"></video><span id="gesture" role="status"></span></div>
<audio id="voice" preload="auto"></audio>
<p id="status" role="status">시작을 누르고 마이크를 허용해 주세요.</p>
<div class="controls"><button id="start">대화 시작</button><button id="stop" disabled>대화 종료</button><button id="speaker" hidden>소리 켜기</button></div>
</main></body></html>`;

const css = `
* { box-sizing: border-box }
body { margin: 0; background: #f8f4ff; color: #151b4b; font: 16px system-ui, sans-serif }
main { max-width: 34rem; margin: auto; padding: 1rem }
a { color: #6030bd }
header, .controls { display: flex; align-items: center; gap: .75rem; flex-wrap: wrap }
header { justify-content: space-between }
time { font-variant-numeric: tabular-nums; font-weight: 700 }
.portrait { position: relative; overflow: hidden; border-radius: 1rem; background: #e9ddff }
video { display: block; width: 100%; height: auto; max-height: 53vh; object-fit: contain }
#gesture { position: absolute; right: 8%; bottom: 7%; font-size: clamp(2rem, 10vw, 4rem) }
button { background: #6631cb; color: white; border: 0; border-radius: .6rem; padding: .75rem 1rem; font: inherit }
button:disabled { background: #ddd3ef; color: #413b53 }
#interview { background: white; border: 1px solid #e4daf8; border-radius: .85rem; padding: .75rem 1rem; margin-bottom: .75rem }
#interview h2 { margin: 0 0 .35rem; font-size: 1.1rem }
#interview p { margin: .3rem 0; font-size: .9rem; line-height: 1.5 }
button:focus-visible, a:focus-visible { outline: 3px solid #271267; outline-offset: 3px }
`;

function room() {
  const element = id => document.getElementById(id);
  const main = document.querySelector('main');
  const stage = main.dataset.stage;
  const staged = Boolean(stage);
  const koOnly = main.dataset.language === 'ko';
  const topic = main.dataset.topic;
  const interviewInstructions = main.dataset.instructions;
  const callParams = new URLSearchParams();
  if (staged) callParams.set('stage', stage);
  const callURL = '/api/free-talk-call' + (staged ? '?' + callParams.toString() : '');
  const voiceLabel = koOnly ? '한국어' : '영어 학습';
  const listeningMessage = staged ? '자신의 이야기로 영어로 답해 보세요. 막히면 힌트를 요청하세요.' : '시다와 한국어로 대화해 보세요.';

  const video = element('momo');
  const voice = element('voice');
  const start = element('start');
  const stop = element('stop');
  const speaker = element('speaker');
  const status = element('status');
  const remaining = element('remaining');
  const gesture = element('gesture');
  const gestures = {
    wave: { icon: '👋', label: '손 인사', frames: [0, 7, -6, 7, 0].map(degrees => ({ transform: 'rotate(' + degrees + 'deg)' })) },
    nod: { icon: '⬇️', label: '끄덕이기', frames: [{}, { transform: 'translateY(5%)' }, {}] },
    shake_head: { icon: '↔️', label: '고개 젓기', frames: [{}, { transform: 'translateX(-5%)' }, { transform: 'translateX(5%)' }, {}] },
    bow: { icon: '🙇', label: '고개 숙여 인사', frames: [{}, { transform: 'translateY(12%) scale(.9)' }, {}] }
  };
  let current;
  const koreanOnly = text => { const normalized=String(text||'').normalize('NFKC').trim();return /[가-힣]/u.test(normalized)&&/^[\p{Script=Hangul}\p{P}\p{Z}\s0-9]+$/u.test(normalized); };
  const validTranscript = text => koOnly ? koreanOnly(text) : /[가-힣A-Za-z]/u.test(String(text || '').trim());
  const mic = (session,on) => session.stream?.getAudioTracks().forEach(track => {track.enabled=on;});
  const send = (session,event) => {if(current===session&&session.channel?.readyState==='open')session.channel.send(JSON.stringify(event));};
  function listen(session,message=listeningMessage){
    if(current!==session)return;
    session.mode='listening';session.speech=false;session.retry=0;mic(session,true);status.textContent=message;
  }
  function releaseAudio(session){
    voice.pause();voice.removeAttribute('src');voice.load();if(session.audioUrl){URL.revokeObjectURL(session.audioUrl);session.audioUrl=null;}
  }
  function beginResponse(session,kind='normal'){
    if(current!==session||!session.remote||session.channel?.readyState!=='open'||session.recording)return;
    mic(session,false);session.mode='generating';session.speech=false;status.textContent='시다가 답변을 준비하고 있어요.';
    let rec;try{rec=new MediaRecorder(session.remote)}catch{finish('음성 재생 준비에 실패했습니다. Chrome에서 다시 시작해 주세요.');return;}const turn={rec,chunks:[],transcripts:[],done:false,stopped:false,valid:false,kind};session.recording=turn;
    rec.ondataavailable=e=>{if(e.data.size)turn.chunks.push(e.data);};
    rec.onerror=()=>{if(current===session)finish('음성 녹음 처리에 문제가 발생했습니다. 다시 시작해 주세요.');};
    rec.onstop=()=>{
      if(current!==session||session.recording!==turn)return;
      session.recording=null;clearTimeout(turn.timeout);clearTimeout(turn.tail);
      if(turn.followGesture){beginResponse(session,'gesture');return;}
      if(!turn.valid||!turn.chunks.length){
        if(session.retry<1){session.retry++;beginResponse(session,'retry');}
        else listen(session,koOnly?'한국어 응답만 재생할 수 있어요. 다시 말씀해 주세요.':'응답을 확인하지 못했어요. 다시 말씀해 주세요.');return;
      }
      releaseAudio(session);session.audioUrl=URL.createObjectURL(new Blob(turn.chunks,{type:rec.mimeType||turn.chunks[0].type}));voice.src=session.audioUrl;
      session.mode='playing';status.textContent='시다가 말하고 있어요.';playVoice();
    };
    try{rec.start(200)}catch{finish('음성 재생 준비에 실패했습니다. 다시 시작해 주세요.');return;}
    turn.timeout=setTimeout(()=>{if(current===session&&session.recording===turn)finish('응답을 받지 못했어요. 다시 시작해 주세요.');},30000);
    const turnRule = koOnly
      ? '반드시 한국어로만 답하세요. 영어 단어와 영어 문장도 금지합니다. 표준 한국어 한두 문장으로 간결하게 대답하고 기다리세요.'
      : '세션의 단계별 언어·난이도 지침을 따르세요. 한 번에 질문 하나만 하고 학생의 실제 답에 맞춰 후속 질문을 하세요.';
    const rule = staged ? interviewInstructions + '\n' + turnRule : turnRule;
    const welcome = staged
      ? '첫 인사: 오늘의 자기표현 주제는 ' + topic + '입니다. 부담 없이 대답하도록 짧게 인사하고 첫 질문 하나만 제시하세요. '
      : '첫 인사: 안녕하세요! 모모톡의 영어 선생님 시다입니다. 오늘은 어떤 이야기를 나누고 싶으세요? ';
    turn.kick=setTimeout(()=>{if(current===session&&session.recording===turn)send(session,{type:'response.create',response:{tool_choice:kind==='normal'?'auto':'none',instructions:kind==='welcome'?welcome+rule:kind==='retry'?'이전 답변은 재생되지 않았습니다. 학생의 마지막 말에 다시 답하세요. '+rule:rule}});},120);
  }
  function settle(session,turn){
    if(!turn||!turn.done||(!turn.stopped&&!turn.followGesture)||turn.tail)return;
    turn.tail=setTimeout(()=>{if(current===session&&session.recording===turn&&turn.rec.state!=='inactive')turn.rec.stop();},250);
  }
  function maybeWelcome(session){
    if(current===session&&!session.welcomed&&session.remote&&session.channel?.readyState==='open'){session.welcomed=true;beginResponse(session,'welcome');}
  }


  function finish(message) {
    const session = current;
    if (!session) return;
    current = undefined;
    session.abort.abort();
    const turn=session.recording; if(turn){clearTimeout(turn.timeout);clearTimeout(turn.tail);clearTimeout(turn.kick);if(turn.rec.state!=='inactive')try{turn.rec.stop()}catch{}}
    clearTimeout(session.connectTimeout);
    clearTimeout(session.endTimeout);
    clearInterval(session.interval);
    clearTimeout(session.gestureTimeout);
    session.animation?.cancel();
    session.channel?.close();
    session.peer?.close();
    session.stream?.getTracks().forEach(track => track.stop());
    video.pause();
    releaseAudio(session);voice.srcObject = null;
    gesture.textContent = '';
    gesture.removeAttribute('aria-label');
    speaker.hidden = true;
    start.disabled = false;
    stop.disabled = true;
    status.textContent = message;
  }

  function playVoice() {
    const session = current;
    voice.play().then(() => {
      if (current === session) {speaker.hidden = true;video.play().catch(()=>{});}
    }).catch(() => {
      if (current === session) {speaker.hidden = false;status.textContent='소리 켜기를 눌러 시다의 답변을 들어 주세요.';}
    });
  }

  function onRealtimeMessage(session, message) {
    if (current !== session) return;
    const turn=session.recording;
    if(message.type==='input_audio_buffer.speech_started'&&session.mode==='listening')session.speech=true;
    else if(message.type==='input_audio_buffer.committed'&&session.mode==='listening'&&session.speech){session.retry=0;beginResponse(session);}
    else if(message.type==='response.output_audio_transcript.done'&&turn){turn.transcripts.push(String(message.transcript||''));}
    else if((message.type==='output_audio_buffer.stopped'||message.type==='output_audio_buffer.cleared')&&turn){turn.stopped=true;settle(session,turn);}
    else if(message.type==='response.done'&&turn){
      const outputs=message.response?.output||[];
      const parts=outputs.filter(item=>item.type==='message').flatMap(item=>item.content||[]).filter(part=>part.type==='output_audio'||part.type==='audio');
      const texts=parts.map(part=>String(part.transcript||''));
      const checked=texts.length?texts:turn.transcripts;
      turn.followGesture=message.response?.status==='completed'&&outputs.some(item=>item.type==='function_call'&&item.name==='show_gesture')&&!parts.length;
      turn.valid=message.response?.status==='completed'&&checked.length>0&&checked.every(validTranscript)&&turn.transcripts.every(validTranscript);
      turn.done=true;
      if(!parts.length&&!turn.transcripts.length)turn.stopped=true;
      settle(session,turn);
    } else if (message.type === 'response.function_call_arguments.done' && message.name === 'show_gesture') {
      let action;
      try { action = JSON.parse(message.arguments).action; } catch {}
      const movement = Object.hasOwn(gestures, action) ? gestures[action] : null;
      if (movement) {
        session.animation?.cancel();
        clearTimeout(session.gestureTimeout);
        gesture.textContent = movement.icon;
        gesture.setAttribute('aria-label', movement.label);
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches && video.animate) {
          session.animation = video.animate(movement.frames, { duration: 900, easing: 'ease-in-out' });
        }
        session.gestureTimeout = setTimeout(() => {
          gesture.textContent = '';
          gesture.removeAttribute('aria-label');
        }, 1600);
      }
      session.channel.send(JSON.stringify({
        type: 'conversation.item.create',
        item: { type: 'function_call_output', call_id: message.call_id, output: JSON.stringify({ shown: Boolean(movement) }) }
      }));

    }
  }

  start.addEventListener('click', async () => {
    if (current) return;
    if(typeof MediaRecorder!=='function'){status.textContent='이 브라우저는 음성 재생을 지원하지 않아요. Chrome에서 열어 주세요.';return;}
    const session = { abort: new AbortController(), retry: 0, mode:'connecting' };
    current = session;
    start.disabled = true;
    stop.disabled = false;
    remaining.textContent = '10:00';
    status.textContent = '마이크 연결 중…';
    session.connectTimeout = setTimeout(() => {
      if (current === session) finish('연결 시간이 지났습니다. 다시 시작해 주세요.');
    }, 35000);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: false, channelCount: 1 } });
      if (current !== session) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      session.stream = stream;
      const peer = session.peer = new RTCPeerConnection();
      for (const track of stream.getAudioTracks()) {
        track.enabled = false;
        peer.addTrack(track, stream);
      }
      peer.ontrack = event => {
        if (current !== session) return;
        session.remote = event.streams[0] ?? new MediaStream([event.track]);
        maybeWelcome(session);
      };
      peer.onconnectionstatechange = () => {
        if (current === session && ['failed', 'closed'].includes(peer.connectionState)) {
          finish('음성 연결이 끊겼습니다. 다시 시작해 주세요.');
        }
      };
      const channel = session.channel = peer.createDataChannel('oai-events');
      channel.onclose = () => {
        if (current === session) finish('음성 연결이 끊겼습니다. 다시 시작해 주세요.');
      };
      channel.onmessage = event => {
        let message;
        try { message = JSON.parse(event.data); } catch { return; }
        onRealtimeMessage(session, message);
      };
      channel.onopen = () => {
        if (current !== session) return;
        clearTimeout(session.connectTimeout);
        const deadline = Date.now() + 600000;
        const expire = () => {
          if (current !== session) return;
          remaining.textContent = '00:00';
          finish('10분 프리토킹이 끝났습니다.');
        };
        session.tick = () => {
          const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
          if (!seconds) return expire();
          remaining.textContent = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
        };
        session.endTimeout = setTimeout(expire, 600000);
        session.interval = setInterval(session.tick, 250);
        status.textContent = '시다와 ' + voiceLabel + ' 대화를 준비하고 있어요.';
        maybeWelcome(session);
      };

      const offer = await peer.createOffer();
      await peer.setLocalDescription(offer);
      const reply = await fetch(callURL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/sdp' },
        body: peer.localDescription.sdp,
        signal: session.abort.signal
      });
      if (!reply.ok) throw new Error(await reply.text());
      const sdp = await reply.text();
      if (current === session) await peer.setRemoteDescription({ type: 'answer', sdp });
    } catch (error) {
      if (current !== session) return;
      const message = error.name === 'NotAllowedError'
        ? '브라우저에서 마이크를 허용한 뒤 다시 시작해 주세요.'
        : '음성 연결에 실패했습니다. 마이크와 네트워크를 확인한 뒤 다시 시작해 주세요.';
      finish(message);
    }
  });
  stop.addEventListener('click', () => finish('대화를 종료했습니다.'));
  speaker.addEventListener('click', playVoice);
  voice.addEventListener('ended',()=>{const session=current;if(!session||session.mode!=='playing')return;session.mode='settling';video.pause();releaseAudio(session);setTimeout(()=>{if(current===session&&session.mode==='settling')listen(session);},180);});
  voice.addEventListener('error',()=>{if(current?.mode==='playing')finish('음성 재생에 문제가 생겼어요. 다시 시작해 주세요.');});
  window.addEventListener('pagehide', () => finish('대화를 종료했습니다.'));
  document.addEventListener('visibilitychange', () => current?.tick?.());
}

const escapeHTML = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function renderFreeTalkRoom(profile, params) {
  if (!profile) return html;
  const label = escapeHTML(profile.label);
  const language = profile.slug === 'starter' ? 'ko' : 'mixed';
  return html
    .replace('data-stage="" data-language="ko" data-topic="" data-instructions=""', 'data-stage="' + profile.stage + '" data-language="' + language + '" data-topic="' + escapeHTML(profile.topic) + '" data-instructions="' + escapeHTML(stageInterviewInstructions(profile)) + '"')
    .replace('<a id="return" href="/">‹ 수업 선택</a>', '<a id="return" href="' + escapeHTML(freeTalkReturnURL(profile.stage, params)) + '">‹ ' + label + ' 레슨방</a>')
    .replace('<h1>프리토킹</h1>', '<h1>' + label + ' 프리토킹</h1>')
    .replace('<section id="interview" hidden>', '<section id="interview">')
    .replace('<h2 id="topic"></h2>', '<h2 id="topic">' + escapeHTML(profile.topic) + '</h2>')
    .replace('<p id="goal"></p>', '<p id="goal">발화 목표: ' + escapeHTML(profile.target) + '</p>')
    .replace('<p id="support"></p>', '<p id="support">' + escapeHTML(profile.support) + '</p>');
}
export function freeTalkSessionConfig(profile, model) {
  return {
    type: 'realtime',
    model,
    output_modalities: ['audio'],
    instructions: profile ? stageInterviewInstructions(profile) : instructions,
    max_output_tokens: 240,
    audio: {
      input: {
        transcription: { model: 'gpt-4o-transcribe' },
        noise_reduction: { type: 'near_field' },
        turn_detection: { type: 'server_vad', threshold: 0.65, prefix_padding_ms: 300, silence_duration_ms: !profile || profile.slug === 'starter' ? 800 : profile.slug === 'elementary' ? 1200 : 1800, create_response: false, interrupt_response: false }
      },
      output: { voice: 'cedar', speed: 1.08 }
    },
    tools: [{
      type: 'function',
      name: 'show_gesture',
      description: 'Show a supported gesture in the Momo video frame when the learner explicitly asks.',
      parameters: { type: 'object', properties: { action: { type: 'string', enum: actions } }, required: ['action'], additionalProperties: false }
    }],
    tool_choice: 'auto'
  };
}

const assets = new Map([
  ['/free-talk', ['text/html; charset=utf-8', html]],
  ['/free-talk/', ['text/html; charset=utf-8', html]],
  ['/free-talk/room.css', ['text/css; charset=utf-8', css]],
  ['/free-talk/room.js', ['text/javascript; charset=utf-8', '(' + room.toString() + ')();']]
]);

export function addFreeTalkLink(home) {
  const marker = '<p class="smallnote">';
  if (home.split(marker).length !== 2) throw new Error('Main menu footer marker changed');
  return home.replace(marker, '<form action="/free-talk/"><button class="start" type="submit">프리토킹 · 10분</button></form>' + marker);
}

export async function handleFreeTalk(req, res, path, { sameOrigin, apiKey, model }) {
  const asset = assets.get(path);
  const isRoom = path === '/free-talk' || path === '/free-talk/';
  const isCall = path === '/api/free-talk-call';
  const params = (isRoom || isCall) ? new URL(req.url, 'http://local').searchParams : new URLSearchParams();
  const profile = params.has('stage') ? freeTalkProfile(params.get('stage')) : null;
  if ((isRoom || isCall) && params.has('stage') && (!profile || params.getAll('stage').length !== 1)) {
    res.writeHead(400, {'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'});
    res.end('올바른 단계를 선택해 주세요.');
    return true;
  }
  if ((req.method === 'GET' || req.method === 'HEAD') && asset) {
    res.writeHead(200, {
      'Content-Type': asset[0],
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Permissions-Policy': 'microphone=(self)',
      'Content-Security-Policy': "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; media-src 'self' blob:"
    });
    res.end(req.method === 'HEAD' ? undefined : isRoom ? renderFreeTalkRoom(profile, params) : asset[1]);
    return true;
  }
  if (req.method !== 'POST' || path !== '/api/free-talk-call') return false;
  const send = (code, body, type = 'text/plain; charset=utf-8') => {
    res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end(body);
    return true;
  };
  if (!sameOrigin(req)) return send(403, '허용되지 않은 접근입니다.');
  if (!apiKey) return send(503, '음성 연결을 사용할 수 없습니다.');
  if (req.headers['content-type'] !== 'application/sdp') return send(415, 'SDP가 필요합니다.');
  const chunks = [];
  let size = 0;
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > 32768) return send(413, '요청이 너무 큽니다.');
    chunks.push(chunk);
  }
  const sdp = Buffer.concat(chunks).toString('utf8');
  if (!sdp.startsWith('v=0\r\n')) return send(400, '올바른 SDP가 필요합니다.');

  const now = Date.now();
  for (const [address, limit] of attempts) if (limit.until <= now) attempts.delete(address);
  const address = req.socket.remoteAddress ?? 'unknown';
  const limit = attempts.get(address) ?? { count: 0, until: now + 60000 };
  if (limit.count >= 12) return send(429, '잠시 뒤 다시 시도해 주세요.');
  limit.count++;
  attempts.set(address, limit);

  const form = new FormData();
  form.set('sdp', sdp);
  form.set('session', JSON.stringify(freeTalkSessionConfig(profile, model)));
  try {
    const upstream = await fetch('https://api.openai.com/v1/realtime/calls', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + apiKey },
      body: form,
      signal: AbortSignal.timeout(18000)
    });
    if (!upstream.ok) {
      console.error('Free talk call rejected', upstream.status);
      return send(502, '음성 연결을 시작할 수 없습니다.');
    }
    return send(200, await upstream.text(), 'application/sdp');
  } catch (error) {
    console.error('Free talk call failed', error.name);
    return send(502, '음성 서버에 연결할 수 없습니다.');
  }
}

const attempts = new Map();

