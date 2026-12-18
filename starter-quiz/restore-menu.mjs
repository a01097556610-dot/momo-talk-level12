// Apply only to the 27-level layout preview. Preserve all other course and room links.
import {readFileSync} from 'node:fs';
const html = readFileSync(0, 'utf8');
const original = 'const e=new URL("https://momo-private-voice-test-261112.onrender.com/move/");';
const restored = 'const e=new URL(level>=1&&level<=22?"https://momo-stt-gpt-lab.onrender.com/move/":"https://momo-private-voice-test-261112.onrender.com/move/");';
const starterOnly = restored.replace('level<=22?', 'level<=3?');
const throughElementary = restored.replace('level<=22?', 'level<=12?');
const throughIntermediate = restored.replace('level<=22?', 'level<=17?');
const unified=restored.replace('level<=22?', 'level<=27?');
const source = [original,starterOnly,throughElementary,throughIntermediate,restored,unified].filter(route => html.includes(route));
if (source.length !== 1 || html.split(source[0]).length !== 2) throw Error('Unexpected course navigation markup');
process.stdout.write(html.replace(source[0],unified));
