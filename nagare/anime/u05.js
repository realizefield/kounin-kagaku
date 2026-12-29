/* 単元5　タンパク質のつくりと変性 */
(()=>{
const {INK,RED,BLUE,GREEN,GOLD,GRAY,PURPLE,mix,n,seg,bg,g,text,tag,head,line,arrow,rect,circ,path,tr,rnd,note,box,tube,flame}=AN,D=ANIME_DRAW;
const COL=["#ffd34d","#8fd0a8","#9cc8f2","#f6b3c9","#d9c2f2","#ffb48a"];
const am=(x,y,i,r=17)=>circ(x,y,r,COL[i%6],INK,2.5);
/* つながる　s 0→1：アミノ酸　1→2：水がとれてつながる　2→3：たくさん */
D.k05_link=(t,s,o)=>{const a=seg(s,0),b=seg(s,1),c=seg(s,2);let x=bg()+head(o.cap,INK);
  x+=g(1-c*3,g(a,am(mix(130,190,b),160,0,38)+am(mix(350,290,b),160,1,38)+text(mix(130,190,b),168,"アミノ酸",{s:16})+text(mix(350,290,b),168,"アミノ酸",{s:16}))+(b<.5?g(a*(1-2*b),tag(202,132,"OH",BLUE,18)+tag(284,132,"H",BLUE,18)):line("M228 160H252",RED,10))+g(b,tr(240,mix(150,96,b),.75,AN.IC.drop())+text(276,mix(150,100,b),"水",{s:20,c:BLUE,a:"start"})+line("M240 172V228",RED,3)+tag(240,244,"ペプチド結合",RED,22)));
  if(c>0){for(let i=0;i<13;i++){const X=42+i*33,Y=170+26*Math.sin(i*.9+t);if(i<12)x+=g(c,line(`M${X} ${n(Y)}L${X+33} ${n(170+26*Math.sin((i+1)*.9+t))}`,RED,6));}for(let i=0;i<13;i++)x+=g(AN.clamp(c*13-i),am(42+i*33,170+26*Math.sin(i*.9+t),i*5+1))}
  return x+(o.foot?g(c,note(o.foot,304,RED,21)):"")};
/* 三大栄養素の元素　s 0→1：C H O　1→2：N */
D.k05_n=(t,s,o)=>{const a=seg(s,0),b=seg(s,1),gl=.5+.3*Math.sin(t*5);return bg()+head(o.cap,INK)+["炭水化物","油脂","タンパク質"].map((m,r)=>{const y=96+r*79;return rect(18,y-34,444,70,r===2?"#fff3c4":"#fff",r===2?RED:GRAY,16)+text(34,y+8,m,{a:"start",s:23,c:r===2?RED:INK})+["C","H","O"].map((e,i)=>g(a,circ(206+i*62,y,24,"#fff",INK)+text(206+i*62,y+9,e,{s:25}))).join("")+(r===2?g(b,circ(410,y,32,"#ffd34d","none")+`<circle cx="410" cy="${y}" r="38" fill="#ffd34d" opacity="${n(gl)}"/>`+circ(410,y,27,"#fff",RED,5)+text(410,y+10,"N",{s:28,c:RED})):"")}).join("")+g(b,note("N ＝ 窒素（ちっそ）",320,RED,18))};
/* 変性　たたまれたくさりがほどけて、からみ合う　s 0→1：熱　1→2：ほどける */
D.k05_den=(t,s,o)=>{const h=seg(s,0),k=seg(s,1);let x=bg(AN.lerpC("#f3f9ff","#fff0e4",h))+head(o.cap,o.c||INK);
  [0,1,2].forEach(m=>{const cx=92+m*148,P=[];for(let i=0;i<14;i++){const a=i*2.2+m,r=6+i*2.6,j=h*(1-k*.6)*3;P.push([mix(cx+r*Math.cos(a),240+(i-6.5)*31+m*12-12,k)+j*Math.sin(t*20+i),mix(160+r*Math.sin(a),160+(m-1)*36+34*Math.sin(i*1.1+m*2.1),k)+j*Math.cos(t*22+i)])}
    x+=line("M"+P.map(p=>n(p[0])+" "+n(p[1])).join("L"),["#e0574a","#3b82c4","#3d9a5f"][m],7)+P.map((p,i)=>circ(p[0],p[1],7,COL[(i+m)%6],INK,1.5)).join("")});
  return x+g(h,flame(56,322,.75,t)+flame(424,322,.75,t+2))+(o.lab?g(o.li?k:1,tag(240,298,o.lab,o.c||INK,21)):"")};
/* 消化　s 0→1：ペプシン　1→2：トリプシン　2→3：ペプチダーゼ */
D.k05_dig=(t,s,o)=>{const it=[["胃液","ペプシン",RED],["すい液","トリプシン",BLUE],["小腸","ペプチダーゼ",GREEN]];let x=bg("#fff8f4")+head(o.cap,INK);
  const row=(y,sz,k)=>{let r="",X=212,c=0;for(let i=0;i<12;i++){if(i&&i%sz===0)X+=0;const px=X+i*17.5+Math.floor(i/sz)*(sz===12?0:sz===1?4.5:sz===2?8:14);if(i%sz<sz-1)r+=line(`M${n(px)} ${y}h17`,INK,4);r+=circ(px,y+2*Math.sin(t*3+Math.floor(i/sz)*2),7.5,COL[i%6],INK,2);c++}return g(k,r)};
  x+=text(34,80,"タンパク質",{a:"start",s:20})+row(74,12,1);
  it.forEach(([p,e,c],i)=>{const y=126+i*66,k=seg(s,i);x+=g(.3+.7*k,rect(16,y-22,176,54,k>0&&s<=i+1?"#fff3c4":"#fff",c,14)+text(104,y,p,{s:17})+text(104,y+23,e,{s:21,c}))+row(y+6,[4,2,1][i],k)});
  return x+g(seg(s,2),note("アミノ酸になって、小腸から吸収",322,GREEN))};
ANIME[5]={title:"ゆで卵は、なぜもどらない？",sub:"タンパク質のつくりと、変性がわかります（約2分）",lines:[
  {t:"生卵をゆでると、かたまります。冷やしても、生卵にはもどりません。どうしてでしょう。",sc:"list",c:["生卵","冷やしても"],hold:400,o:{cap:"ゆで卵のふしぎ",w:130,items:[["生卵","ゆでると、かたまる",GOLD,"raw"],["ゆで卵","冷やしても、もどらない",RED,"boiled"]]}},
  {t:"卵には、[[タンパク質]]がふくまれます。そのもとになるのは、[[アミノ酸]]というつぶです。",sc:"k05_link",c:["アミノ酸"],o:{cap:"タンパク質のもと"}},
  {t:"アミノ酸どうしは、水が1つとれて、つながります。このつながりを、[[ペプチド結合]]といいます。",sc:"k05_link",s:1,c:["水が"],d:1.6,hold:800,o:{cap:"水がとれて、つながる"}},
  {t:"アミノ酸が、たくさんつながると、タンパク質になります。アミノ酸は、およそ20種類あります。",sc:"k05_link",s:2,c:["たくさん"],d:2,hold:800,o:{cap:"たくさん、つながる",foot:"アミノ酸は、約20種類"}},
  {t:"ふくまれる元素を、くらべましょう。炭素、水素、酸素は、どれにもあります。[[窒素]]は、タンパク質だけにあります。",sc:"k05_n",c:["炭素","[[窒素"],hold:1000,o:{cap:"タンパク質だけにあるもの"}},
  {t:"タンパク質のくさりは、きちんと折りたたまれています。この形が、とても大切です。",sc:"k05_den",hold:400,o:{cap:"折りたたまれた、タンパク質",lab:"きちんとした形"}},
  {t:"熱を加えると、形がくずれて、くさりどうしが、からみ合います。だから、卵がかたまるのです。",sc:"k05_den",c:["熱","くずれて"],d:[.8,2.4],hold:800,o:{cap:"熱で、形がくずれる",c:RED,lab:"からみ合って、かたまる",li:1}},
  {t:"これを、[[変性]]といいます。一度変性すると、もとにはもどりません。",sc:"k05_den",s:2,hold:900,o:{cap:"これが、変性",c:RED,lab:"もとには、もどらない"}},
  {t:"変性は、熱のほか、酸やアルカリでも起こります。ヨーグルトは酸で、豆腐はにがりで、かたまります。",sc:"list",c:["熱","ヨーグルト","豆腐"],hold:900,o:{cap:"身近な変性",w:150,items:[["ゆで卵","熱で、かたまる",RED,"boiled"],["ヨーグルト","酸で、かたまる",BLUE,"milk"],["豆腐","にがりで、かたまる",GREEN,"tofu"]]}},
  {t:"消化も見ましょう。胃で[[ペプシン]]、すい液の[[トリプシン]]、小腸の[[ペプチダーゼ]]が、順に切っていきます。",sc:"k05_dig",c:["胃で","すい液","小腸"],hold:1000,o:{cap:"3つの酵素で、切っていく"}},
  {t:"色で調べることもできます。[[ビウレット反応]]は赤紫色、[[キサントプロテイン反応]]は黄色になります。",sc:"k05_col",c:["赤紫","黄色"],d:1.2,hold:900,o:{cap:"タンパク質の、調べ方"}},
  ...AN.QA("炭水化物や油脂にはなくて、タンパク質にふくまれる元素は、{何:なん}でしょう。",["炭水化物や油脂にはなくて、","タンパク質にふくまれる元素は？"],["炭素","酸素","窒素"],2,"答えは、窒素です。元素記号は、Nです。","窒素","タンパク質の目じるしは、窒素 N")
]};
D.k05_col=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);return bg()+head(o.cap,INK)+line("M240 60V326","#d8d3c8",3)+[["ビウレット反応",["水酸化ナトリウム","＋硫酸銅"],"赤紫色","#a9d3f0","#9a3f9a",a,120,PURPLE],["キサントプロテイン",["濃い硝酸","＋加熱"],"黄色","#f4f6f8","#f2c21a",b,360,"#8a6200"]].map(([p,q,r,c0,c1,k,x,c])=>text(x,86,p,{s:22,c})+q.map((v,i)=>text(x,114+i*24,v,{s:18})).join("")+tube(x-26,150,52,116,.74,AN.lerpC(c0,c1,k))+g(k,tag(x,304,r,c,23))).join("")};
})();
