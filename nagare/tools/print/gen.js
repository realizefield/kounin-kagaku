/* 確認テストのPDFを作る。  NODE_PATH=$(npm root -g) node gen.js [単元番号…]
   出力：nagare/print/test_uNN.pdf（問題）・ans_uNN.pdf（答えと解説）・test_all.pdf・ans_all.pdf。番号をつけると、その単元だけ作る */
const fs=require("fs"),path=require("path"),os=require("os"),{chromium}=require("playwright");
const F=require("./figs.js"),L=[...require("./t1.js"),...require("./t2.js"),...require("./t3.js")];
const OUT=path.join(__dirname,"../../print"),only=process.argv.slice(2).map(Number);
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const T=s=>esc(s).replace(/\{([^:{}]+):([^{}]+)\}/g,"<ruby>$1<rt>$2</rt></ruby>").replace(/→/g,"→<wbr>").replace(/は(?=たら|しご|かる|かれ|がれ|げし|しる|じめ)/g,"は\u2060").replace(/全反射/g,"全\u2060反\u2060射");
const N="①②③④",ANS=s=>[...String(s).matchAll(/⟦(.+?)⟧/g)].map(m=>m[1]);
const LEN=s=>[...String(s).replace(/\{([^:{}]+):[^{}]+\}/g,"$1")].reduce((a,c)=>a+(/[ -~]/.test(c)?.6:1),0);
/* 空欄の幅は問題ごとに同じ（長さで答えがわからないように） */
const wid=ss=>Math.max(3.4,Math.min(11,Math.max(0,...ss.flatMap(ANS).map(LEN))*1.1+1.4)).toFixed(1);
const BL=(s,w)=>T(s).replace(/(＝ ?)?⟦(.+?)⟧( ?[A-Za-z%°℃％][A-Za-z\/²³]*|[^\s→⟦、。（<]{0,3}|)/g,(m,h="",a,r)=>`<span class="nb">${h}<span class="bl" style="width:${w}em"></span>${r}</span>`);
const table=t=>`<table>${t.map((r,i)=>`<tr>${r.map((c,j)=>i===0?`<th>${T(c)}</th>`:`<td class="${j?"":"z "}${LEN(c)<=6?"nw":""}">${T(c)}</td>`).join("")}</tr>`).join("")}</table>`;
const POS=[2,0,3,1,3,1,2,0,1,2,0,3,0,3,1,2];let cn=0;for(const l of L)for(const q of l.qs)if(q.c){const at=q.keep?q.keep.indexOf(q.c[0]):POS[cn++%16];q._at=at;if(q.keep)q._o=q.keep;else{q._o=q.c.slice(1);q._o.splice(at,0,q.c[0])}}
function make(l){const h=[],a=[];l.qs.forEach((q,i)=>{
  let b=`<p class="qq">${T(q.q)}</p>`,an="";
  if(q.sub){const it=q.sub.split(/　+(?=[ア-オ] )/);b+=`<p class="sb${it.some(x=>LEN(x)>13)&&it.length>1?" ln":""}">${it.map(x=>`<span>${T(x)}</span>`).join("")}</p>`}
  if(q.bank)b+=`<p class="bk"><i>語群</i>${[...q.bank].sort((x,y)=>[...x].reverse().join("").localeCompare([...y].reverse().join(""),"ja")).map(T).join("　／　")}</p>`;
  if(q.fig)b+=`<div class="fig">${F[q.fig]()}</div>`;if(q.t)b+=table(q.t);
  if(q.ox){b+=q.ox.map(([s],j)=>`<div class="ox"><b>(${j+1})</b><span>${T(s)}</span><u></u></div>`).join("");an=q.ox.map(([,v],j)=>`(${j+1}) ${v?"○":"×"}`).join("　")}
  if(q.w){const w=wid(q.w);b+=`<div class="ws">${q.w.map(s=>{const m=s.match(/^([^⟦]+)…(⟦[^⟧]+⟧)$/);return m?`<div class="w fx"><span>${T(m[1])}</span>${BL(m[2],w)}</div>`:`<div class="w">${BL(s,w)}</div>`}).join("")}</div>`;
    const v=q.w.map(s=>ANS(s).join(s.includes("→ ⟦")&&ANS(s).length>2?" → ":"、")).filter(Boolean);an=v.join("　／　")}
  if(q.c){b+=`<div class="op${q._o.every(c=>LEN(c)<=9)?" two":""}">${q._o.map((c,j)=>`<div><b>${N[j]}</b><span>${T(c)}</span></div>`).join("")}</div>`;an=N[q._at]+"　"+T(q.c[0])}
  h.push(`<div class="b q"><b class="n">${i+1}</b>${b}</div>`);
  a.push(`<div class="b a2"><p class="an"><b>${i+1}</b>${q.c?an:esc(an)}</p><p class="q0">${T(q.q)}</p><p>${T(q.e)}</p></div>`)});
  a.push(`<div class="b again"><b>まちがえた問題は…</b><br>番号に印をつけて、テキストの同じところを読み直しましょう。数日あけて、もう一度解くと力がつきます。</div>`);return[h,a]}
