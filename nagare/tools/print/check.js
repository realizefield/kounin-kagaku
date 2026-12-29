/* node check.js  今ある問題（4択テスト・年度別の類題・確認テキスト・演習テキスト）と、文章が似ている確認テストの問題をさがす */
const fs=require("fs"),path=require("path"),cp=require("child_process"),ROOT=path.join(__dirname,"../..");
const {L}=require("./gen.js"),n=s=>String(s).replace(/\{([^:{}]+):[^{}]+\}/g,"$1").replace(/<[^>]+>/g,"").replace(/[\s　、。「」『』（）()〜・／…\[\]⟦⟧?？．，]/g,"");
const src=[];eval((fs.readFileSync(ROOT+"/data.js","utf8")+fs.readdirSync(ROOT+"/units").filter(f=>f.endsWith(".js")).map(f=>fs.readFileSync(ROOT+"/units/"+f,"utf8")).join("\n")).replace(/^const /gm,"var ")+";for(const u of UNITS)for(const q of u.quiz)src.push(['4択'+u.no,n(q.q)])");
for(const f of fs.readdirSync(ROOT+"/ruidai").filter(f=>/^r\d\.js$/.test(f)))for(const m of fs.readFileSync(ROOT+"/ruidai/"+f,"utf8").matchAll(/\bq:\s*(["'`])((?:\\.|(?!\1)[\s\S])*)\1/g))src.push(["類題"+f,n(m[2])]);
for(const k of["kakunin","ensyu"]){const t=cp.execFileSync("pdftotext",["-layout",`${ROOT}/../pdf/kagaku-${k}-text.pdf`,"-"],{maxBuffer:1e8}).toString();for(const b of t.split(/\n\s*(?=問?\d+[.\s　])/))src.push([k,n(b.split("①")[0]).slice(0,200)])}
console.log("くらべた問題",src.length);const G=(s,k=3)=>{const r=new Set();for(let i=0;i+k<=s.length;i++)r.add(s.slice(i,i+k));return r},S=src.filter(x=>x[1].length>8).map(x=>[...x,G(x[1])]);
for(const l of L)l.qs.forEach((q,i)=>{const a=n(q.q),g=G(a);if(q.w&&/語群|□|○/.test(q.q))return;for(const[w,s,h]of S){let c=0;for(const x of g)if(h.has(x))c++;const r=c/Math.min(g.size,h.size);if(r>.5)console.log(r.toFixed(2),l.no+"-"+(i+1),a.slice(0,60),"||",w,s.slice(0,60))}});
