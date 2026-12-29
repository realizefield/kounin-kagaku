/* 動く解説の、絵が動く時刻を作る。lines の c（字幕の中の言葉）を何秒目に言うかを VOICEVOX の読みから計算し、
   anime/zz_k.js に書く。VOICEVOXエンジンを localhost:50021 で起動して `node tools/cue.js` */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const rd=d=>fs.readdirSync(root+'/'+d).filter(f=>f.endsWith('.js')&&f!=='zz_k.js').sort().map(f=>fs.readFileSync(root+'/'+d+'/'+f,'utf8')).join('\n');
eval((fs.readFileSync(root+'/data.js','utf8')+'\n'+rd('units')+'\n'+rd('anime')).replace(/^const /gm,'var ')+';global.T=TERMS;global.AM=ANIME');
const strip=s=>s.replace(/\{([^:{}]+):[^{}]+\}/g,"$1").replace(/\*\*/g,"");
/* app.html の sayText と同じ処理 */
function sayText(x){let s=x.replace(/\[\[(.+?)\]\]/g,(m,a)=>{const [t,k]=a.split("=");const key=k||strip(t);return T[key]&&!k&&strip(t)===key?T[key].r:t})
   .replace(/\(\((.+?)\)\)/g,(m,a)=>a.split("=")[0]).replace(/\{([^:{}]+):([^{}]+)\}/g,"$2").replace(/\*\*/g,"");
  SAYFIX.forEach(([a,b])=>{s=s.replace(a,b)});return s}
const q=async t=>(await fetch('http://localhost:50021/audio_query?speaker=2&text='+encodeURIComponent(t),{method:'POST'})).json();
const moras=j=>j.accent_phrases.flatMap(p=>[...p.moras.map(m=>[m.text,(m.consonant_length||0)+m.vowel_length]),...(p.pause_mora?[["、",p.pause_mora.vowel_length]]:[])]);
(async()=>{const K={},kana=[];
  await Promise.all(Object.entries(AM).map(async([no,a])=>{K[no]=[];
    for(let i=0;i<a.lines.length;i++){const x=a.lines[i],src=x.say||x.t,s0=x.s||0,M=moras(await q(sayText(src))),len=.05+M.reduce((n,m)=>n+m[1],0)+.1;
      kana.push(no+"-"+i+"\t"+strip(x.t)+"\t"+M.map(m=>m[0]).join(""));
      const k=[[0,s0]];let from=0,end=0;
      for(let j=0;j<(x.c||[]).length;j++){const c=x.c[j];let at=0;
        if(c!==""){const p=src.indexOf(c,from);if(p<0){console.log("言葉がない",no,i,c);continue}from=p+1;
          /* 言葉の前までを読ませて、拍の数を数える（[[ ]] の途中なら、その前で切る） */
          let pre=src.slice(0,p);if((pre.match(/\[\[/g)||[]).length>(pre.match(/\]\]/g)||[]).length)pre=pre.slice(0,pre.lastIndexOf("[["));
          const n=pre.replace(/[、。\s]/g,"")?moras(await q(sayText(pre))).filter(m=>m[0]!=="、").length:0;
          let cnt=0,tt=.05;for(const m of M){if(cnt>=n&&m[0]!=="、")break;tt+=m[1];if(m[0]!=="、")cnt++}at=tt}
        at=Math.max(at,end);const d=[].concat(x.d||.9),dd=d[j]==null?d[d.length-1]:d[j];end=at+dd;
        k.push([+at.toFixed(2),s0+j],[+end.toFixed(2),s0+j+1])}
      K[no][i]=[k,+len.toFixed(1)]}}));
  fs.writeFileSync(root+'/anime/zz_k.js','/* 自動で作るファイル（tools/cue.js）。絵が動く時刻と、文の長さ */\nObject.entries('+JSON.stringify(K)+').forEach(([no,a])=>a.forEach(([k,len],i)=>{const x=ANIME[no].lines[i];x.k=k;if(x.sc==="qa"&&x.o.wait!=null)x.o.wait=len}));\n');
  if(process.argv[2])fs.writeFileSync(process.argv[2],kana.sort((a,b)=>parseFloat(a.replace("-","."))-parseFloat(b.replace("-","."))).join("\n"));
  for(const no in K)console.log(no,K[no].length+"文",Math.round(K[no].reduce((n,x,i)=>n+x[1]+(AM[no].lines[i].hold||350)/1000,0))+"秒");
})();
