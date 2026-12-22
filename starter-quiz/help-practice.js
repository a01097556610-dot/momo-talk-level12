'use strict';
(()=>{
 const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/\bi'm\b/g,'i am').replace(/\bi'll\b/g,'i will').replace(/\bi'd\b/g,'i would').replace(/\bdon't\b|\bdont\b/g,'do not').replace(/\bcan't\b|\bcant\b/g,'cannot').replace(/\bwon't\b|\bwont\b/g,'will not').replace(/\bisn't\b|\bisnt\b/g,'is not').replace(/\bit's\b/g,'it is').replace(/\bthere's\b/g,'there is').replace(/[^a-z0-9가-힣 ]/g,' ').replace(/\s+/g,' ').trim();
 const compact=s=>norm(s).replace(/\s/g,'');
 function requested(s,target=''){
   const a=norm(s),k=compact(s);
   if(!a||target&&compact(target)===k)return false;
   if(/^(?:어떻게|뭐라고|무슨말인지|이게무슨뜻인지)(?:말해야할지|대답해야할지|답해야할지)?모르겠(?:어요|습니다|어|다)?$/.test(k))return true;
   return /^(?:(?:sorry|well|um|uh|teacher|sida) *)*(?:i (?:really )?(?:do not know|have no idea|am not sure|cannot answer|cannot remember)(?: (?:the )?(?:answer|it|this|what to say))?|no idea|not sure|help(?: me)?(?: please)?|(?:please )?(?:tell me|show me|give me)(?: the answer| a hint)|i need (?:help|a hint))$/.test(a)
    || /^(?:(?:시다|선생님|죄송하지만|저는|저|음|어|잘|정답을?|답을?|이거|이문제|이걸|영어로|어떻게|뭐라고|아직))*?(?:모르겠(?:어요|습니다|네요|어|다)?|모릅니다|모른다고(?:요)?|몰라(?:요|요정말|요선생님)?|모르는데요|못하겠(?:어요|습니다|어)?|모르겠는데요|모르겠어요선생님|알려주(?:세요|십시오|실래요)|가르쳐주(?:세요|십시오)|힌트(?:좀)?(?:주세요|부탁해요)?|정답(?:좀)?(?:알려주세요|말해주세요)|도와주(?:세요|십시오)|패스(?:할게요)?)(?:요|선생님|시다)?$/.test(k);
 }
 const cues=[
  '괜찮아요. 지금 배우면 돼요! 먼저 정확한 표현을 듣고 따라 말해 보세요.',
  '좋아요. 이번에는 천천히 또박또박 따라 말해 보세요.',
  '세 번째예요. 뜻을 생각하며 소리 내어 따라 말해 보세요.',
  '이번에는 자연스러운 리듬과 억양을 살려 따라 말해 보세요.',
  '마지막이에요. 자신 있게 한 번 더 따라 말해 보세요.'
 ];
 const styles=['정확하고 또렷한 발음','평소보다 천천히, 음절을 또렷하게','긴 문장은 자연스러운 의미 단위 사이에 짧은 쉼, 짧은 답은 발음과 억양 강조','자연스러운 대화 리듬과 억양','자신감 있는 밝고 자연스러운 속도'];
 function match(s,target){
   let a=norm(s),b=norm(target);
   if(!a||!b)return false;
   if(compact(a)===compact(b))return true;
   if(b==='yes')return /^(?:yes|yeah|yep|yup|예스|예쓰)(?: (?:yes|yeah|yep|yup|예스|예쓰))*$/.test(a);
   if(b==='no')return /^(?:no|nope|노|노우)(?: (?:no|nope|노|노우))*$/.test(a);
   // Keep short responses exact; tolerate only a dropped article in longer responses.
   const articles=x=>x.replace(/\b(?:a|an|the)\b/g,'').replace(/\s+/g,' ').trim();
   return b.split(' ').length>=4&&articles(a)===articles(b);
 }
 function intent(s){const a=norm(s),k=compact(s);if(/^(?:안녕(?:하세요|하십니까|하셔요|요)?|반갑습니다|반가워요|hello|hi|hey|goodmorning|goodafternoon|goodevening)(?:시다|선생님|sida|there)?$/.test(k))return 'greet';if(/^(?:(?:시다|선생님|저기|잠깐|죄송하지만))*(?:다시(?:한번|좀)?(?:말해|읽어|들려|설명해)주세요|한번더(?:말해|읽어|들려)주세요|못들었어요|잘안들려요|무슨뜻이에요|무슨말이에요|한국말로설명해주세요|한국어로설명해주세요|천천히말해주세요|잠깐만(?:요)?|잘못들었어요)$/.test(k)||/^(?:please (?:repeat|say that again|speak slowly)|say that again|repeat please|what does that mean|i did not hear you)$/.test(a))return 'repeat';return '';}
 function cue(round){return cues[Math.max(0,Math.min(4,round-1))]}
 function style(round){return styles[Math.max(0,Math.min(4,round-1))]}
 function script(round,target,retry=false){return (retry?'괜찮아요. 같은 표현을 한 번 더 들어 보세요. ':cue(round)+' ')+target;}
 globalThis.MomoHelp={requested,match,intent,cue,style,script,total:5};
})();
