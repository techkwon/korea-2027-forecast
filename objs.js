// 네 도사의 물건 (SVG). id 접두어로 그러데이션이 겹치지 않게 한다.
window.OBJ=(function(){
const lamp=p=>`<svg viewBox="0 0 200 300" aria-hidden="true"><defs>
<linearGradient id="${p}b" x1="0" x2="1"><stop offset="0" stop-color="#5d3c10"/><stop offset=".25" stop-color="#f1cf7a"/><stop offset=".5" stop-color="#b17f27"/><stop offset=".8" stop-color="#e3b655"/><stop offset="1" stop-color="#4c300b"/></linearGradient>
<radialGradient id="${p}f" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#fff8d8"/><stop offset=".45" stop-color="#ffc545"/><stop offset="1" stop-color="#ec5a17"/></radialGradient></defs>
<g class="flame"><path d="M100 22c20 28 25 44 14 60-5 8-23 8-28 0-10-16 2-32 14-60z" fill="url(#${p}f)"/><path d="M100 60c6 10 8 17 3 23-2 3-6 3-8 0-4-6 1-13 5-23z" fill="#fffbe8"/></g>
<path d="M97 82h6v14h-6z" fill="#2a1a0c"/><path d="M62 94h76c-2 20-16 30-38 30s-36-10-38-30z" fill="url(#${p}b)"/><ellipse cx="100" cy="94" rx="38" ry="6" fill="#6b4711"/>
<path d="M50 126h100l-8 12H58z" fill="url(#${p}b)"/><path d="M92 138h16l3 18-4 8 5 30-4 8 6 34H86l6-34-4-8 5-30-4-8z" fill="url(#${p}b)"/>
<path d="M84 236h32c4 16 34 20 46 32v10H38v-10c12-12 42-16 46-32z" fill="url(#${p}b)"/><ellipse cx="100" cy="278" rx="62" ry="7" fill="#5d3c10"/></svg>`;
const coin=p=>`<svg viewBox="0 0 260 260" aria-hidden="true"><defs><radialGradient id="${p}c" cx=".34" cy=".28" r=".95"><stop offset="0" stop-color="#e9c877"/><stop offset=".45" stop-color="#ad8337"/><stop offset="1" stop-color="#52380f"/></radialGradient></defs>
<path fill-rule="evenodd" fill="url(#${p}c)" d="M130 8a122 122 0 1 0 0 244 122 122 0 0 0 0-244zM98 98h64v64H98z"/>
<circle cx="130" cy="130" r="108" fill="none" stroke="#4a320c" stroke-width="5" opacity=".75"/><circle cx="130" cy="130" r="113" fill="none" stroke="#f3d998" stroke-width="3" opacity=".7"/>
<path d="M88 88h84v84H88z" fill="none" stroke="#f3d998" stroke-width="5" opacity=".75"/><path d="M96 96h68v68H96z" fill="none" stroke="#3d2908" stroke-width="4"/>
<g fill="none" stroke="#543a10" stroke-width="7" stroke-linecap="square"><path d="M112 42h36M130 34v40M114 60h32M112 76l-8 6M148 76l8 6"/><path d="M112 186h36M112 200h36M112 214h36M130 184v42"/><path d="M34 112h38M53 112v40M38 132h30M36 152h36"/><path d="M190 114h36M208 108v46M194 134h28M192 154h32"/></g></svg>`;
const fan=p=>{let r='',l='';const n=15,cx=180,cy=228;for(let i=0;i<=n;i++){const a=(-168+i*156/n)*Math.PI/180;const x=cx+Math.cos(a)*205,y=cy+Math.sin(a)*205,x1=cx+Math.cos(a)*92,y1=cy+Math.sin(a)*92;
if(i<n){const b=(-168+(i+1)*156/n)*Math.PI/180,m=(a+b)/2;const P=(t,R)=>`${(cx+Math.cos(t)*R).toFixed(1)} ${(cy+Math.sin(t)*R).toFixed(1)}`;l+=`<path d="M${P(a,92)}L${P(a,205)}L${P(m,202)}L${P(m,92)}z" fill="#fbf7ea"/><path d="M${P(m,92)}L${P(m,202)}L${P(b,205)}L${P(b,92)}z" fill="#dcd2ba"/>`}
const e=i===0||i===n;r+=`<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${e?'#4a1a12':'#a5793b'}" stroke-width="${e?10:3.4}" stroke-linecap="round"/>`}
return `<svg viewBox="-30 10 420 250" aria-hidden="true"><g>${r}${l}<path d="M${cx} ${cy}L${(cx+Math.cos(-168*Math.PI/180)*205).toFixed(1)} ${(cy+Math.sin(-168*Math.PI/180)*205).toFixed(1)}M${cx} ${cy}L${(cx+Math.cos(-12*Math.PI/180)*205).toFixed(1)} ${(cy+Math.sin(-12*Math.PI/180)*205).toFixed(1)}" stroke="#5a1f14" stroke-width="10" stroke-linecap="round"/></g><circle cx="${cx}" cy="${cy}" r="8" fill="#e2b95c" stroke="#5d3c10" stroke-width="2"/></svg>`};
const jar=p=>`<svg viewBox="0 0 260 260" aria-hidden="true"><defs><radialGradient id="${p}j" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#ecebe4"/><stop offset=".85" stop-color="#b3b6bb"/><stop offset="1" stop-color="#7c8290"/></radialGradient></defs>
<path d="M92 22h78l-3 14c50 12 81 50 80 94-1 48-34 82-78 96l2 14H92l1-14C48 212 14 178 13 132c-1-46 32-84 82-96z" fill="url(#${p}j)"/><ellipse cx="131" cy="22" rx="39" ry="5" fill="#8f939a"/><path d="M14 138c40 12 190 12 232-3" fill="none" stroke="#9fa2a6" stroke-width="1.4" opacity=".6"/><ellipse cx="182" cy="168" rx="22" ry="15" fill="#cdb48a" opacity=".22"/></svg>`;
return {claude:lamp,gpt:coin,gemini:fan,grok:jar}})();
