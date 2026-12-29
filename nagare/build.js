/* node build.js で app.html ＋ data.js ＋ units/*.js から index.html を作る。
   app.html は「生物基礎」と「科学と人間生活」で同じもの。科目名・色・PDF などのちがいは site.json に書く。
   画面を直すときは、両方のリポジトリの app.html を同じ内容にする。 */
const fs=require('fs');
const ud=fs.readdirSync(__dirname+"/units").filter(f=>f.endsWith(".js")).sort().map(f=>fs.readFileSync(__dirname+"/units/"+f,"utf8")).join("\n");
const d=fs.readFileSync(__dirname+"/data.js","utf8")+"\n"+ud+"\nUNITS.sort((a,b)=>a.no-b.no);\n",site=JSON.parse(fs.readFileSync(__dirname+"/site.json","utf8")),
  a=fs.readFileSync(__dirname+"/app.html","utf8").replace(/\{\{(\w+)\}\}/g,(m,k)=>{if(!(k in site))throw new Error("site.json に "+k+" がありません");return site[k]});
const au=fs.existsSync(__dirname+"/audio/manifest.json")?"const AUDIO="+JSON.stringify(Object.keys(JSON.parse(fs.readFileSync(__dirname+"/audio/manifest.json","utf8"))))+";\n":"";
/* ruidai/：過去問の年度別の類題（ruidai.html を作る）。このフォルダがない科目では、リンクが出ない */
const ru=fs.existsSync(__dirname+"/ruidai")?"\nconst RUIDAI=1;":"";
fs.writeFileSync(__dirname+"/index.html",a.replace('/*__DATA__*/',()=>au+d+ru));
/* チェック：説明のない語句、選択肢の重複 */
eval(d.replace(/^const /gm,'var ')+';global.T=TERMS;global.U=UNITS');
const strip=s=>s.replace(/\{([^:{}]+):[^{}]+\}/g,"$1");
/* print/ のPDFがそろっているか（data.js の PRINTS がある科目だけ） */
if(typeof PRINTS!=="undefined")for(const u of U)for(const k of["text","test","ans"]){const f=`/print/${k}_u${String(u.no).padStart(2,"0")}.pdf`;if(!fs.existsSync(__dirname+f))console.log("PDFがありません",f)}
const miss=new Set(),strs=[];(function w(o){if(typeof o==="string")strs.push(o);else if(o&&typeof o==="object")Object.values(o).forEach(w)})(U);
(strs.join("\n").match(/\[\[(.+?)\]\]|\(\((.+?)\)\)/g)||[]).forEach(m=>{const x=m.slice(2,-2).split("=");const k=x[1]||strip(x[0]);if(!T[k])miss.add(k)});
console.log('missing',[...miss]);
U.forEach(u=>u.quiz.forEach(q=>{if(new Set(q.c).size!==4)console.log('dup',u.id,q.q)}));
console.log(U.map(u=>u.id+":"+u.quiz.length).join(" "), 'terms', Object.keys(T).length);
if(ru)require("./ruidai/build.js")(a.match(/<style>[\s\S]*?<\/style>/)[0],U,site);
