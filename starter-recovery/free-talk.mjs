import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const actions = ['wave', 'nod', 'shake_head', 'bow'];
const instructions = `You are Momo, a friendly English conversation partner. Speak in short, natural English and ask one question at a time. Adapt to the learner. Begin with a short greeting and an easy question. When the learner explicitly asks for a supported gesture in English or Korean, call show_gesture, then briefly acknowledge it in English. Available gestures: wave, nod, shake_head, bow. For any other physical request, explain what gestures are available. Never claim you performed an unsupported action.`;

const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>모모 TALK · 프리토킹</title><link rel="stylesheet" href="/free-talk/room.css">
<script src="/free-talk/room.js" defer></script></head>
<body><main>
<a href="/">‹ 수업 선택</a>
<header><h1>프리토킹</h1><time id="remaining" aria-label="남은 시간">10:00</time></header>
<div class="portrait"><video id="momo" width="480" height="480" src="/lesson-tutor.mp4" poster="/lesson-tutor.webp" muted loop playsinline preload="none" aria-label="모모 선생님"></video><span id="gesture" role="status"></span></div>
<audio id="voice" autoplay></audio>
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
button:focus-visible, a:focus-visible { outline: 3px solid #271267; outline-offset: 3px }
`;

function room() {
  const element = id => document.getElementById(id);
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

  function finish(message) {
    const session = current;
    if (!session) return;
    current = undefined;
    session.abort.abort();
    clearTimeout(session.connectTimeout);
    clearTimeout(session.endTimeout);
    clearInterval(session.interval);
    clearTimeout(session.gestureTimeout);
    session.animation?.cancel();
    session.channel?.close();
    session.peer?.close();
    session.stream?.getTracks().forEach(track => track.stop());
    video.pause();
    voice.srcObject = null;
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
      if (current === session) speaker.hidden = true;
    }).catch(() => {
      if (current === session) speaker.hidden = false;
    });
  }

  function onRealtimeMessage(session, message) {
    if (current !== session) return;
    if (message.type === 'output_audio_buffer.started') {
      video.play().catch(() => {});
    } else if (message.type === 'output_audio_buffer.stopped' || message.type === 'output_audio_buffer.cleared') {
      video.pause();
    } else if (message.type === 'response.done' && message.response?.status === 'failed') {
      finish('모모의 음성 응답에 문제가 발생했습니다. 다시 시작해 주세요.');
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
    } else if (message.type === 'response.done' && message.response?.status === 'completed' &&
        message.response.output?.some(item => item.type === 'function_call' && item.name === 'show_gesture')) {
      session.channel.send(JSON.stringify({ type: 'response.create', response: { tool_choice: 'none' } }));
    }
  }

  start.addEventListener('click', async () => {
    if (current) return;
    const session = { abort: new AbortController() };
    current = session;
    start.disabled = true;
    stop.disabled = false;
    remaining.textContent = '10:00';
    status.textContent = '마이크 연결 중…';
    session.connectTimeout = setTimeout(() => {
      if (current === session) finish('연결 시간이 지났습니다. 다시 시작해 주세요.');
    }, 35000);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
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
        voice.srcObject = event.streams[0] ?? new MediaStream([event.track]);
        playVoice();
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
        for (const track of stream.getAudioTracks()) track.enabled = true;
        status.textContent = '모모와 영어로 대화해 보세요.';
        channel.send(JSON.stringify({ type: 'response.create', response: { tool_choice: 'none' } }));
      };

      const offer = await peer.createOffer();
      await peer.setLocalDescription(offer);
      const reply = await fetch('/api/free-talk-call', {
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
  window.addEventListener('pagehide', () => finish('대화를 종료했습니다.'));
  document.addEventListener('visibilitychange', () => current?.tick?.());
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
  if (req.method === 'GET' && asset) {
    res.writeHead(200, {
      'Content-Type': asset[0],
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Permissions-Policy': 'microphone=(self)',
      'Content-Security-Policy': "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; media-src 'self' blob:"
    });
    res.end(asset[1]);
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
  form.set('session', JSON.stringify({
    type: 'realtime',
    model,
    output_modalities: ['audio'],
    instructions,
    audio: {
      input: {
        transcription: { model: 'gpt-4o-transcribe' },
        noise_reduction: { type: 'near_field' },
        turn_detection: { type: 'semantic_vad', eagerness: 'auto', create_response: true, interrupt_response: true }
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
  }));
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

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // Build from the checksummed existing server. Fail if either insertion point changes.
  const source = readFileSync('server.mjs', 'utf8');
  const homeMarker = 'const content = gunzipSync(Buffer.from(ASSETS[path], "base64"));';
  const routeMarker = "if(req.method==='GET' && (path==='/' || path==='/index.html'))";
  for (const marker of [homeMarker, routeMarker]) {
    if (source.split(marker).length !== 2) throw new Error('MOMO server insertion point changed');
  }
  const result = "import { addFreeTalkLink, handleFreeTalk } from './starter-recovery/free-talk.mjs';\n" +
    source.replace(homeMarker, homeMarker + "\nconst page = path === './stage-home.html' ? addFreeTalkLink(content.toString('utf8')) : content;")
      .replace('res.end(content);', 'res.end(page);')
      .replace(routeMarker, "if(await handleFreeTalk(req,res,path,{sameOrigin,apiKey:OPENAI_API_KEY,model:MODEL})) return;\n" + routeMarker);
  writeFileSync('server.mjs', result);
}
