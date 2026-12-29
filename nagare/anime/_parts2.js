/* 「科学と人間生活」の動く解説の部品（_parts.js は生物基礎と同じもの。こちらに、この科目だけの部品を足す）
   lines の書き方（この科目での追加）：
     s：場面のはじめの進み具合（なければ 0）　c：["字幕の中の言葉", …]　その言葉を言うところで、進み具合が1つ進む
     d：1つ進むのにかける秒数（なければ 0.9）
   c の言葉を何秒目に言うかは、tools/cue.js が VOICEVOX に聞いて zz_k.js に書く。文や c を直したら、
     node tools/gen-audio.js → node tools/cue.js → node build.js */
(()=>{
const {INK,RED,BLUE,GREEN,PURPLE,GRAY,ease,mix,n,seg,bg,g,text,tag,head,line,arrow}=AN;
const SKY="#cfe8fb", SEA="#8cc4ee", SOIL="#c79a6b", GOLD="#d99a00", ORANGE="#e8762c";
const wid=(s,z)=>[...String(s)].reduce((a,c)=>a+(/[ -~]/.test(c)?z*.62:z),0);
const fit=(x,y,s,w,o={})=>{const z=Math.min(o.s||20,(o.s||20)*w/Math.max(1,wid(s,o.s||20)));return text(x,y,s,{...o,s:+z.toFixed(1)})};
const rect=(x,y,w,h,f="#fff",c="none",r=10,sw=3)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0,w))}" height="${n(Math.max(0,h))}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="${sw}"/>`;
const circ=(x,y,r,f="#fff",c="none",sw=3)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}" stroke="${c}" stroke-width="${sw}"/>`;
const path=(d,f="none",c="none",sw=3)=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
const tr=(x,y,k,s,r=0)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${k.toFixed(3)})">${s}</g>`;
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
/* 文字の入った箱 */
const box=(x,y,w,h,s,c=INK,o={})=>{const L=[].concat(s),z=o.s||20,lh=z*1.35;return rect(x,y,w,h,o.f||"#fff",c,o.r==null?14:o.r,o.sw||3)+L.map((t,i)=>fit(x+w/2,y+h/2+z*.36+(i-(L.length-1)/2)*lh,t,w-14,{s:z,c:o.c||c})).join("")};
const note=(s,y=322,c=INK,z=19)=>tag(240,y,s,c,z);
const wave=(x1,x2,y,a,len,ph,c,w=4)=>{let d="";for(let x=x1;x<=x2;x+=3)d+=(d?"L":"M")+n(x)+" "+n(y+a*Math.sin((x-x1)/len*2*Math.PI-ph));return line(d,c,w)};
const flame=(x,y,k,t)=>tr(x,y,k,path(`M0 0C-22 -4 -20 -28 ${n(-6+3*Math.sin(t*9))} -40C${n(-4)} -30 4 -34 ${n(4+3*Math.sin(t*7))} -54C14 -40 26 -10 0 0Z`,"#ff9a3c","#e2562a",2.5)+path("M0 -2C-10 -6 -8 -18 0 -26C8 -18 10 -6 0 -2Z","#ffe06b"));
const sun=(x,y,r,t=0)=>[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4+t*.3;return line(`M${n(x+Math.cos(a)*r*1.25)} ${n(y+Math.sin(a)*r*1.25)}L${n(x+Math.cos(a)*r*1.6)} ${n(y+Math.sin(a)*r*1.6)}`,"#f2a321",r*.16)}).join("")+circ(x,y,r,"#ffcf3f","#ef9d1f",3);
const earth=(x,y,r)=>circ(x,y,r,"#5aa9e6","#2563a8",Math.max(2,r*.07))+tr(x,y,r/40,path("M-26 -14C-18 -30 0 -28 2 -16C4 -6 -8 -6 -12 4C-22 4 -30 -2 -26 -14ZM8 6C18 0 30 6 24 18C16 28 6 24 8 6Z","#6fbf73"));
const cloud=(x,y,k=1,f="#fff",c="#8a94a6")=>tr(x,y,k,path("M-44 14C-62 12 -58 -12 -38 -10C-34 -32 0 -34 6 -16C20 -28 44 -16 38 0C56 2 54 16 40 14Z",f,c,3));
const rain=(x,y,w,h,t,m=8,c="#3b82c4")=>Array.from({length:m},(_,i)=>{const p=(t*1.3+rnd(i))%1,X=x+w*(i+.5)/m;return line(`M${n(X)} ${n(y+p*h)}L${n(X-4)} ${n(y+p*h+11)}`,c,3)}).join("");
const eye=(x,y,k=1,flip=1)=>`<g transform="translate(${n(x)} ${n(y)}) scale(${flip*k} ${k})">`+path("M-22 0Q0 -20 22 0Q0 20 -22 0Z","#fff",INK,3)+circ(-6,0,9,"#6b4a2b")+circ(-8,0,4,INK)+`</g>`;
/* 人（足もとが x,y、身長 h） */
const person=(x,y,h,c=BLUE)=>tr(x,y,h/100,circ(0,-88,12,"#ffdcb8",INK,3)+path("M-12 -74H12L16 -36H10V0H1V-32H-1V0H-10V-36H-16Z",c,INK,3));
const beaker=(x,y,w,h,lv,col,c=INK)=>rect(x+2,y+h*(1-lv),w-4,h*lv-2,col,"none",4)+line(`M${x-5} ${y}H${x}V${y+h}H${x+w}V${y}H${x+w+5}`,c,4);
/* 試験管 */
const tube=(x,y,w,h,lv,col)=>(lv>0?`<path d="M${x} ${n(y+h*(1-lv))}V${n(y+h-w/2)}A${w/2} ${w/2} 0 0 0 ${x+w} ${n(y+h-w/2)}V${n(y+h*(1-lv))}Z" fill="${col}"/>`:"")+line(`M${x-4} ${y}H${x}V${n(y+h-w/2)}A${w/2} ${w/2} 0 0 0 ${x+w} ${n(y+h-w/2)}V${y}H${x+w+4}`,INK,3.5);
const cross=(x,y,r=20,w=8)=>line(`M${x-r} ${y-r}L${x+r} ${y+r}M${x+r} ${y-r}L${x-r} ${y+r}`,RED,w);
const ok=(x,y,r=20,w=8)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="none" stroke="${GREEN}" stroke-width="${w}"/>`;
const lerpC=(a,b,k)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return "#"+A.map((v,i)=>Math.round(mix(v,B[i],AN.clamp(k))).toString(16).padStart(2,"0")).join("")};
Object.assign(AN,{SKY,SEA,SOIL,GOLD,ORANGE,wid,fit,rect,circ,path,tr,rnd,box,note,wave,flame,sun,earth,cloud,rain,eye,person,beaker,tube,cross,ok,lerpC});

/* 小さな絵。まん中が (0,0)、およそ 70×60 */
AN.IC={
  spoon:()=>path("M8 26L-8 -4","none","#8d97a6",7)+tr(-13,-14,1,`<ellipse rx="10" ry="15" fill="#d5dbe4" stroke="#6d7787" stroke-width="3"/>`,-28),
  coin:()=>circ(0,0,25,"#dfe4ea","#6d7787",3)+circ(0,0,19,"none","#9aa4b2",2)+text(0,9,"1",{s:26,c:"#5b6472"}),
  wire:()=>line("M-26 12C-12 -24 6 34 24 -10",GRAY,12)+line("M-26 12C-12 -24 6 34 24 -10","#d9793a",5),
  gold:()=>rect(-28,-20,56,40,"#ffd95a","#c48a00",3)+line("M-20 -12L8 -12M-20 -4L-2 -4","#fff3b8",4),
  rock:()=>path("M-30 18L-24 -10L-4 -24L20 -18L31 6L22 22Z","#a9836a","#6b4a36")+circ(-6,-4,5,"#d9793a")+circ(12,4,6,"#d9793a")+circ(-14,10,4,"#d9793a"),
  can:()=>rect(-17,-26,34,52,"#cfd8e3","#6d7787",6)+rect(-17,-8,34,18,"#e0574a")+line("M-12 -26H12","#6d7787",4),
  tin:()=>rect(-26,-18,52,38,"#c9d2dc","#6d7787",5)+rect(-26,-8,52,18,"#f0a640")+line("M-26 -18H26","#6d7787",4),
  bucket:()=>path("M-24 -16H24L17 24H-17Z","#b9c6d3","#6d7787")+path("M-24 -16C-20 -38 20 -38 24 -16","none","#6d7787"),
  plane:()=>tr(2,2,.85,path("M-32 4L20 -8C30 -10 36 -4 28 0L-30 14ZM-6 0L6 -26L14 -26L10 -4ZM-30 4L-34 -12L-26 -12L-18 2Z","#dbe6f1","#4c6a8a")),
  sink:()=>path("M-30 -4H30L24 22H-24Z","#dbe3ea","#6d7787")+path("M0 -4V-22H16V-14","none","#6d7787",5),
  bag:()=>path("M-22 -14H22L26 26H-26Z","#fff",BLUE)+path("M-12 -14V-26M12 -14V-26M-12 -26Q0 -34 12 -26","none",BLUE),
  pet:()=>path("M-6 -28H6V-20L13 -10V26H-13V-10L-6 -20Z","#d6efff","#3b82c4")+rect(-13,-2,26,14,"#8fd0a8"),
  foam:()=>path("M-28 -10H28L20 18H-20Z","#fff",GRAY)+circ(-10,2,2,GRAY)+circ(4,8,2,GRAY)+circ(12,0,2,GRAY),
  pipe:()=>line("M-28 14H4V-24","#6d7787",18)+line("M-28 14H4V-24","#b9c6d3",12),
  pan:()=>path("M-32 -6H12C12 16 -28 16 -32 -6Z","#8f99a8","#4a5260")+line("M12 -4H34",INK,10),
  dish:()=>`<ellipse cy="4" rx="32" ry="13" fill="#fff" stroke="${GRAY}" stroke-width="3"/><ellipse cy="3" rx="18" ry="6" fill="#eef3f8" stroke="${GRAY}" stroke-width="2"/>`,
  plug:()=>rect(-22,-22,44,44,"#fff",GRAY,8)+line("M-8 -8V8M8 -8V8",INK,5),
  beer:()=>path("M-6 -30H6V-14L13 -4V28H-13V-4L-6 -14Z","#a5682a","#5e3a12")+rect(-13,4,26,14,"#fff3c4"),
  shirt:()=>path("M-12 -24L-32 -12L-24 2L-16 -3V26H16V-3L24 2L32 -12L12 -24Q0 -14 -12 -24Z","#fff",BLUE),
  sweater:()=>path("M-12 -24L-34 -8L-26 14L-18 8V26H18V8L26 14L34 -8L12 -24Q0 -14 -12 -24Z","#f2c7a0","#a3622a")+line("M-12 4L-4 -4L4 4L12 -4","#a3622a",3),
  scarf:()=>path("M-30 -14Q0 -28 30 -14L24 2Q0 -8 -14 0L-8 26H-26Z","#f3c9e0","#b8326a"),
  net:()=>line("M-28 -20L20 24M-28 0L0 24M-14 -24L28 16M-28 20L16 -24M-8 26L28 -8M8 28L30 8","#4c6a8a",3),
  sock:()=>path("M-10 -28H10V4L26 16Q24 28 8 24L-10 14Z","#e9c9a8","#a3622a"),
  cotton:()=>line("M0 30V6","#7a5a36",5)+circ(-11,0,13,"#fff",GRAY)+circ(11,0,13,"#fff",GRAY)+circ(0,-13,14,"#fff",GRAY),
  hemp:()=>line("M0 30V-18",GREEN,5)+[-18,-6,6].map(y=>path(`M0 ${y+10}Q-26 ${y+4} -28 ${y-8}Q-8 ${y-10} 0 ${y+10}Q26 ${y+4} 28 ${y-8}Q8 ${y-10} 0 ${y+10}`,"#9ed3a4",GREEN,2)).join(""),
  sheep:()=>line("M-12 14V28M12 14V28",INK,5)+circ(-12,0,14,"#fff",GRAY)+circ(4,-6,15,"#fff",GRAY)+circ(12,6,13,"#fff",GRAY)+`<ellipse cx="-27" cy="-4" rx="9" ry="11" fill="#5a5148"/>`,
  cocoon:()=>`<ellipse rx="30" ry="18" fill="#fffdf2" stroke="${GOLD}" stroke-width="3"/>`+line("M-22 -8Q0 4 22 -8M-24 4Q0 16 24 4","#e6d9a8",2),
  tree:()=>rect(-5,4,10,24,"#9a6b3f","#6b4a2b",2)+circ(0,-10,20,"#8fce93",GREEN),
  drum:()=>rect(-20,-24,40,50,"#4a4a55",INK,6)+line("M-20 -8H20M-20 10H20","#8b8b99",3)+text(0,7,"石油",{s:15,c:"#fff"}),
  rice:()=>path("M-28 0H28Q24 26 0 26Q-24 26 -28 0Z","#d2604a","#8a2f22")+path("M-26 0Q-18 -24 0 -22Q18 -24 26 0Z","#fff",GRAY),
  meat:()=>path("M-28 4C-28 -22 14 -28 24 -8C34 14 -4 26 -28 4Z","#e58a7c","#a3392c")+circ(4,-4,7,"#fff","#a3392c",2),
  oil:()=>path("M-7 -30H7V-18L14 -6V28H-14V-6L-7 -18Z","#ffe48a","#b98a00"),
  egg:()=>path("M0 -26C16 -26 22 -2 22 6C22 20 12 26 0 26C-12 26 -22 20 -22 6C-22 -2 -16 -26 0 -26Z","#fff7ea","#b58a5a"),
  raw:()=>`<ellipse rx="33" ry="22" fill="#fff" stroke="#b9b4a6" stroke-width="3"/>`+circ(2,-2,11,"#ffb52e","#d98a00"),
  boiled:()=>`<ellipse rx="21" ry="26" fill="#fff" stroke="#b9b4a6" stroke-width="3"/>`+circ(0,4,11,"#ffd34d","#d9a400"),
  butter:()=>path("M-28 -6L-14 -18H30L16 -6Z","#fff0a8",GOLD)+rect(-28,-6,44,26,"#ffe27a",GOLD,2)+path("M16 -6L30 -18V8L16 20Z","#f2cf55",GOLD),
  milk:()=>path("M-15 -14L-8 -28H8L15 -14V28H-15Z","#fff",BLUE)+rect(-15,0,30,14,"#9cc8f2"),
  tofu:()=>path("M-28 -8L-10 -20H30L14 -8Z","#fff",GRAY)+rect(-28,-8,42,30,"#fffdf4",GRAY,2)+path("M14 -8L30 -20V8L14 22Z","#f0ece0",GRAY),
  bone:()=>line("M-20 12L20 -12",GRAY,16)+circ(-24,8,8,"#fffaf0",GRAY)+circ(-17,18,8,"#fffaf0",GRAY)+circ(24,-8,8,"#fffaf0",GRAY)+circ(17,-18,8,"#fffaf0",GRAY)+line("M-18 11L18 -11","#fffaf0",10),
  blood:()=>[[-14,-8],[14,-4],[0,12]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="16" ry="12" fill="#e0574a" stroke="#a02318" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="#b8392c"/>`).join(""),
  tongue:()=>path("M-26 -16Q0 -26 26 -16Q22 0 14 2V14Q0 34 -14 14V2Q-22 0 -26 -16Z","#f2a0a8","#b8326a")+line("M0 0V16","#b8326a",3),
  bath:()=>path("M-32 -2H32L26 24H-26Z","#fff",BLUE)+wave(-26,26,2,3,18,0,"#3b82c4",4),
  stove:()=>rect(-24,-20,48,40,"#6d7787",INK,5)+line("M-14 -8H14M-14 2H14M-14 12H14","#ff7a3c",5),
  phone:()=>rect(-14,-28,28,56,"#3a3a46",INK,6)+rect(-10,-20,20,36,"#9cc8f2","none",2),
  remote:()=>rect(-10,-28,20,56,"#e8e8ee",INK,6)+circ(0,-16,5,RED)+[-2,8,18].map(y=>circ(0,y,3,INK)).join(""),
  xray:()=>rect(-24,-28,48,56,"#22303f",INK,4)+line("M0 -20V22M-14 -12H14M-15 -2H15M-13 8H13","#d6efff",4),
  sunny:t=>sun(0,0,17,t),
  drop:()=>path("M0 -26C14 -6 18 2 18 10A18 18 0 0 1 -18 10C-18 2 -14 -6 0 -26Z","#8cc4ee","#2563a8"),
  soap:()=>rect(-26,-14,52,30,"#fff3c4",GOLD,12)+circ(20,-20,7,"#e8f6ff","#3b82c4",2)+circ(6,-24,5,"#e8f6ff","#3b82c4",2),
  salt:()=>beaker(-18,-22,36,46,.6,"#d6efff"),
  bolt:()=>path("M6 -28L-16 4H-2L-8 28L16 -6H2Z","#ffd34d",GOLD),
  fire:t=>flame(0,26,.95,t),
  factory:()=>rect(-28,-4,56,30,"#cfd8e3","#6d7787",2)+rect(-20,-26,10,24,"#cfd8e3","#6d7787",1)+rect(0,-20,10,18,"#cfd8e3","#6d7787",1),
  none:()=>""
};
const D=ANIME_DRAW;
/* 一覧。items:[[名前, 説明, 色, 絵], …]　s：i→i+1 で i 番目の説明が出る。o.all＝名前もあとから出る　o.foot＝下の一言 */
D.list=(t,s,o)=>{
  const N=o.items.length,top=58,H=(o.foot?236:270)/N,h=Math.min(H-8,84);
  return bg()+head(o.cap,o.c||INK)+o.items.map(([a,d,c,ic],i)=>{
    const k=seg(s,i),now=s>i&&s<=i+1&&N>1,y=top+i*H,m=y+h/2,x0=ic?96:36,big=h>60;
    const nm=o.w||150;
    return g(o.all?Math.max(.0,k):1,rect(20,y,440,h,now?"#fff3c4":"#fff",c||INK,16,now?5:3)+(ic?tr(60,m,Math.min(1,h/70)*.92,(AN.IC[ic]||AN.IC.none)(t)):"")+
      fit(x0,m+(big?9:8),a,nm,{s:big?25:22,c:c||INK,a:"start"})+g(k,fit(x0+nm+10,m+7,d,444-(x0+nm+10),{s:20,a:"start"})))}).join("")+(o.foot?g(seg(s,N-1),note(o.foot,318,o.fc||RED)):"");
};
/* 問題と答え。s 0→1 で答えが出る。その前は、考える時間の円がへる（o.wait＝考えはじめる秒） */
D.qa=(t,s,o)=>{
  const k=seg(s,0),N=o.ch.length,two=N>3,w=two?212:360,h=two?56:46;
  const p=AN.clamp((t-(o.wait||3))/4);
  return bg("#f3f7ff")+head("ここで、問題です",BLUE)+o.q.map((q,i)=>fit(240,82+i*32,q,440,{s:23})).join("")+
    o.ch.map((c,i)=>{const x=two?24+(i%2)*220:60,y=(two?160:136)+(two?Math.floor(i/2)*68:i*54),hit=i===o.a;
      return `<g opacity="${hit?1:(1-.65*k).toFixed(2)}">`+box(x,y,w,h,c,hit&&k>.3?GREEN:INK,{s:22,f:hit&&k>.3?"#e3f6e9":"#fff",sw:hit&&k>.3?5:3})+"</g>"+(hit?g(k,ok(x+6,y+8,19,7)):"")}).join("")+
    (k<.05&&o.wait!=null?circ(446,30,17,"#fff",BLUE,3)+(p<1?`<path d="M446 30L446 15A15 15 0 ${p<.5?1:0} 0 ${n(446+15*Math.sin(2*Math.PI*p))} ${n(30-15*Math.cos(2*Math.PI*p))}Z" fill="${BLUE}" opacity=".5"/>`:""):"")+(o.why?g(k,note(o.why,318,GREEN)):"");
};
})();
/* 問題と答えの2文を作る。w＝答えの文の中で、答えが出る言葉 */
AN.QA=(t1,q,ch,a,t2,w,why)=>[{t:t1,sc:"qa",hold:4600,o:{q,ch,a,wait:9}},{t:t2,sc:"qa",c:[w],hold:1300,o:{q,ch,a,why}}];
/* 角度の弧。(x,y) を中心に、上を0度・右まわりで a1→a2 度 */
AN.arc=(x,y,r,a1,a2,c,w=4)=>{const p=a=>AN.n(x+r*Math.sin(a*Math.PI/180))+" "+AN.n(y-r*Math.cos(a*Math.PI/180));return AN.path(`M${p(a1)}A${r} ${r} 0 ${Math.abs(a2-a1)>180?1:0} ${a2>a1?1:0} ${p(a2)}`,"none",c,w)};
/* 点線・途中まで引く光（k：0〜1）・光の粒 */
AN.dash=(x1,y1,x2,y2,c=AN.GRAY,w=3)=>AN.line(`M${AN.n(x1)} ${AN.n(y1)}L${AN.n(x2)} ${AN.n(y2)}`,c,w,'stroke-dasharray="8 8"');
AN.ray=(x1,y1,x2,y2,k,c="#f59f00",w=6)=>k<=.01?"":k<.98?AN.line(`M${AN.n(x1)} ${AN.n(y1)}L${AN.n(AN.mix(x1,x2,k))} ${AN.n(AN.mix(y1,y2,k))}`,c,w):AN.line(`M${AN.n(x1)} ${AN.n(y1)}L${AN.n(x2)} ${AN.n(y2)}`,c,w)+(()=>{const a=Math.atan2(y2-y1,x2-x1),mx=AN.mix(x1,x2,.58),my=AN.mix(y1,y2,.58),q=b=>AN.n(mx-14*Math.cos(a+b))+" "+AN.n(my-14*Math.sin(a+b));return AN.line(`M${q(.55)}L${AN.n(mx)} ${AN.n(my)}L${q(-.55)}`,c,w)})();
