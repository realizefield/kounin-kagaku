/* 動く解説（🎬）の部品。各単元の絵は anime/uNN.js に書く。
   ANIME[単元番号]={title, sub, lines:[…]}　lines の1つが1文で、声と絵がいっしょに自動で進む。
     t：字幕（[[語句]] は最後の表に出る）　say：読みを変えたいときだけ書く
     more：高校生物プログラムの動く図を、説明カードから開く（u17.js を参照）
     sum：最後の表（[語句, 意味]）。なければ字幕の [[語句]] から作る
     sc：場面の名前（ANIME_DRAW）　k：[[秒, 進み具合], …]（声が始まってからの秒数）　o：場面の設定　hold：次の文までの間（ミリ秒）
   文を変えたら tools/gen-audio.js で音声を作り直し、k の秒数も合わせる。 */
const ANIME={}, ANIME_DRAW={};
const AN=(()=>{
  const INK="#24232b", RED="#c92b3b", BLUE="#2563a8", GREEN="#23794a", PURPLE="#6f4fb3", PINK="#b8326a", GRAY="#6b6875";
  const COL={A:"#d2402a",T:"#3463c9",U:"#8e44ad",G:"#23813a",C:"#b06a00"}; /* 塩基の色 */
  const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>{x=clamp(x);return x*x*(3-2*x)}, mix=(a,b,k)=>a+(b-a)*k, n=x=>x.toFixed(1);
  const seg=(s,i)=>ease(s-i); /* 進み具合 s が i→i+1 のあいだに 0→1 */
  const prog=(k,t)=>{if(!k||!k.length)return 0;if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][1],k[i][1],(t-k[i-1][0])/(k[i][0]-k[i-1][0]));return k[k.length-1][1]};
  const bg=c=>`<rect width="480" height="340" fill="${c||"#fffaf2"}"/>`;
  const g=(o,x)=>o<=0?"":`<g opacity="${o.toFixed(2)}">${x}</g>`;
  const text=(x,y,s,o={})=>`<text x="${n(x)}" y="${n(y)}" text-anchor="${o.a||"middle"}" font-size="${o.s||20}" font-weight="900" fill="${o.c||INK}">${s}</text>`;
  const tw=(s,z)=>[...s].reduce((a,c)=>a+(/[ -~]/.test(c)?z*.66:z),0);
  const tag=(x,y,s,c=INK,z=19)=>{const w=tw(s,z)+22;return `<rect x="${n(x-w/2)}" y="${n(y-z*.95)}" width="${n(w)}" height="${n(z*1.6)}" rx="${n(z*.8)}" fill="#fff" stroke="${c}" stroke-width="2.5"/>`+text(x,y+z*.22,s,{s:z,c})};
  const head=(s,c=INK)=>tag(240,26,s,c,20);
  const line=(d,c,w=5,x="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const arrow=(x1,y1,x2,y2,c,w=5)=>{const a=Math.atan2(y2-y1,x2-x1),q=b=>n(x2-13*Math.cos(a+b))+" "+n(y2-13*Math.sin(a+b));return line(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}M${q(.6)}L${n(x2)} ${n(y2)}L${q(-.6)}`,c,w)};
  /* 塩基1つ。hi：0〜1で光る */
  const base=(x,y,b,hi=0,z=34)=>(hi>0?`<rect x="${n(x-z/2-5)}" y="${n(y-z/2-5)}" width="${z+10}" height="${z+10}" rx="12" fill="#ffd34d" opacity="${n(hi)}"/>`:"")+
    `<rect x="${n(x-z/2+1)}" y="${n(y-z/2)}" width="${z-2}" height="${z}" rx="8" fill="#fff" stroke="${COL[b]}" stroke-width="3"/>`+text(x,y+z*.24,b,{s:z*.68,c:COL[b]});
  const helix=(x,y,len,amp,turns,t)=>{const P=[],Q=[];let r="";for(let i=0;i<=40;i++){const p=i/40*turns*2*Math.PI+t*1.2,X=x+len*i/40;P.push([X,y+amp*Math.sin(p)]);Q.push([X,y-amp*Math.sin(p)]);if(i%3===1)r+=line(`M${n(X)} ${n(P[i][1])}V${n(Q[i][1])}`,"#c9b7e2",amp>20?5:3)}
    const d=A=>"M"+A.map(v=>n(v[0])+" "+n(v[1])).join("L");return r+line(d(P),RED,amp>20?8:5)+line(d(Q),"#e39aa3",amp>20?8:5)};
  const ribo=(x,y,k,glow=0)=>`<g transform="translate(${n(x)} ${n(y)}) scale(${k})">${glow>0?`<ellipse rx="74" ry="66" fill="#ffd34d" opacity="${n(glow)}"/>`:""}<ellipse cy="-18" rx="58" ry="36" fill="#f6b3c9" stroke="${PINK}" stroke-width="3"/><ellipse cy="28" rx="50" ry="19" fill="#fbd3e0" stroke="${PINK}" stroke-width="3"/></g>`;
  const AMI=[["メチオニン","#ffd34d"],["フェニルアラニン","#8fd0a8"],["グリシン","#9cc8f2"]];
  const amino=(x,y,i,r=20)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${AMI[i][1]}" stroke="${INK}" stroke-width="2.5"/>`;
  /* tRNA。(x,y)＝下の3文字のまん中。am：アミノ酸の番号（なければ null） */
  const trna=(x,y,abc,am,hi=0)=>line(`M${n(x)} ${n(y-24)}V${n(y-50)}M${n(x-32)} ${n(y-50)}H${n(x+32)}M${n(x)} ${n(y-50)}V${n(y-78)}`,"#7fb0e0",13)+`<rect x="${n(x-56)}" y="${n(y-21)}" width="112" height="42" rx="12" fill="#dcebfb" stroke="${BLUE}" stroke-width="3"/>`+
    [...abc].map((b,j)=>base(x+(j-1)*35,y,b,hi,30)).join("")+(am==null?"":amino(x,y-98,am));
  return {INK,RED,BLUE,GREEN,PURPLE,PINK,GRAY,COL,clamp,ease,mix,n,seg,prog,bg,g,text,tag,head,line,arrow,base,helix,ribo,AMI,amino,trna};
})();
