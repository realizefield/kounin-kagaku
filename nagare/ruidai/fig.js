/* 年度別の類題で使う図・グラフ・表（SVG）。すべてこのページのために新しくかいたもの */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const bx=s=>esc(s).replace(/【(.{1,2})】/g,"<b class=\"bx\">$1</b>");
const I="#24232b",G="#8a8794",COL=["#2d6cc0","#d6273a","#2f7d5b","#b07a12"];
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.z||14}" fill="${o.c||I}" text-anchor="${o.a||"middle"}" font-weight="${o.w||500}">${esc(s)}</text>`;
const L=(x1,y1,x2,y2,o={})=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c||I}" stroke-width="${o.w||1.5}"${o.d?` stroke-dasharray="${o.d}"`:""}${o.m?` marker-end="url(#ya)"`:""}/>`;
const R=(x,y,w,h,f="#fff",s=I,r=0,sw=1.5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const C=(x,y,r,f="#fff",s=I,sw=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const P=(d,f="none",s=I,w=1.5,x="")=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${x}/>`;
const poly=(p,f,s=I)=>P("M"+p.map(q=>q.join(" ")).join("L")+"Z",f,s,1.2);
const svg=(w,h,b,cap,wide)=>`<figure class="fig${wide?" wide":""}"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(cap.replace(/[【】]/g,""))}"><defs><marker id="ya" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="${I}"/></marker></defs>${b}</svg><figcaption>${bx(cap)}</figcaption></figure>`;
/* 表。1列目は見出し */
const tb=(cap,h,rows)=>`<figure class="fig tbl"><figcaption>${esc(cap)}</figcaption><div class="scroll"><table><tr>${h.map(x=>`<th>${bx(x)}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map((x,i)=>i?`<td>${bx(x)}</td>`:`<th>${bx(x)}</th>`).join("")}</tr>`).join("")}</table></div></figure>`;
const frame=(W,H,l,b,yt,Y,yl,xl)=>yt.map(v=>L(l,Y(v),W-14,Y(v),{c:"#e2dfd8",w:1})+T(l-7,Y(v)+5,v,{a:"end",z:13})).join("")+L(l,28,l,H-b)+L(l,H-b,W-14,H-b)+T(6,17,yl,{a:"start",z:13})+(xl?T((l+W)/2,H-6,xl,{z:13}):"");
/* 棒グラフ */
function bar(cap,{cats,ser,yt,yl,xl="",val=true}){const W=440,H=280,l=52,b=ser.length>1||xl?62:44,mx=yt[yt.length-1],Y=v=>H-b-(H-b-46)*v/mx,g=(W-14-l)/cats.length,w=Math.min(46,g*.72/ser.length);
  let s=frame(W,H,l,b,yt,Y,yl,ser.length>1?"":xl);
  cats.forEach((c,i)=>{const x0=l+g*(i+.5)-w*ser.length/2;s+=T(l+g*(i+.5),H-b+19,c,{z:13});ser.forEach((r,k)=>{const v=r.v[i];s+=R(x0+k*w,Y(v),w-2,Y(0)-Y(v),COL[k],COL[k],0,1)+(val?T(x0+k*w+w/2-1,Y(v)-5,v,{z:12}):"")})});
  if(ser.length>1)ser.forEach((r,k)=>{const x=l+20+k*190;s+=R(x,H-26,14,14,COL[k],COL[k])+T(x+20,H-14,r.n,{a:"start",z:13})});
  return svg(W,H,s,cap)}
/* 折れ線・曲線グラフ。p は [x,y] の並び */
function line(cap,{ser,xt,yt,yl,xl,extra,smooth,xn,nd}){const W=440,H=280,l=56,b=46,x0=xt[0],x1=xt[xt.length-1],y0=yt[0],y1=yt[yt.length-1],X=v=>l+(W-24-l)*(v-x0)/(x1-x0),Y=v=>H-b-(H-b-36)*(v-y0)/(y1-y0);
  let s=frame(W,H,l,b,yt,Y,yl,xl)+xt.map((v,i)=>L(X(v),H-b,X(v),H-b+5)+T(X(v),H-b+19,xn?xn[i]:v,{z:13})).join("");
  ser.forEach((r,k)=>{const q=r.p.map(a=>[X(a[0]),Y(a[1])]);let d="M"+q[0].join(" ");for(let i=1;i<q.length;i++){if(smooth){const m=(q[i-1][0]+q[i][0])/2;d+=`C${m} ${q[i-1][1]} ${m} ${q[i][1]} ${q[i].join(" ")}`}else d+="L"+q[i].join(" ")}
    s+=P(d,"none",COL[k],2.6,r.d?'stroke-dasharray="7 5"':"");if(!smooth&&!r.nd&&!nd)s+=q.map(a=>C(a[0],a[1],3.6,COL[k],COL[k])).join("");
    if(r.n)s+=T(X(r.at[0]),Y(r.at[1]),r.n,{c:COL[k],w:900,z:15})});
  (extra||[]).forEach(e=>{if(e.v!=null)s+=L(X(e.v),36,X(e.v),H-b,{c:G,d:"4 4"})+T(X(e.v),32,e.n,{z:14,w:900});else s+=T(X(e.x),Y(e.y),e.n,{z:14,w:900})});
  return svg(W,H,s,cap)}
/* 箱と矢印の図 n:{名前:[x,y,文字,色]}  e:[[から,まで,文字,点線,ずらす]] */
function flow(cap,w,h,n,e){const B={};let s="";for(const k in n){const [x,y,t]=n[k],ls=t.split("\n"),bw=n[k][4]||Math.max(...ls.map(a=>[...a].length))*15+18,bh=ls.length*18+14;B[k]={x,y,bw,bh,ls,c:n[k][3]||"#fff"}}
  const edge=(p,q,sh)=>{const dx=q.x-p.x,dy=q.y-p.y,t=Math.min(dx?(p.bw/2+3)/Math.abs(dx):9,dy?(p.bh/2+3)/Math.abs(dy):9);return [p.x+dx*t+sh[0],p.y+dy*t+sh[1]]};
  (e||[]).forEach(([a,b,t,d,sh,lo=[0,0]])=>{const o=sh||[0,0],p=edge(B[a],B[b],o),q=edge(B[b],B[a],o);s+=L(p[0],p[1],q[0],q[1],{m:1,w:2,d:d?"6 4":0});if(t){const v=Math.abs(q[0]-p[0])<40;s+=T((p[0]+q[0])/2+(v?8:0)+lo[0],(p[1]+q[1])/2+(v?5:-8)+lo[1],t,{z:13,a:v?"start":"middle",c:"#2d6cc0",w:700})}});
  for(const k in B){const b=B[k];s+=R(b.x-b.bw/2,b.y-b.bh/2,b.bw,b.bh,b.c,I,7);b.ls.forEach((t,i)=>s+=T(b.x,b.y-b.bh/2+21+i*18,t,{w:700}))}
  return svg(w,h,s,cap)}
const rad=d=>d*Math.PI/180,arr={m:1,w:2.4},RED="#d6273a",BLU="#2d6cc0",WAT="#dcecf7";
/* 境目での光の進み方 rays:[[上u/下d, 左-1/右1, 法線からの角度, 入ってくる光か, 文字, 点線]] */
function kyokai(cap,top,bot,rays,o={}){const cx=200,cy=120,len=108;let s=R(20,cy,360,110,WAT,"none")+L(20,cy,380,cy,{w:2})+(o.nn?"":L(cx,14,cx,226,{c:G,d:"5 4"}))+T(26,32,top,{a:"start",z:14})+T(26,220,bot,{a:"start",z:14});
  rays.forEach(([v,h,a,inn,t,d])=>{const k=v==="u"?-1:1,x=cx+h*len*Math.sin(rad(a)),y=cy+k*len*Math.cos(rad(a)),m=(p,q)=>p+(q-p)*.55;const [x1,y1,x2,y2]=inn?[x,y,cx,cy]:[cx,cy,x,y];
    s+=L(x1,y1,x2,y2,{c:RED,w:2.4,d:d?"5 4":0})+P(`M${m(x1,x2)} ${m(y1,y2)}l0 0`)+L(x1,y1,m(x1,x2),m(y1,y2),{c:RED,w:1,m:1});if(t)s+=T(x+h*(a>70?-6:12),y+(a>70?k*18:k*2+5),t,{w:900,z:15,a:h>0?"start":"end"})});
  (o.t||[]).forEach(([x,y,t])=>s+=T(x,y,t,{w:900,z:15,c:BLU}));return svg(400,240,s,cap)}
/* プリズム */
const prism=(cap,a="A",b="B")=>svg(420,220,poly([[110,170],[170,56],[230,170]],WAT)+L(14,146,139,112,arr)+T(16,130,"白色光",{a:"start"})+L(139,112,197,108,{w:2})+[["#d6273a",96],["#e0a31a",118],["#2f7d5b",140],["#5b45b0",164]].map(([c,y])=>L(197,108,366,y,{c:G,w:1.6})).join("")+L(368,60,368,196,{w:5})+T(384,96,a,{w:900,z:17,a:"start"})+T(384,176,b,{w:900,z:17,a:"start"})+T(368,48,"スクリーン",{z:13})+T(170,190,"プリズム",{z:13}),cap);
/* 2つのすき間と明暗のしま */
const young=cap=>svg(420,200,L(14,100,64,100,{...arr,c:RED})+T(14,88,"単色光",{a:"start",z:13})+L(70,20,70,94,{w:4})+L(70,106,70,180,{w:4})+[24,44,64].map(r=>P(`M${76+r*.7} ${100-r*.7}A${r} ${r} 0 0 1 ${76+r*.7} ${100+r*.7}`,"none",RED,1.2)).join("")+L(170,20,170,76,{w:4})+L(170,86,170,114,{w:4})+L(170,124,170,180,{w:4})+[24,48,72].flatMap(r=>[81,119].map(y=>P(`M${174+r*.7} ${y-r*.7}A${r} ${r} 0 0 1 ${174+r*.7} ${y+r*.7}`,"none",RED,1.2))).join("")+L(320,14,320,186,{w:3})+[0,1,2,3,4,5,6].map(i=>R(336,18+i*24,56,12,i===3?"#d6273a":"#ee8f99","none")).join("")+[0,1,2,3,4,5].map(i=>R(336,30+i*24,56,12,"#4a4650","none")).join("")+T(70,196,"すき間1つ",{z:12})+T(170,196,"すき間2つ",{z:12})+T(320,199,"スクリーン",{z:12})+T(366,196,"しま模様",{z:12}).replace('x="366"','x="384"'),cap);
/* 光ファイバー */
const fiber=cap=>svg(420,150,R(30,30,340,90,"#eee9dd")+R(30,52,340,46,WAT)+P("M10 88L70 54L140 96L210 54L280 96L350 54L396 82","none",RED,2.4,'marker-end="url(#ya)"')+T(200,46,"外側",{z:13})+T(200,80,"内側",{z:13})+T(12,108,"光",{a:"start"}),cap);
/* 上から見た部屋の鏡 */
const kagami=cap=>svg(420,230,R(120,20,180,8,"#8fb8dd")+T(210,14,"鏡",{z:13})+C(330,170,8,"#ffd75e")+T(330,196,"電球",{z:13})+[[60,170,"ア"],[200,170,"イ"],[250,170,"ウ"]].map(([x,y,t])=>C(x,y,6,I)+T(x,y+24,t,{w:900,z:16})).join("")+L(290,105,290,205,{w:5})+T(290,222,"ついたて",{z:12})+[0,1,2,3,4,5].map(i=>L(30+i*72,216,30+i*72,216,{})).join(""),cap);
/* 2枚の鏡 */
const kagami2=cap=>svg(300,210,L(60,30,60,180,{w:5,c:"#6d9cc7"})+L(60,180,280,180,{w:5,c:"#6d9cc7"})+L(230,24,136,177,{...arr,c:RED})+L(136,177,136,110,{c:G,d:"4 4"})+T(168,170,"ア",{w:900,z:16})+T(150,120,"イ",{w:900,z:16})+T(119,114,"ウ",{w:900,z:16})+L(136,177,64,60,{c:RED,w:2,d:"6 4"})+T(170,204,"鏡",{z:13})+T(40,110,"鏡",{z:13})+T(244,30,"光",{a:"start"}),cap);
/* コインと水 */
const coin=cap=>svg(320,200,P("M70 70L86 180H214L230 70","none")+P("M76 108L86 180H214L224 108Z",WAT,"none")+L(76,108,224,108,{c:BLU})+R(136,173,36,7,"#d9b24a")+P("M154 173L190 108L268 48","none",RED,2.2)+L(190,108,266,49,{c:RED,m:1,w:1})+T(286,44,"目",{w:900})+L(190,108,158,133,{c:RED,d:"4 4"})+T(146,130,"X",{w:900,z:16,c:BLU})+T(40,150,"水",{z:14})+L(50,146,92,146,{c:G,w:1}),cap);
/* なべの水 */
const nabe=cap=>svg(300,200,P("M70 50V150H230V50","none",I,3)+R(72,66,156,82,WAT,"none")+P("M150 138V84C150 74 130 74 108 80C92 86 92 120 104 134","none",RED,2.2,'marker-end="url(#ya)"')+P("M150 138V84C150 74 170 74 192 80C208 86 208 120 196 134","none",RED,2.2,'marker-end="url(#ya)"')+["M130 184q8 -18 0 -28","M150 184q8 -18 0 -28","M170 184q8 -18 0 -28"].map(d=>P(d,"none","#e08a1a",3)).join("")+T(250,176,"火",{z:14})+T(246,96,"水",{z:14}),cap);
/* 溶鉱炉 */
const ro=(cap,n=["鉄鉱石・コークス・石灰石","銑鉄"])=>svg(400,230,P("M160 40L130 150L146 190H224L240 150L210 40Z","#fbe9dc",I,2)+L(185,10,185,48,arr)+T(196,20,n[0],{a:"start",z:14})+L(80,160,132,160,{...arr,c:RED})+L(290,160,238,160,{...arr,c:RED})+T(52,165,"熱風",{z:14})+T(318,165,"熱風",{z:14})+L(224,184,276,204,arr)+T(282,212,n[1],{a:"start",z:14,w:900})+L(146,178,100,194,arr)+T(60,204,"スラグ",{z:14})+T(185,118,"溶鉱炉",{w:700}),cap);
/* 銅の電解精錬 */
const denkai=(cap,a="粗銅",b="純銅",liq="硫酸銅(Ⅱ)水溶液")=>svg(400,220,P("M90 70V200H310V70","none",I,3)+R(92,96,216,102,WAT,"none")+R(130,60,22,116,"#b5633a")+R(248,60,22,116,"#d98a5b")+L(141,60,141,28)+L(259,60,259,28)+L(141,28,188,28)+L(212,28,259,28)+L(188,16,188,40,{w:2})+L(212,22,212,34,{w:4})+T(180,14,"＋",{w:900})+T(222,14,"－",{w:900})+T(122,56,a,{a:"end",w:900})+T(278,56,b,{a:"start",w:900})+T(200,190,liq,{z:13})+L(164,130,234,130,{...arr,c:BLU})+T(200,122,"Cu²⁺",{z:14}),cap);
/* セッケンの分子と、油を包む形 */
const soap=(cap,x="ア",y="イ")=>svg(420,150,P("M30 76l18 -10l18 10l18 -10l18 10l18 -10l18 10l18 -10l18 10","none","#b07a12",5)+C(196,72,17,"#8fc0ee")+T(110,104,x,{w:900,z:17})+T(196,112,y,{w:900,z:17})+C(330,74,24,"#f3dc9a")+T(330,79,"油",{w:700})+[...Array(12)].map((_,i)=>{const a=i*Math.PI/6,c=Math.cos(a),q=Math.sin(a);return L(330+20*c,74+20*q,330+48*c,74+48*q,{c:"#b07a12",w:3})+C(330+54*c,74+54*q,7,"#8fc0ee")}).join("")+T(110,142,"分子の形（模式図）",{z:12})+T(330,146,"油よごれを包む様子",{z:12}),cap);
/* 繊維の断面と側面 */
const seni=cap=>svg(420,170,[["A",70],["B",210],["C",350]].map(([t,x])=>T(x,20,t,{w:900,z:17})).join("")+P("M40 52C44 36 96 36 100 52C104 70 40 72 40 52Z","#f4efe2")+P("M54 54q16 -8 32 0","none",I,3)+P("M56 90C76 100 40 116 60 128C74 138 56 146 60 156M80 90C100 100 64 116 84 128C98 138 80 146 84 156","none")+C(210,54,19,"#f4efe2")+R(200,90,20,66,"#f4efe2")+C(350,54,21,"#f4efe2")+C(350,54,8,"#e6ddc8")+R(338,90,24,66,"#f4efe2")+[100,113,126,139].map(y=>P(`M338 ${y}l8 8l8 -8l8 8`,"none")).join("")+T(8,58,"断面",{a:"start",z:12})+T(8,128,"側面",{a:"start",z:12}),cap);
/* 眼の断面 n:{cornea,iris,lens,ciliary,vitreous,retina,fovea,blind,nerve} */
function eye(cap,n){const pt={cornea:[92,120,40,60],iris:[116,96,90,28],lens:[128,130,46,196],ciliary:[136,80,166,18],vitreous:[205,125,205,130],retina:[262,64,322,34],fovea:[284,124,336,122],blind:[276,154,336,166],nerve:[300,170,330,204]};
  let s=C(200,122,86,"#fffdf6",I,3)+P("M122 86C92 96 88 148 122 158","#eef6fc",I,2)+P("M258 60C296 92 296 152 258 184","none",RED,4)+P("M276 156L322 180M268 170L312 194","none","#b07a12",3)+L(120,88,122,106,{w:5,c:"#6b4a2a"})+L(122,140,120,158,{w:5,c:"#6b4a2a"})+P("M130 98C146 108 146 138 130 148C122 138 122 108 130 98Z","#cfe3f5",I,2)+L(130,98,138,68,{w:3,c:"#a35"})+L(130,148,138,178,{w:3,c:"#a35"})+L(10,122,74,122,{m:1,c:"#e0a31a",w:3})+T(10,112,"光",{a:"start",z:14});
  for(const k in n){const [x,y,a,b]=pt[k];if(k!=="vitreous")s+=L(x,y,a,b+(b>y?-12:5),{c:G,w:1});s+=T(a,b,n[k],{w:900,z:15,a:a>320?"start":"middle"})}return svg(420,216,s,cap)}
/* 明期と暗期 rows:[[名前,[[L/D/F/R,時間]],結果]]  F:短い光 */
function hiru(cap,rows,o={}){let s="";const x0=40,w=o.w||11;rows.forEach(([n,g,r],i)=>{const y=34+i*44;let x=x0;s+=T(18,y+17,n,{w:900,z:16});g.forEach(([k,h])=>{const c={L:"#fff3c4",D:"#4a4650",F:"#ffd75e",A:"#ef7f8b",B:"#a8324a"}[k];s+=R(x,y,h*w,24,c,I,0,1);const t={L:"明期",D:"暗期",A:"赤",B:"遠赤"}[k];if(t&&h*w>30)s+=T(x+h*w/2,y+17,t,{z:12,c:k==="D"||k==="B"?"#fff":I});x+=h*w});s+=T(x+10,y+17,r||"",{a:"start",z:13,w:700})});
  if(o.cr)s+=L(x0+(24-o.cr)*w,24,x0+(24-o.cr)*w,30+rows.length*44,{c:RED,d:"5 3"})+T(x0+(24-o.cr)*w,18,"ここから右が限界暗期の長さ",{z:12,c:RED});return svg(420,44+rows.length*44,s,cap)}
/* 光のほうへ曲がる芽生え */
const mebae=cap=>svg(320,190,P("M90 170C90 110 92 80 140 50","none","#6fb58a",16)+R(60,168,60,14,"#b89468")+L(300,60,186,60,{...arr,c:"#e0a31a"})+T(262,50,"光",{w:900})+T(66,112,"ア",{w:900,z:17})+T(126,122,"イ",{w:900,z:17}),cap);
/* フラスコ [[名前,形 s/n,文字]] */
const fla=(cap,a)=>svg(a.length*140,210,a.map(([t,k,d],i)=>{const x=i*140+64;return C(x,130,38,"#fff",I,2)+P(`M${x-36} 134A37 37 0 0 0 ${x+36} 134Z`,"#f0d9b0","none")+R(x-9,k==="s"?62:44,18,k==="s"?34:52,"#fff","#fff")+(k==="s"?P(`M${x-9} 95V66C${x-9} 34 ${x+30} 34 ${x+34} 62C${x+36} 82 ${x+50} 80 ${x+62} 62M${x+9} 95V68C${x+9} 54 ${x+18} 52 ${x+22} 70C${x+26} 98 ${x+54} 96 ${x+68} 70`,"none",I,2):L(x-9,94,x-9,44,{w:2})+L(x+9,94,x+9,44,{w:2}))+T(x,26,t,{w:900,z:16})+d.split("\n").map((v,j)=>T(x,188+j*16,v,{z:12.5})).join("")}).join(""),cap);
/* シャーレ [[名前,all/halo,文字]] */
const petri=(cap,a)=>svg(a.length*170,190,a.map(([t,k,d],i)=>{const x=i*170+85;return C(x,90,58,k==="none"?"#f7f3e6":"#6b6fb5",I,2)+[[-20,-16],[22,-6],[-2,24]].map(([p,q])=>k==="dots"?C(x+p,90+q,7,"#fff")+C(x+p+16,90+q+12,4,"#e8d58a"):(k==="halo"?C(x+p,90+q,17,"#f7f3e6","none"):"")+(k==="none"?"":C(x+p,90+q,8,"#b98a5a"))).join("")+T(x,22,t,{w:900,z:16})+T(x,170,d,{z:12.5})}).join(""),cap);
/* 地震の記録 st:[[名前,P,S]]  時刻は秒 */
function jishin(cap,st,mx,o={}){const X=t=>60+t*(330/mx);let s="";st.forEach(([n,p,q],i)=>{const y=40+i*50;s+=T(28,y+5,n,{w:900});let d=`M60 ${y}H${X(p)}`;for(let x=X(p),k=0;x<X(q);x+=4,k++)d+=`L${x+2} ${y+(k%2?5:-5)}`;for(let x=X(q),k=0;x<Math.min(392,X(q)+110);x+=5,k++)d+=`L${x+2} ${y+(k%2?1:-1)*(19-k*.6)}`;s+=P(d,"none",BLU,1.5)});const b=40+st.length*50-10;s+=L(60,b,394,b);for(let t=0;t<=mx;t+=o.st||10)s+=L(X(t),b,X(t),b+5)+T(X(t),b+19,t,{z:13});
  if(o.al!=null)s+=L(X(o.al),14,X(o.al),b,{c:RED,d:"5 3",w:2})+T(X(o.al),12,o.aln||"速報",{z:12,c:RED});(o.t||[]).forEach(([t,i,n])=>s+=T(X(t),40+i*50-24,n,{w:900,z:15,c:RED}));return svg(410,b+38,s+T(225,b+35,o.xl||"時間（秒）",{z:13}),cap)}
/* プレートの断面 */
const plate=(cap,n)=>svg(420,210,R(0,66,250,26,"#cfe6f7","none")+P("M0 92H176L330 210H270L160 126H0Z","#d5c5a5")+P("M176 92L214 70C250 40 330 36 420 44V210H330Z","#e5dcc0")+L(12,108,66,108,arr)+T(70,84,"海",{z:13})+T(124,116,n[0],{w:900})+T(340,96,n[1],{w:900})+L(176,40,176,86,{m:1,c:RED,w:2})+T(176,32,n[2],{w:900,c:RED})+(n[3]?T(222,122,"×",{z:24,w:900,c:RED})+T(244,112,n[3],{w:900,c:RED}):"")+(n[4]?T(310,64,"×",{z:24,w:900,c:RED})+T(332,66,n[4],{w:900,c:RED}):""),cap);
/* 火山の形 [[名前,shield/strato/dome]] */
const volc=(cap,a)=>svg(420,140,a.map(([t,k],i)=>{const x=i*140+70;return P({shield:`M${x-64} 100C${x-30} 88 ${x-12} 80 ${x} 80C${x+12} 80 ${x+30} 88 ${x+64} 100Z`,strato:`M${x-52} 100C${x-26} 90 ${x-14} 60 ${x-8} 40H${x+8}C${x+14} 60 ${x+26} 90 ${x+52} 100Z`,dome:`M${x-36} 100C${x-40} 50 ${x-18} 38 ${x} 38C${x+18} 38 ${x+40} 50 ${x+36} 100Z`}[k],"#d8c3b0",I,2)+L(x-66,100,x+66,100)+T(x,126,t,{w:900,z:16})}).join(""),cap);
/* 月の位置（北極側から見た図） 右から太陽の光 */
const tsuki=(cap,n)=>svg(420,250,C(190,125,90,"none",G)+P("M205 125A15 15 0 0 1 175 125Z","#fff")+C(190,125,17,"#8fc0ee")+T(190,131,"地球",{z:12,w:700})+[[280,125],[190,35],[100,125],[190,215]].map(([x,y],i)=>C(x,y,12,"#4a4650")+P(`M${x} ${y-12}A12 12 0 0 1 ${x} ${y+12}Z`,"#fff8d8")+T(x+[22,24,-24,24][i],y+[-12,-4,-12,14][i],n[i],{w:900,z:17})).join("")+[70,125,180].map(y=>L(400,y,336,y,{...arr,c:"#e0a31a"})).join("")+T(368,50,"太陽の光",{z:13})+P("M262 66A92 92 0 0 0 246 52","none",I,2,'marker-end="url(#ya)"')+T(276,56,"公転",{z:12}),cap);
/* 月の形 [[名前,R/L/r/l/F/N]] 半月・三日月・満月 */
const katachi=(cap,a)=>svg(a.length*100,130,a.map(([t,k],i)=>{const x=i*100+50,y=50,Y="#ffe58a";let s=C(x,y,30,k==="F"?Y:"#4a4650");if(k==="R"||k==="L")s+=P(`M${x} ${y-30}A30 30 0 0 ${k==="R"?1:0} ${x} ${y+30}Z`,Y);if(k==="r"||k==="l"){const f=k==="r";s+=P(`M${x} ${y-30}A30 30 0 0 ${f?1:0} ${x} ${y+30}A36 36 0 0 ${f?0:1} ${x} ${y-30}Z`,Y)}return s+T(x,112,t,{w:900,z:16})}).join(""),cap);
/* 地球の公転と星座 */
const kisetsu=(cap,n=["春分","夏至","秋分","冬至"],c=["おとめ座","いて座","うお座","ふたご座"])=>svg(420,300,`<ellipse cx="210" cy="150" rx="120" ry="78" fill="none" stroke="${G}"/>`+C(210,150,20,"#ffd75e")+T(210,155,"太陽",{z:12,w:700})+[[210,228],[330,150],[210,72],[90,150]].map(([x,y],i)=>C(x,y,12,"#8fc0ee")+T(x+[0,-34,0,34][i],y+[30,5,-18,5][i],n[i],{z:13,w:700})).join("")+[[210,286],[388,120],[210,26],[34,120]].map(([x,y],i)=>T(x,y,c[i],{w:900,c:BLU,z:14})).join("")+P("M300 210A124 82 0 0 0 318 194","none",I,2,'marker-end="url(#ya)"'),cap);
/* 天球 */
const tenkyu=(cap,n=["ア"])=>svg(360,220,`<ellipse cx="180" cy="160" rx="140" ry="34" fill="#eef3e6" stroke="${I}"/>`+P("M40 160A140 140 0 0 1 320 160","none",I,1.5)+T(180,14,"天頂",{z:13})+T(28,166,"南",{w:900})+T(334,166,"北",{w:900})+T(180,212,"東",{w:900})+T(196,140,"西",{w:900})+C(180,160,3,I)+P("M180 194C120 180 82 110 96 56","none",RED,2.2)+C(96,48,7,"#ffd75e")+P("M96 56C120 60 170 96 180 126","none",RED,2,'stroke-dasharray="5 4"')+L(180,160,98,52,{c:G})+P("M140 160A40 40 0 0 1 156 128","none",BLU,2)+T(128,148,n[0],{w:900,z:16,c:BLU})+L(180,160,180,22,{c:G,d:"4 4"}),cap);
/* 太陽と黒点 [[名前,[[x,y,文字]]]] x,yは-1〜1 */
const taiyo=(cap,a)=>svg(a.length*140,166,a.map(([t,p],i)=>{const x=i*140+70;return C(x,80,54,"#ffe9a8",I,2)+L(x-54,80,x+54,80,{c:G,d:"4 4",w:1})+p.map(([u,v,n])=>`<ellipse cx="${x+u*54}" cy="${80+v*54}" rx="${(6*Math.sqrt(1-u*u)).toFixed(1)}" ry="6" fill="${I}"/>`+T(x+u*54+(u>.6?-14:14),80+v*54+(v<0?-7:16),n,{z:13,w:700})).join("")+T(x,20,"北",{z:12})+T(x,156,t,{w:900,z:15})}).join(""),cap);
/* 大気の循環 */
const junkan=(cap,n)=>svg(400,250,C(170,125,104,"#eaf3fb",I,2)+[0,30,60].flatMap(d=>(d?[d,-d]:[0]).map(q=>{const y=125-104*Math.sin(rad(q)),h=104*Math.cos(rad(q));return L(170-h,y,170+h,y,{c:G,d:q?"4 4":0,w:1})+T(170+h+8,y+5,(q?Math.abs(q)+"°":"0°（赤道）"),{a:"start",z:12})})).join("")+[[110,79,82,111],[190,79,162,111],[250,79,222,111]].map(a=>L(...a,{...arr,c:BLU})).join("")+[[92,66,122,48],[150,66,186,48],[212,66,240,48]].map(a=>L(...a,{...arr,c:RED})).join("")+[[156,24,140,34],[208,24,192,34]].map(a=>L(...a,{...arr,c:"#2f7d5b"})).join("")+[[82,139,54+28,139]].map(()=>"").join("")+[[110,171,82,139],[190,171,162,139],[250,171,222,139]].map(a=>L(...a,{...arr,c:BLU})).join("")+T(50,100,n[0],{w:900,z:16,a:"end"})+T(68,56,n[1],{w:900,z:16,a:"end"})+T(170,14,"北",{z:13})+T(170,246,"南",{z:13}),cap);
/* 日本のまわりの気団（位置はおおよそ） */
const kidan=(cap,n=["ア","イ","ウ"])=>svg(400,250,R(0,0,400,250,"#e6f1fa","none")+P("M0 0H190C170 40 150 60 128 78C118 100 128 120 112 136C96 130 98 112 88 104C70 110 50 130 40 170L0 200Z","#eee6d2",G)+P("M250 66l26 -8l10 16l-20 14l-18 -6ZM246 92C254 116 246 140 218 156L176 172L172 164L206 148C228 134 236 116 238 94ZM160 172l14 2l-6 24l-14 -4ZM184 176l16 -4l2 10l-14 4Z","#cfe0b8",G)+[[78,46,62,32,n[0]],[330,52,54,30,n[1]],[308,206,70,34,n[2]]].map(([x,y,a,b,t])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#fff" fill-opacity=".75" stroke="${RED}" stroke-width="2"/>`+T(x,y+6,t,{w:900,z:17})).join("")+T(196,122,"日本海",{z:11})+T(330,136,"太平洋",{z:12}),cap);
/* 台風の進路と地点 */
const taifu=(cap,pt)=>svg(400,230,R(0,0,400,230,"#e6f1fa","none")+P("M96 230C150 170 186 120 226 20","none",RED,2.6,'marker-end="url(#ya)"')+C(110,212,11,"#fff",RED,2.5)+T(84,206,"台風",{z:13,w:700})+pt.map(([x,y,n])=>C(x,y,5,I)+T(x+13,y+6,n,{w:900,z:17,a:"start"})).join("")+L(330,216,390,216,{w:3})+T(360,208,"100 km",{z:12})+T(20,24,"北が上",{a:"start",z:12}),cap);
/* 川と地形（上から見た図） */
const kawa=(cap,n)=>svg(430,190,R(0,0,130,190,"#c9bd9c","none")+R(130,0,220,190,"#e4ecd2","none")+R(350,0,80,190,"#cfe6f7","none")+P("M130 92L196 56C206 80 206 112 196 132Z","#efdcae",G)+P("M350 92L322 70V122Z","#efdcae",G)+P("M0 70L60 96L130 94C180 94 196 60 226 66C262 74 236 128 268 128C300 128 296 96 350 96","none",BLU,5)+P("M212 146C214 170 250 172 254 150","none",BLU,6)+T(65,30,"山地",{z:13})+T(238,24,"平野",{z:13})+T(392,30,"海",{z:13})+T(66,128,n[0],{w:900,z:17})+T(164,146,n[1],{w:900,z:17})+T(276,172,n[2],{w:900,z:17})+T(334,60,n[3],{w:900,z:17}),cap);
/* 海岸段丘 */
const dankyu=cap=>svg(400,170,P("M0 170V40H110L126 86H220L236 130H300L400 162V170Z","#d8c9a6")+P("M288 128H400V162L300 130Z","#cfe6f7","none")+L(300,128,400,128,{c:BLU})+T(56,32,"平らな面①",{z:13})+T(172,78,"平らな面②",{z:13})+T(236,150,"波が今けずる所",{z:12})+T(360,122,"海",{z:13}),cap);
/* 液状化の実験 */
const ekijo=cap=>svg(320,190,P("M50 40V160H270V40","none",I,3)+R(52,84,216,75,"#d9c7a0","none")+C(110,66,18,"#777")+C(212,128,18,"#fff")+T(110,40,"金属の球",{z:13})+T(212,102,"中が空の球",{z:13})+T(116,136,"水をふくんだ砂",{z:13})+T(160,182,"⇔　ゆらす",{z:13}),cap);
module.exports={tb,bar,line,flow,kyokai,prism,young,fiber,kagami,kagami2,coin,nabe,ro,denkai,soap,seni,eye,hiru,mebae,fla,petri,jishin,plate,volc,tsuki,katachi,kisetsu,tenkyu,taiyo,junkan,kidan,taifu,kawa,dankyu,ekijo};
