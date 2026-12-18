/* VOICEVOX（四国めたん ノーマル id=2）で各カードの読み上げ音声を作る。
   使い方：VOICEVOXエンジンを localhost:50021 で起動して `node tools/gen-audio.js`
   すでにある音声で、文が変わっていないものは作り直さない（audio/manifest.json で管理）。 */
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=path.join(__dirname,'..');
const ud=fs.readdirSync(root+'/units').filter(f=>f.endsWith('.js')).sort().map(f=>fs.readFileSync(root+'/units/'+f,'utf8')).join('\n');
eval((fs.readFileSync(root+'/data.js','utf8')+'\n'+ud).replace(/^const /gm,'var ')+';global.T=TERMS;global.U=UNITS');
const strip=s=>s.replace(/\{([^:{}]+):[^{}]+\}/g,"$1").replace(/\*\*/g,"");
/* ↓ app.html の sayText / sentences と同じ処理 */
function sayText(x){return x.replace(/\[\[(.+?)\]\]/g,(m,a)=>{const [t,k]=a.split("=");const key=k||strip(t);return T[key]&&!k&&strip(t)===key?T[key].r:t})
   .replace(/\(\((.+?)\)\)/g,(m,a)=>a.split("=")[0]).replace(/\{([^:{}]+):([^{}]+)\}/g,"$2").replace(/\*\*/g,"").replace(/→/g,"、").replace(/[＝=]/g,"は、").replace(/[「」『』（）()]/g," ").replace(/g\/cm³/g,"グラム毎立方センチメートル").replace(/〜/g,"から").replace(/B₁/g,"ビーワン").replace(/kcal/g,"キロカロリー").replace(/3R/g,"スリーアール").replace(/PET/g,"ペット").replace(/No\.1/g,"ナンバーワン").replace(/OK/g,"オーケー").replace(/kW\/m²/g,"キロワット毎平方メートル").replace(/πR²/g,"パイアール二乗").replace(/(\d)\/(\d)/g,"$2分の$1").replace(/([\d何])\s?K/g,"$1ケルビン").replace(/(\d)\s?J/g,"$1ジュール").replace(/(^|[^A-Za-z])K(?![A-Za-z])/g,"$1ケー").replace(/(^|[^A-Za-z])t(?![A-Za-z])/g,"$1ティー").replace(/([0-9A-Za-zー])\s?[−-]\s?(?=[0-9A-Za-zァ-ヶ])/g,"$1ひく").replace(/−/g,"マイナス").replace(/[℃°]/g,"度").replace(/朔望月/g,"さくぼうげつ").replace(/銀鏡/g,"ぎんきょう").replace(/太陽日/g,"たいようじつ").replace(/恒星日/g,"こうせいじつ").replace(/起潮力/g,"きちょうりょく").replace(/P波/g,"ピーは").replace(/m\/s/g,"メートル毎秒").replace(/S波/g,"エスは")}
function sentences(s){const out=[];const push=(txt,label)=>{(txt.match(/[^。！？]+[。！？]?/g)||[]).forEach((x,i)=>{if(x.trim())out.push({t:x.trim(),label:i===0?label:""})})};
  s.p.forEach(p=>push(p,""));if(s.point)push(s.point,"ここが大事");if(s.exam)push(s.exam,"テストに出る");return out}
const SPK=2, API='http://localhost:50021';
const mfPath=root+'/audio/manifest.json';fs.mkdirSync(root+'/audio',{recursive:true});
const old=fs.existsSync(mfPath)?JSON.parse(fs.readFileSync(mfPath,'utf8')):{};
const mf={};const jobs=[];
U.forEach(u=>u.flow.forEach((s,si)=>{sentences(s).forEach((x,i)=>{const txt=(x.label?x.label+"。":"")+sayText(x.t);const f=`${u.id}_${si}_${i}.mp3`;mf[f]=txt;if(old[f]!==txt||!fs.existsSync(root+'/audio/'+f))jobs.push([f,txt])})}));
(async()=>{let n=0;const N=jobs.length;console.log('jobs',N);
  const work=async()=>{while(jobs.length){const [f,txt]=jobs.shift();
    const q=await (await fetch(`${API}/audio_query?speaker=${SPK}&text=${encodeURIComponent(txt)}`,{method:'POST'})).json();
    q.speedScale=1.0;q.prePhonemeLength=0.05;q.postPhonemeLength=0.1;
    const w=Buffer.from(await (await fetch(`${API}/synthesis?speaker=${SPK}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(q)})).arrayBuffer());
    const tmp=`/tmp/vv_${process.pid}_${f}.wav`;fs.writeFileSync(tmp,w);
    execFileSync('ffmpeg',['-y','-loglevel','error','-i',tmp,'-ac','1','-ar','24000','-b:a','40k',root+'/audio/'+f]);fs.unlinkSync(tmp);
    if(++n%25===0)console.log(n,'/',N)}};
  await Promise.all([work(),work(),work()]);
  for(const f of fs.readdirSync(root+'/audio'))if(f.endsWith('.mp3')&&!mf[f])fs.unlinkSync(root+'/audio/'+f);
  fs.writeFileSync(mfPath,JSON.stringify(mf,null,0));console.log('done',Object.keys(mf).length);
})();
