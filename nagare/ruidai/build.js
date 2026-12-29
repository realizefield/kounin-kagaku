/* 年度別の類題：ruidai/r3.js〜r7.js（問題）＋ fig.js（図）＋ page.html（画面）から ../ruidai.html を作る。
   nagare/build.js から呼ばれる。問題の書き方は README.md を見る。 */
const fs=require("fs"),F=require("./fig.js"),K="アイウエオカキクケコ";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tx=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/【(.{1,2})】/g,'<b class="bx">$1</b>').replace(/\{([^:{}]+):([^{}]+)\}/g,"<ruby>$1<rt>$2</rt></ruby>").replace(/\n/g,"<br>");
const talk=a=>a?`<div class="talk">${a.map(l=>{const t=l[0]==="め",m=l.slice(2);return `<div class="say ${t?"t":"s"}"><span class="who2">${t?"めたん":"ソラ"}</span><p>${tx(m)}</p></div>`}).join("")}</div>`:"";
const body=o=>(o.p?`<div class="mlead">${tx(o.p)}</div>`:"")+talk(o.t)+(o.f||"");
/* 復習の行き先：数字＝この科目の単元、"s5" ＝「生物基礎」の第5講、0＝対応する単元がない */
const S_URL="https://realizefield.github.io/kounin-seibutu/nagare/index.html",S={2:"原核細胞と細胞のくらべ",5:"光合成のしくみと光合成色素",6:"呼吸と光の強さ",7:"陽性植物と陰性植物",8:"遺伝子とDNA・ゲノム",9:"DNAの構造と塩基の相補性",11:"転写と翻訳",17:"免疫",18:"神経とホルモンによる調節",20:"生態系・食物連鎖・物質循環",21:"生態系のバランスと保全"};
/* 選択肢の並び：問題ごとに決まった順（毎回同じ）で、正解の位置がかたよらないようにする */
function rng(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507)+0x6D2B79F5|0;return((h^h>>>14)>>>0)/4294967296}}
const shuf=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
module.exports=function(style,UNITS,site){
  const EX=["r3","r4","r5","r6","r7"].flatMap(f=>require("./"+f+".js")(F)),bad=[];
  const out=EX.map(x=>{const r=rng(x.id),qs=x.secs.flatMap(s=>s[1].filter(i=>i.c)),pos=shuf([...Array(40)].map((_,i)=>i%4),r);let n=0;
    if(x.secs.length!==8||x.secs.some(s=>s[1].filter(i=>i.c).length!==5))bad.push(x.id+" 大問8つ・5問ずつになっていない");
    return {id:x.id,y:x.y,n:x.n,secs:x.secs.map(([h,it])=>({h,it:it.map(i=>{if(!i.c)return {s:body(i)};
      const id=x.id+" 問"+(n+1),ok=i.u===0||(typeof i.u==="string"?S[i.u.slice(1)]:UNITS.find(u=>u.no===i.u));if(!ok)bad.push(id+" 単元");if(i.c.length!==4||new Set(i.c).size!==4)bad.push(id+" 選択肢");if(!i.e)bad.push(id+" 解説");
      let a=pos[n++],c=[...i.c.slice(1)];c.splice(a,0,i.c[0]);
      if(i.fix){c=i.fix;a=c.indexOf(i.c[0]);if(a<0)bad.push(id+" fix")}
      else if(i.c.every(v=>/^約?[\d.]+/.test(v))){const v=s=>parseFloat(s.replace("約",""));c=i.c.slice().sort((p,q)=>v(p)-v(q));a=c.indexOf(i.c[0])}
      const ks=i.k?(Array.isArray(i.k)?i.k:i.k.split("")):null,ch=c.map(v=>{if(!ks)return tx(v);const p=v.split("／");if(p.length!==ks.length)bad.push(id+" 組み合わせの数 "+v);return p.map((w,j)=>`<span class="cb"><i>${ks[j]}</i>${tx(w)}</span>`).join("")});
      if(typeof i.k==="string"&&K.includes(ks[0]))ks.forEach(k=>{const all=JSON.stringify(it);if(!all.includes("【"+k+"】")&&!all.includes("bx\\\">"+k+"<"))bad.push(id+" 空欄 "+k+" がない")});
      return {q:body(i)+`<p class="q">${tx(i.q)}</p>`+(i.g||""),c:ch,a,e:tx(i.e),u:i.u}})}))}});
  bad.forEach(b=>console.log("類題：",b));
  const used={};out.forEach(x=>x.secs.forEach(s=>s.it.forEach(i=>{if(i.c)used[i.u]=(used[i.u]||0)+1})));
  console.log("類題",out.length+"回",out.reduce((n,x)=>n+x.secs.reduce((m,s)=>m+s.it.filter(i=>i.c).length,0),0)+"問","単元ごと",JSON.stringify(used));
  const html=fs.readFileSync(__dirname+"/page.html","utf8").replace("/*__STYLE__*/",()=>style).replace("/*__DATA__*/",()=>"const EX="+JSON.stringify(out).replace(/</g,"\\u003c")+",UN="+JSON.stringify(Object.fromEntries(UNITS.map(u=>[u.no,u.title])))+",SN="+JSON.stringify(S)+",S_URL="+JSON.stringify(S_URL)+";").replace(/\{\{(\w+)\}\}/g,(m,k)=>site[k]);
  fs.writeFileSync(__dirname+"/../ruidai.html",html);
};
