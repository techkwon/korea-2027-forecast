(function(){
const D=window.D,A=['claude','gpt','gemini','grok'],$=(s,e=document)=>e.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// ---- 작은 마크다운 ----
function inl(s){const keep=[];const hold=h=>{keep.push(h);return '\u0001'+(keep.length-1)+'\u0002'};
 s=s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,(m,t,u)=>hold(`<a href="${esc(u)}" target="_blank" rel="noopener nofollow">${esc(t)}</a>`));
 s=s.replace(/https?:\/\/[^\s)<>|]+/g,u=>{let h='';try{h=new URL(u).hostname.replace(/^www\./,'')}catch(e){h='링크'}if(h.includes('vertexaisearch'))h='구글 검색 연결';return hold(`<a href="${esc(u)}" target="_blank" rel="noopener nofollow">${esc(h)}</a>`)});
 s=esc(s).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\*([^*\s][^*]*)\*/g,'<i>$1</i>').replace(/`([^`]+)`/g,'<code>$1</code>');
 return s.replace(/\u0001(\d+)\u0002/g,(m,i)=>keep[+i])}
function md(t){const L=t.split('\n');let h='',i=0,p=[];const fl=()=>{if(p.length){h+='<p>'+p.map(inl).join('<br>')+'</p>';p=[]}};
 while(i<L.length){const l=L[i];
  if(/^\s*```/.test(l)){fl();let c=[];i++;while(i<L.length&&!/^\s*```/.test(L[i]))c.push(L[i++]);i++;h+='<pre>'+esc(c.join('\n'))+'</pre>';continue}
  if(/^\s*\|/.test(l)){fl();let r=[];while(i<L.length&&/^\s*\|/.test(L[i]))r.push(L[i++]);const c=x=>x.trim().replace(/^\||\|$/g,'').split('|').map(y=>y.trim());
   h+='<div class="tw"><table><thead><tr>'+c(r[0]).map(x=>'<th>'+inl(x)+'</th>').join('')+'</tr></thead><tbody>'+r.slice(1).filter(x=>!/^[\s|:\-]+$/.test(x)).map(x=>'<tr>'+c(x).map(y=>'<td>'+inl(y)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';continue}
  const m=l.match(/^(#{1,5})\s+(.*)/);if(m){fl();h+=`<h4>${inl(m[2])}</h4>`;i++;continue}
  if(/^\s*(-{3,}|\*{3,})\s*$/.test(l)){fl();h+='<hr>';i++;continue}
  if(/^\s*([-*]|\d+\.)\s+/.test(l)){fl();h+='<ul>';while(i<L.length&&/^\s*([-*]|\d+\.)\s+/.test(L[i]))h+='<li>'+inl(L[i++].replace(/^\s*[-*]\s+/,''))+'</li>';h+='</ul>';continue}
  if(!l.trim()){fl();i++;continue}p.push(l);i++}
 fl();return h}
// ---- 본문 뼈대 ----
$('.sian').insertAdjacentHTML('afterbegin','<a class="yt" href="https://youtu.be/UPZIPRm77Q0" target="_blank" rel="noopener">영상 보기</a>');
$('#body').innerHTML=`
<section class="sec" id="ask"><div class="in"><h2>무엇이 궁금하세요?</h2><p class="lead">질문을 고르면 네 도사의 세 번 점과 최종답이 나옵니다. 답을 누르면 근거와 확인 방법이 펼쳐집니다.</p>
<div class="chips" role="group" aria-label="질문 고르기"></div><h3 class="qt" aria-live="polite"></h3><div class="slips"></div></div></section>
<section class="sec alt" id="snipe"><div class="in"><h2>칸막이를 걷자 시작된 저격</h2><p class="lead">2회전에서 도사마다 남의 예측을 하나씩 골라 쏘았습니다. 문복례의 청년 고용률에는 화살 세 발이 몰렸는데, 문복례는 같은 시간에 이미 답을 고쳤습니다.</p><div class="shots"></div></div></section>
<section class="sec" id="move"><div class="in"><h2>누가 누구의 마음을 돌렸나</h2><p class="lead">“누구 때문에 바꿨나” 칸에 이름이 적힌 횟수입니다. 한 칸에 두 사람이 적히면 둘 다 셉니다.</p><div class="moves"></div></div></section>
<section class="sec alt" id="read"><div class="in"><h2>점괘 원문 읽기</h2><p class="lead">AI가 쓴 글을 고치지 않고 옮겼습니다. 틀린 말이나 확인되지 않은 자료가 들어 있을 수 있습니다.</p><div class="who" role="group" aria-label="도사 고르기"></div><div class="when" role="group" aria-label="점 고르기"></div><article class="paper"></article></div></section>
<section class="sec" id="prompt"><div class="in"><h2>이렇게 물었습니다</h2><p class="lead">이름과 말투를 적은 한 줄만 다르고, 나머지는 네 AI가 글자까지 같습니다.</p><details open><summary>1회전 지시문</summary><button class="copy" data-k="prompt1">복사</button><pre class="p1"></pre></details><details><summary>도사마다 다른 한 줄</summary><ul class="pers"></ul></details><details><summary>2회전 지시문</summary><button class="copy" data-k="prompt2">복사</button><pre class="p2"></pre></details></div></section>
<section class="sec alt" id="how"><div class="in"><h2>어떻게 점을 봤나</h2><div class="how"></div></div></section>
<section class="sec" id="video"><div class="in"><h2>영상으로 보기</h2><p class="lead">네 도사가 점을 보고 서로 저격하는 과정을 4분짜리 영상에 담았습니다.</p><a class="vid" href="https://youtu.be/UPZIPRm77Q0" target="_blank" rel="noopener"><img src="video.jpg" width="1120" height="630" loading="lazy" alt="영상 썸네일: AI 점쟁이 넷 서로 저격"><span>유튜브에서 보기</span></a></div></section>
<footer><b>재미로 보는 AI 예언</b><p>앞일을 맞히는 글이 아닙니다. 확률은 AI가 스스로 매긴 짐작이고, 투자나 진로 같은 결정에 쓰지 마세요. 채점은 2027년 12월에 합니다.</p></footer>`;
let q='9';const chips=$('.chips');
D.q.forEach(([k,s])=>{const b=document.createElement('button');b.textContent=s;b.dataset.k=k;b.onclick=()=>pick(k,true);chips.append(b)});
const slip=(o,l,c)=>`<details class="slip ${c||''}"><summary><small>${l}</small><strong>${esc(o.p)}</strong><span class="pc">${o.c==null?'':'자신감 '+o.c+'%'}</span></summary><dl>${o.how?`<dt>방법</dt><dd>${esc(o.how)}</dd>`:''}<dt>${o.how?'근거':'이유'}</dt><dd>${esc(o.why)}</dd><dt>확인할 방법</dt><dd>${esc(o.chk)}</dd></dl></details>`;
function pick(k,mv){q=k;chips.querySelectorAll('button').forEach(b=>{const on=b.dataset.k===k;b.setAttribute('aria-pressed',on);if(on&&mv)chips.scrollTo({left:b.offsetLeft-chips.clientWidth/2+b.clientWidth/2,behavior:'smooth'})});
 $('.qt').textContent=D.q.find(x=>x[0]===k)[2];
 $('.slips').innerHTML=A.map(a=>{const f=D.r2[a][k];return `<div class="row ${a}"><div class="id"><span class="ob">${OBJ[a]('s'+a)}</span><b>${D.seers[a].name}</b><small>${D.seers[a].ai}</small></div><div class="three">${D.r1[a].map((r,i)=>slip(r[k],(i+1)+'번째 점')).join('')}</div>${slip(f,'최종답 '+(f.ch?'· 바꿈'+(f.by&&f.by!=='없음'?' (때문에: '+esc(f.by)+')':''):'· 지킴'),'fin'+(f.ch?' ch':''))}</div>`}).join('')}
pick(q);window.PICK=k=>{pick(k,true);$('#ask').scrollIntoView({behavior:'smooth'})};
$('.shots').innerHTML=A.map(t=>{const s=D.snipe.filter(x=>x.to===t);return `<div class="tg ${t}"><div class="ob">${OBJ[t]('t'+t)}</div><h3>${D.seers[t].name}에게 온 화살</h3>${s.map(x=>`<div class="sh"><b>${esc(x.what)}</b><p>${esc(x.why)}</p><small>쏜 사람: ${D.seers[x.from].name}</small></div>`).join('')}</div>`}).join('');
const nm={claude:/구월례|할매/,gpt:/문복례/,gemini:/오천수|천산/,grok:/박금순|해월/};
const mv=A.map(a=>[a,A.map(b=>Object.values(D.r2[b]).filter(v=>v.ch&&nm[a].test(v.by)).length)]).map(([a,c])=>[a,c.reduce((x,y)=>x+y,0),c]).sort((x,y)=>y[1]-x[1]);
$('.moves').innerHTML=mv.map(([a,n,c])=>`<div class="mv ${a}"><span class="ob">${OBJ[a]('m'+a)}</span><div class="tx"><b>${D.seers[a].name}</b><small>${A.map((b,i)=>c[i]?D.seers[b].name.split(' ').pop()+' '+c[i]+'칸':'').filter(Boolean).join(', ')||'없음'}</small><i style="width:${n/mv[0][1]*100}%"></i></div><strong>${n}</strong></div>`).join('');
let ra='claude',rn=0;function read(){$('.who').innerHTML=A.map(a=>`<button data-a="${a}" aria-pressed="${a===ra}">${D.seers[a].name}</button>`).join('');$('.when').innerHTML=['1번째','2번째','3번째','최종답'].map((t,i)=>`<button data-n="${i}" aria-pressed="${i===rn}">${t}</button>`).join('');
 const s=D.sec[ra][rn],m=D.mid[ra][rn];$('.paper').innerHTML=`<p class="meta">${D.seers[ra].model} · 걸린 시간 ${Math.floor(s/60)}분 ${Math.round(s%60)}초</p>`+(m?`<details class="mid"><summary>점을 보며 중얼거린 말</summary>${md(m)}</details>`:'')+md(D.full[ra][rn])}
$('.who').onclick=e=>{const b=e.target.closest('button');if(b){ra=b.dataset.a;read()}};$('.when').onclick=e=>{const b=e.target.closest('button');if(b){rn=+b.dataset.n;read()}};read();
$('.p1').textContent=D.prompt1.replace('{{도사}}','(여기에 도사마다 다른 한 줄)');$('.p2').textContent=D.prompt2.replace('{{도사}}','(여기에 도사마다 다른 한 줄)').replace(/\{\{이름\}\}/g,'(도사 이름)');
$('.pers').innerHTML=A.map(a=>`<li>${esc(D.persona[a])}</li>`).join('');
document.querySelectorAll('.copy').forEach(b=>b.onclick=async()=>{const t=b.dataset.k==='prompt1'?$('.p1').textContent:$('.p2').textContent;try{await navigator.clipboard.writeText(t);b.textContent='복사했어요'}catch(e){b.textContent='글을 길게 눌러 복사하세요'}setTimeout(()=>b.textContent='복사',1800)});
$('.how').innerHTML=`<ul><li><b>날짜</b> 2026년 12월 27일. 1회전은 AI마다 새 대화에서 세 번씩 모두 12번, 2회전은 한 번씩 4번입니다. 실패하거나 버린 답은 없습니다.</li><li><b>모델</b> ${A.map(a=>D.seers[a].model).join(', ')}. 추론 강도는 넷 다 xhigh로 맞췄고 검색, 코드, 시뮬레이션을 쓸 수 있게 열었습니다.</li><li><b>이름과 말투</b> 앞선 시험에서 AI가 스스로 지은 것을 고정했습니다.</li><li><b>점괘 기록</b> 1회전 12번 가운데 10번은 엽전이나 카드를 실제로 뽑은 실행 기록이 있습니다. 문복례(GPT)의 1번째와 2번째는 답에 뽑았다고 적혀 있지만 기록을 찾지 못했습니다.</li><li><b>조건의 차이</b> AI마다 쓰는 프로그램이 달라서 검색 방식과 도구가 똑같지는 않습니다. GPT, 제미나이, 그록은 작업용 기본 지침 일부가 켜진 채였습니다.</li><li><b>출처</b> 답 속의 통계는 AI가 찾아 적은 것입니다. “31개월째 하락”처럼 저희가 원문에서 확인하지 못한 말도 섞여 있습니다.</li><li><b>빼 달라고 한 것</b> 정치, 선거, 투자 추천, 집값, 재난, 전쟁, 감염병, 실제 인물의 사생활 등입니다.</li></ul>`;
})();