const CSS=fs.readFileSync(__dirname+"/print.css","utf8");
function layout(pages){const res=[];for(const g of pages){let ok=false,f,k;
  o:for(f=g.max;f>=g.min;f-=.1)for(k of g.ks){const p=document.createElement("div");p.className="pg "+g.cls;p.style.setProperty("--f",f+"pt");p.style.setProperty("--k",k);
    p.innerHTML=g.top+`<div class="cols"><div class="c"></div><div class="c"></div></div>`+g.foot;document.body.append(p);
    const cs=[...p.querySelectorAll(".c")],H=cs[0].clientHeight,used=c=>c.lastElementChild.getBoundingClientRect().bottom-c.getBoundingClientRect().top;
    cs[0].innerHTML=g.b.join("");const bs=[...cs[0].children],tp=bs.map(e=>e.getBoundingClientRect().top),bot=bs[bs.length-1].getBoundingClientRect().bottom;let best=null;
    for(let n=1;n<bs.length;n++){const m=Math.max(tp[n]-tp[0],bot-tp[n]);if(!best||m<best[1])best=[n,m]}
    if(best[1]>H-2){p.remove();continue}bs.slice(best[0]).forEach(e=>cs[1].append(e));
    if(cs.some(c=>used(c)>H+.5||c.scrollWidth>c.clientWidth+1)){p.remove();continue}
    for(const c of cs){const e=[...c.children].slice(1),free=H-used(c)-1,add=Math.min(free/Math.max(1,e.length),g.gap);e.forEach(x=>x.style.marginTop=`calc(${add}px + .55em)`)}
    ok=true;res.push(`${g.id} ${f.toFixed(1)}pt 図${k} 余り${cs.map(c=>Math.round((H-used(c))/3.78)).join("/")}mm`);break o}
  if(!ok)res.push("×おさまらない "+g.id)}return res}
const top=(l,kd,nm)=>`<header><b>江原予備校</b><span>高認 科学と人間生活</span><span class="sp"></span>${nm?`<span class="nm">名前<u></u>日付<u class="s"></u>得点<u class="s"></u>／10</span>`:""}<span class="kd">${kd}</span></header><div class="ti"><span class="no">単元${l.no}</span><h1>${T(l.title)}</h1></div>`;
const foot=(a,b)=>`<footer><span>江原予備校　〜 わかる・できる・自信がつく 〜</span><span>${a}</span><span>${b}</span></footer>`;
module.exports={L};
if(require.main===module)(async()=>{fs.mkdirSync(OUT,{recursive:true});const ls=L.filter(l=>!only.length||only.includes(l.no)),b=await chromium.launch(),p=await b.newPage(),f=path.join(os.tmpdir(),"kn-test.html");
  const pg=(l,k)=>{const[h,a]=make(l);return k==="test"?{id:l.no+"問題",cls:"k",max:12.4,min:9,ks:[1.25,1.1,1,.9],gap:30,b:h,top:top(l,"確認テスト",1),foot:foot("1問1点。自分のペースで解きましょう。",`単元${l.no}　確認テスト`)}:{id:l.no+"答え",cls:"k",max:12,min:8.5,ks:[1],gap:16,b:a,top:top(l,"答えと解説"),foot:foot("",`単元${l.no}　答えと解説`)}};
  const out=async(name,gs,title)=>{fs.writeFileSync(f,`<!DOCTYPE html><html lang="ja"><meta charset="utf-8"><title>${title}</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@500;700;900&display=block"><style>${CSS}</style><body><div id="pre" style="visibility:hidden;position:absolute">${gs.map(g=>g.top+g.b.join("")+g.foot).join("")}</div></body></html>`);
    await p.goto("file://"+f,{waitUntil:"networkidle"});await p.evaluate(async()=>{await document.fonts.ready;if(![...document.fonts].some(x=>x.status==="loaded"))throw new Error("フォントが読めません");document.getElementById("pre").remove()});
    const r=await p.evaluate(layout,gs);await p.pdf({path:path.join(OUT,name),preferCSSPageSize:true,printBackground:true});return r};
  for(const l of ls){const n=String(l.no).padStart(2,"0");for(const[k,t]of[["test","確認テスト"],["ans","確認テストの答え"]])console.log((await out(`${k}_u${n}.pdf`,[pg(l,k)],`単元${l.no} ${l.title} ${t}`)).join("\n"))}
  if(!only.length){await out("test_all.pdf",L.map(l=>pg(l,"test")),"科学と人間生活 確認テスト 全19単元");await out("ans_all.pdf",L.map(l=>pg(l,"ans")),"科学と人間生活 確認テストの答え 全19単元")}
  await b.close()})().catch(e=>{console.error(e);process.exit(1)});
