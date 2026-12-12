// Apply only to the 27-level layout preview. Preserve all other course and room links.
import {readFileSync} from 'node:fs';
const html = readFileSync(0, 'utf8');
const original = 'const e=new URL("https://momo-private-voice-test-261112.onrender.com/move/");';
const restored = 'const e=new URL(level>=1&&level<=3?"https://momo-stt-gpt-lab.onrender.com/move/":"https://momo-private-voice-test-261112.onrender.com/move/");';
if (html.split(original).length !== 2) throw Error('Unexpected course navigation markup');
process.stdout.write(html.replace(original,restored));
