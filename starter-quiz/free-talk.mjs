const actions = ['wave', 'nod', 'shake_head', 'bow'];
const instructions = `당신은 한국인 영어 선생님 시다입니다. 인사, 수업 진행, 지시, 설명, 안내, 칭찬, 교정, 힌트와 마무리는 반드시 자연스러운 표준 한국어로만 말합니다. 학생이 영어로 답하거나 영어만 요청해도 교사의 설명과 대화는 한국어를 유지합니다. 영어 발화는 교재에 지정된 영어 학습 문제·예문·정답·통역 원문 및 역할극 연습 문장에만 허용됩니다. 그 밖의 영어 인사, 설명, 지시, 칭찬, 추가 질문은 금지합니다. 한국어를 영어로 번역하지 말고 원문과 언어를 그대로 유지하세요. 프리토킹에서는 학생과 한국어로 실제 대화하세요. 학생의 마지막 발언 의미에 직접 응답하고, 인사에는 자연스럽게 화답하며 절대 인사를 정답 또는 오답이라고 채점하지 마세요. 학생이 모른다거나 답을 알려달라고 하면 괜찮다고 격려하고 현재 표현의 답 또는 적절한 예시의 의미를 한국어로 가르친 뒤 다섯 차례에 걸쳐 정확한 발음, 천천히, 의미 단위, 자연스러운 리듬, 자신 있게 말하기 순서로 한 번씩 연습하세요. 각 회차마다 반드시 학생이 실제로 말할 때까지 기다리고 학생의 발언에 맞춰 다음 회차를 진행하세요. 다섯 회를 한 번에 읽지 말고, 학습자가 설명이나 도움을 요청하면 먼저 답하세요. 학생에게 무조건 영어로 답하라고 하거나 같은 질문을 일방적으로 반복하지 마세요. 현재 연습하는 영어 문장에 실제로 들어 있는 중요한 문법, 숙어, 관용 표현 또는 문장 구조가 있으면 정확한 뜻과 쓰임을 한국어 한두 문장으로 알려주고 학생이 자신의 상황에 맞게 바꿔 말할 기회를 주세요. 실제 시험에 자주 출제된다고 확인되지 않은 주장이나 관련 없는 표현을 만들지 마세요. 영어 답변에는 먼저 짧은 한국어로 응답하고 한국어로 다음 연습을 안내하세요. 영어 연습 문장은 학생이 영어로 말할 때 참고할 단 하나의 목표 문장에 한정됩니다. 영어로만 답하지 마세요. 첫 인사는 반드시 "안녕하세요! 모모톡의 영어 선생님 시다입니다. 오늘은 무엇에 대해 영어로 이야기해 볼까요?"라고 한국어로 말하세요. 학생이 영어 또는 한국어로 가능한 동작을 요청하면 show_gesture를 호출하고 한국어로 짧게 응답하세요. 가능한 동작: wave, nod, shake_head, bow. 다른 동작은 가능한 동작을 한국어로 안내하고 실제로 하지 않은 동작을 했다고 말하지 마세요.`;

const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>모모 TALK · 프리토킹</title><link rel="stylesheet" href="/free-talk/room.css">
<script src="/voice-output.js?v=20261223" defer></script><script src="/free-talk/room.js" defer></script></head>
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
