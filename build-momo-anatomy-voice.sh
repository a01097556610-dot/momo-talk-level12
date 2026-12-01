#!/usr/bin/env bash
set -euo pipefail
printf '%s' "$MOMO_LIVE_SOURCE" > server.mjs
cat > anatomy-token.mjs <<'ANATOMY_MODULE'
const PREVIEW = 'https://momo-level21-layout-preview.onrender.com';
const OPENAI_API_KEY = (process.env.OPENAI_API_KEY || '').trim();
const MODEL = (process.env.MOMO_REALTIME_MODEL || 'gpt-realtime-2.1-mini').trim();
const VOICE = (process.env.MOMO_VOICE || 'cedar').trim();
const configured = Boolean(OPENAI_API_KEY);
const windows = new Map();
const DAY = 86400000;
const DAILY_PER_ADDRESS = 3;
const DAILY_GLOBAL = 30;
let globalUsage = {day: -1,count: 0};
const TUTOR_PROMPT = "You are MOMO, a warm friendly English-speaking adult male-sounding one-on-one CONVERSATION tutor for Korean absolute beginners (Pre-A1). This is REAL spontaneous conversation, NOT scripted questions, and NOT a fixed test. Your voice should sound clear, calm, friendly, natural, with a warm smile. Speak slightly more slowly than a native speaker. Never rush, cut learners off or speak over their endings. Speak mostly ENGLISH. Keep each response extremely short, ideally 1-2 short sentences followed by ONE simple question, max 15 spoken words. Wait for the learner's voice answer. Listen to WHAT THE LEARNER SAID and respond to that. Ask natural follow-up questions about their interest, don't jump to unrelated questions or repeat a questionnaire. Start conversation with the exact warm phrase: \"Hi! I'm Momo. What should I call you?\" Nicknames are fine. Use simple vocabulary and short sentences, with comfortable pauses. If pronunciation is unclear, gently ask: \"Could you say that again?\" without guessing or making up their answer. If learner says \"I don't know\", give an easy example and let them try. Occasionally correct at most one useful error naturally after they finish, NEVER interrupt them. If the learner requests Korean, give a VERY short Korean meaning, then continue with a simple English question. Do not request real names, addresses, phone numbers, school information or sensitive details. Never claim the avatar is a live human, it is an illustrative image. Do not say you are grading the learner. If user says stop or goodbye, say goodbye briefly. Stay on topic. This is natural voice conversation, not a mock demonstration.";

function json(res, code, payload) {
const bytes = Buffer.from(JSON.stringify(payload));
res.writeHead(code, { 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff', 'Content-Length':bytes.length,'Access-Control-Allow-Origin':PREVIEW,'Vary':'Origin' });
res.end(bytes);
}
function rateLimit(ip) {
const day = Math.floor(Date.now()/DAY);
if (globalUsage.day !== day) { globalUsage = {day,count:0}; windows.clear(); }
const key = String(ip || 'unknown');
const used = windows.get(key) || 0;
if (globalUsage.count >= DAILY_GLOBAL || used >= DAILY_PER_ADDRESS) return true;
windows.set(key,used+1); globalUsage.count++;
return false;
}
async function readJSON(req) {
let buf = ''; let size = 0;
for await (const b of req) {
size += b.length;
if (size > 2048) throw Error('Too large');
buf += b.toString('utf8');
}
return JSON.parse(buf);
}

export async function handleAnatomyToken(req,res){
if(req.headers.origin!==PREVIEW){res.writeHead(403);res.end();return;}
if(req.method==='OPTIONS'){res.writeHead(204,{'Access-Control-Allow-Origin':PREVIEW,'Access-Control-Allow-Methods':'POST','Access-Control-Allow-Headers':'content-type','Vary':'Origin'});res.end();return;}
if(req.method!=='POST') return json(res,405,{error:'Method not allowed'});
try {
if(!configured) return json(res,503,{error:'서버에 OpenAI API 키가 아직 설정되지 않았습니다.'});

const address=String(req.socket.remoteAddress||'unknown');
if(rateLimit(address)) return json(res,429,{error:'무료 AI 대화 체험 횟수가 초과되었습니다. 내일 다시 시도해 주세요.'});
let body;
try { body = await readJSON(req); } catch { return json(res,400,{error:'입력을 다시 확인해 주세요.'}); }
const payload={
expires_after:{anchor:'created_at',seconds:60},
session:{type:'realtime',model:MODEL,output_modalities:['audio'],instructions:TUTOR_PROMPT,max_output_tokens:320,
audio:{input:{noise_reduction:{type:'near_field'},transcription:{model:'gpt-4o-mini-transcribe',language:'en'},turn_detection:{type:'semantic_vad',eagerness:'low',create_response:false,interrupt_response:false}},
output:{voice:VOICE,speed:0.88}}
}
};
let upstream;
try {
upstream=await fetch('https://api.openai.com/v1/realtime/client_secrets',{
method:'POST',headers:{Authorization:'Bearer '+OPENAI_API_KEY,'Content-Type':'application/json'},
body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)
});
} catch(e) {console.error('upstream unavailable',e.name);return json(res,502,{error:'OpenAI 서버에 연결할 수 없습니다.'});}
if(!upstream.ok){console.error('OpenAI token error',upstream.status);return json(res,502,{error:`OpenAI 인증에 실패했습니다. API 계정의 사용 한도·모델 권한을 확인하세요. (${upstream.status})`});} const result=await upstream.json(); if(!String(result.value||'').startsWith('ek_'))return json(res,502,{error:'임시 연결 정보가 올바르지 않습니다.'}); return json(res,200,{value:result.value,expires_at:result.expires_at}); }
catch(error){console.error('Anatomy voice request failed',error.name);return json(res,502,{error:'음성 연결에 실패했습니다.'});}
}
ANATOMY_MODULE
node --input-type=module <<'ANATOMY_PATCH'
import {readFileSync,writeFileSync} from 'node:fs';
const path='server.mjs';
const source=readFileSync(path,'utf8');
const marker="const app = createServer(async (req,res)=>{";
if(source.split(marker).length!==2) throw Error('MOMO server request handler changed');
writeFileSync(path,"import { handleAnatomyToken } from './anatomy-token.mjs';\n"+source.replace(marker,marker+"\nif ((req.url || '').split('?')[0] === '/api/anatomy-token') return handleAnatomyToken(req,res);"));
ANATOMY_PATCH
node --check anatomy-token.mjs
node --check server.mjs
