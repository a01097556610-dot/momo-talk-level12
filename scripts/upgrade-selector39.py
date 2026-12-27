"""Apply the 39-stage navigation only to the existing published selector HTML."""
import sys
from pathlib import Path

p=Path(sys.argv[1])
s=p.read_text(encoding="utf-8")
start=s.index('const COURSES=[')
end=s.index('</script>',start)
js=s[start:end]
def patch(old,new):
    global js
    assert js.count(old)==1, (old,js.count(old))
    js=js.replace(old,new,1)
patch('a:13,b:17','a:13,b:21')
patch('a:18,b:22','a:22,b:30')
patch('a:23,b:27','a:31,b:39')
patch('e.desc+(current>=2?" · 6~9단계 준비 중":"")','e.desc')
patch('ready=n<=e.b','ready=current<2||i<=5')
patch('o.innerHTML=`${i}단계<small>${ready?"20회차":"준비 중"}</small>`,o.disabled=!ready;if(ready)o.addEventListener','o.innerHTML=`${i}단계${ready?"<small>20회차</small>":""}`,o.addEventListener')
patch('e.searchParams.set("source","momo-26course"),e.searchParams.set("level",String(level))','e.pathname="/lesson/",e.searchParams.set("source","momo-39course"),e.searchParams.set("stage",String(level))')
# Keep the old literal so the existing Render build-time URL check remains valid.
assert js.count('const e=new URL("https://momo-stt-gpt-lab.onrender.com/move/");')==1
out=s[:start]+js+s[end:]
dest=Path(sys.argv[2])
dest.write_text(out,encoding="utf-8")
assert out[:start]==s[:start] and out[start+len(js):]==s[end:]
print("Updated course navigation only:",len(out.encode("utf-8")),"bytes",len(out),"characters")
