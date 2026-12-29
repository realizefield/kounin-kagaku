/* node build.js で app.html ＋ data.js ＋ units/*.js から index.html を作る。
   app.html は「生物基礎」と「科学と人間生活」で同じもの。科目名・色・PDF などのちがいは site.json に書く。
   画面を直すときは、両方のリポジトリの app.html を同じ内容にする。 */
const fs=require('fs');
const ud=fs.readdirSync(__dirname+"/units").filter(f=>f.endsWith(".js")).sort().map(f=>fs.readFileSync(__dirname+"/units/"+f,"utf8")).join("\n");
const d=fs.readFileSync(__dirname+"/data.js","utf8")+"\n"+ud+"\nUNITS.sort((a,b)=>a.no-b.no);\n",
  /* mondai/uNN.js：練習問題・確認問題・計算トレーニング。このフォルダがない科目では、タブが出ない */
  mo=fs.existsSync(__dirname+"/mondai")?"const MONDAI={};\n"+fs.readdirSync(__dirname+"/mondai").filter(f=>f.endsWith(".js")).sort().map(f=>fs.readFileSync(__dirname+"/mondai/"+f,"utf8")).join("\n"):"",
  /* anime/uNN.js：動く解説。このフォルダがない科目・単元では、ボタンが出ない */
  an=fs.existsSync(__dirname+"/anime")?fs.readdirSync(__dirname+"/anime").filter(f=>f.endsWith(".js")).sort().map(f=>fs.readFileSync(__dirname+"/anime/"+f,"utf8")).join("\n"):"",site=JSON.parse(fs.readFileSync(__dirname+"/site.json","utf8")),
  a=fs.readFileSync(__dirname+"/app.html","utf8").replace(/\{\{(\w+)\}\}/g,(m,k)=>{if(!(k in site))throw new Error("site.json に "+k+" がありません");return site[k]});
const au=fs.existsSync(__dirname+"/audio/manifest.json")?"const AUDIO="+JSON.stringify(Object.keys(JSON.parse(fs.readFileSync(__dirname+"/audio/manifest.json","utf8"))))+";\n":"";
/* ruidai/：過去問の年度別の類題（ruidai.html を作る）。このフォルダがない科目では、リンクが出ない */
const ru=fs.existsSync(__dirname+"/ruidai")?"\nconst RUIDAI=1;":"";
fs.writeFileSync(__dirname+"/index.html",a.replace('/*__DATA__*/',()=>au+d+mo+"\n"+an+ru));
/* チェック：説明のない語句、選択肢の重複 */
eval(d.replace(/^const /gm,'var ')+';global.T=TERMS;global.U=UNITS');
if(mo)eval(mo.replace('const MONDAI','global.MONDAI'));
if(an)eval(an.replace('const ANIME={}, ANIME_DRAW={}','global.ANIME={};global.ANIME_DRAW={}').replace('const AN=','global.AN='));
const strip=s=>s.replace(/\{([^:{}]+):[^{}]+\}/g,"$1");
/* print/ のPDFがそろっているか（data.js の PRINTS がある科目だけ） */
if(typeof PRINTS!=="undefined")for(const u of U)for(const k of["text","test","ans"]){const f=`/print/${k}_u${String(u.no).padStart(2,"0")}.pdf`;if(!fs.existsSync(__dirname+f))console.log("PDFがありません",f)}
const miss=new Set(),strs=[];(function w(o){if(typeof o==="string")strs.push(o);else if(o&&typeof o==="object")Object.values(o).forEach(w)})(U);
(strs.join("\n").match(/\[\[(.+?)\]\]|\(\((.+?)\)\)/g)||[]).forEach(m=>{const x=m.slice(2,-2).split("=");const k=x[1]||strip(x[0]);if(!T[k])miss.add(k)});
console.log('missing',[...miss]);
U.forEach(u=>u.quiz.forEach(q=>{if(new Set(q.c).size!==4)console.log('dup',u.id,q.q)}));
console.log(U.map(u=>u.id+":"+u.quiz.length).join(" "), 'terms', Object.keys(T).length);
if(mo){
  const has=f=>fs.existsSync(__dirname+"/"+f)||console.log("画像なし",f);
  U.forEach(u=>{const m=MONDAI[u.no];if(!m)return console.log("練習・確認問題なし",u.id);
    [...m.practice,...m.check].forEach(s=>{(s.figs||[]).forEach(f=>has(f[0]));
      (s.w||[]).forEach(w=>/⟦.+?⟧/.test(w)||console.log("空欄なし",u.id,w));
      (s.q||[]).forEach(q=>{(q.figs||[]).forEach(f=>has(f[0]));if(new Set(q.c).size!==4||!(q.a>=0&&q.a<4)||!q.e)console.log("問題の形がちがう",u.id,q.q)})});
    (m.calc||[]).forEach(p=>p.fig&&has(p.fig))});
  console.log("練習・確認", U.map(u=>u.id+":"+MONDAI[u.no].practice.reduce((n,s)=>n+(s.w||s.q).length,0)+"+"+MONDAI[u.no].check.reduce((n,s)=>n+s.q.length,0)).join(" "));
}
if(an)Object.entries(ANIME).forEach(([no,a])=>{const u=U.find(u=>u.no==no);
  a.lines.forEach((x,i)=>{if(!ANIME_DRAW[x.sc])return console.log("場面なし",no,i,x.sc);if(/NaN|undefined/.test([0,1,3,9,99].map(t=>ANIME_DRAW[x.sc](t,AN.prog(x.k,t),x.o||{})).join("")))console.log("絵の計算がおかしい",no,i);
    (x.t.match(/\[\[(.+?)\]\]/g)||[]).forEach(m=>T[m.slice(2,-2).split("=").pop()]||console.log("動く解説：説明のない語句",m));
    if(!fs.existsSync(__dirname+`/audio/${u.id}_m_${i}.mp3`))console.log("動く解説：音声なし",u.id,i)});
  console.log("動く解説",u.id,a.lines.length+"文")});
if(ru)require("./ruidai/build.js")(a.match(/<style>[\s\S]*?<\/style>/)[0],U,site);
