/* 単元11　セッケンが油よごれを落とすしくみ */
(()=>{
const {INK,RED,BLUE,GREEN,GOLD,GRAY,PURPLE,mix,n,seg,bg,g,text,tag,head,line,arrow,rect,circ,path,tr,rnd,note,box,wave}=AN,D=ANIME_DRAW,IC=AN.IC;
/* 分子。(x,y)＝頭、a＝しっぽの向き（度） */
const mol=(x,y,a,k=1)=>tr(x,y,k,line("M10 0L20 -5L30 5L40 -5L50 0","#e8a020",6)+circ(0,0,12,"#5aa9e6","#1f4f86",2.5),a);
D.k11_mix=(t,s,o)=>{const k=seg(s,0);return bg()+head(o.cap,INK)+AN.beaker(150,80,180,200,.86,"#a9d8f2")+rect(152,mix(80+28,80+28,k),176,46,"#ffe48a","none",4)+text(240,140,"油",{s:24,c:"#8a6200"})+text(240,220,"水",{s:28,c:BLUE})+g(k,arrow(400,154,338,154,RED,5)+tag(410,130,"境目",RED,20)+note("水と油は、まざらない",316,RED))};
D.k11_mol=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);return bg()+head(o.cap,INK)+mol(130,170,0,4)+g(a,tag(130,96,"親水基",BLUE,24)+text(130,250,"水になじむ 頭",{s:20,c:BLUE})+tr(130,290,.8,IC.drop()))+g(b,tag(276,120,"親油基",GOLD,24)+text(292,250,"油になじむ しっぽ",{s:20,c:"#8a6200"})+circ(292,288,18,"#ffe48a","#c48a00")+text(292,295,"油",{s:17,c:"#8a6200"}))};
/* 洗う　s 0→1：分子が来る　1→2：もぐりこむ　2→3：持ち上がる　3→4：水の中へ */
D.k11_wash=(t,s,o)=>{const a=seg(s,0),b=seg(s,1),c=seg(s,2),d=seg(s,3);
  let x=bg("#d9effc")+head(o.cap,INK)+rect(0,272,480,68,"#f0d9c4","#a3622a",0)+line("M0 284H480M0 298H480","#dcbc9c",3)+text(60,322,"布",{s:22,c:"#8a4b1c"});
  const cx=mix(240,250+5*Math.sin(t),d),cy=mix(272,166+5*Math.cos(t*1.2),c),R=52,full=c;
  /* 油：はじめは布についた半円、はなれると円 */
  x+=c<.05?`<path d="M${cx-62} 272A62 50 0 0 1 ${cx+62} 272Z" fill="#ffe48a" stroke="#c48a00" stroke-width="3"/>`:circ(cx,cy,mix(58,R,c),"#ffe48a","#c48a00");
  if(c<.05)x+=text(cx,264,"油よごれ",{s:18,c:"#8a6200"});
  const N=14;for(let i=0;i<N;i++){const up=i<9,A=up?Math.PI+i*Math.PI/8:(i-8)*Math.PI/6,ra=mix(62,R,c),rb=mix(50,R,c),out=mix(34,14,b);
    const X=cx+Math.cos(A)*(ra+out+4),Y=cy+Math.sin(A)*(rb+out+4)+0,fx=70+rnd(i)*340,fy=70+rnd(i+9)*70;
    const vis=up?a:c;const px=up?mix(fx+6*Math.sin(t+i),X,b):X,py=up?mix(fy+6*Math.cos(t*1.2+i),Y,b):Y,ang=up?mix(rnd(i)*360,A*180/Math.PI+180,b):A*180/Math.PI+180;
    x+=g(vis,mol(px,py,ang,.78))}
  if(d>0){x+=g(d,arrow(326,170,372,150,BLUE,6)+tag(400,120,"ミセル",RED,24))}
  return x};
/* ミセルのくわしい図 */
D.k11_mic=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);let x=bg("#d9effc")+head(o.cap,INK)+circ(200,186,62,"#ffe48a","#c48a00")+text(200,194,"油",{s:26,c:"#8a6200"});for(let i=0;i<16;i++){const A=i*Math.PI/8+t*.12;x+=mol(200+88*Math.cos(A),186+88*Math.sin(A),A*180/Math.PI+180,.9)}
  return x+g(a,line("M284 150L330 110",BLUE,3)+tag(396,100,"外側は 親水基",BLUE,18))+g(b,line("M262 210L330 262",GOLD,3)+tag(392,272,"内側は 親油基","#8a6200",18))};
/* 硬水　s 0→1：セッケン　1→2：合成洗剤 */
D.k11_hard=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);return bg()+head(o.cap,INK)+line("M240 60V326","#d8d3c8",3)+[["セッケン",a,120,1],["合成洗剤",b,360,0]].map(([m,k,x,bad])=>text(x,88,m,{s:24,c:bad?RED:GREEN})+text(x,114,bad?"油脂から作る":"石油などから作る",{s:18})+AN.beaker(x-60,130,120,130,.8,"#bfe3f7")+[0,1,2,3].map(i=>g(1-k,text(x-36+(i%2)*62,184+Math.floor(i/2)*40+3*Math.sin(t*2+i),"Ca",{s:16,c:GRAY}))).join("")+(bad?[0,1,2,3,4,5,6].map(i=>g(k,circ(x-44+i*15,mix(180,246-rnd(i)*14,k),6,"#fff",GRAY,2))).join(""):[0,1,2,3,4].map(i=>g(k,circ(x-36+i*18,156-6*Math.abs(Math.sin(t*2+i)),9,"#fff",BLUE,2))).join(""))+g(k,text(x,296,bad?"かすができる":"よくあわ立つ",{s:21,c:bad?RED:GREEN})+text(x,322,bad?"よごれが落ちにくい":"よごれが落ちる",{s:18}))).join("")};
ANIME[11]={title:"セッケンで油が落ちるわけ",sub:"親水基と親油基のはたらきがわかります（約2分）",lines:[
  {t:"水と油は、まざりません。だから、油よごれは、水だけでは落ちません。",sc:"k11_mix",c:["まざり"],hold:500,o:{cap:"油よごれは、なぜ落ちない？"}},
  {t:"そこで、[[セッケン]]の出番です。油脂に、水酸化ナトリウムを加えて作ります。この反応を、[[けん化]]といいます。",sc:"k11_mk",c:["油脂","水酸化","この反応"],hold:700,o:{cap:"セッケンの、作り方"}},
  {t:"セッケンの分子は、マッチ棒のような形です。頭は、水になじむ[[親水基]]。しっぽは、油になじむ[[親油基]]です。",sc:"k11_mol",c:["頭は","しっぽ"],hold:1000,o:{cap:"セッケンの分子の形"}},
  {t:"このように、水とも油とも仲よくできるものを、[[界面活性剤]]といいます。",sc:"k11_mol",s:2,hold:700,o:{cap:"水とも、油とも、仲よし"}},
  {t:"では、油よごれのついた布を、セッケン水に入れましょう。",sc:"k11_wash",c:["セッケン水"],o:{cap:"① セッケン水に入れる"}},
  {t:"しっぽの{親油基:しんゆき}が、油の中にもぐりこみます。",sc:"k11_wash",s:1,c:["油の"],d:1.8,hold:600,o:{cap:"② しっぽが、もぐりこむ"}},
  {t:"みんなで油をとりかこんで、布から引きはがします。",sc:"k11_wash",s:2,c:["とり"],d:2,hold:500,o:{cap:"③ 油を、とりかこむ"}},
  {t:"油は、小さなつぶになって、水の中へはなれていきます。このつぶが、[[ミセル]]です。",sc:"k11_wash",s:3,c:["水の中"],hold:800,o:{cap:"④ 水の中へ、はなれる"}},
  {t:"ミセルは、外側が{親水基:しんすいき}、内側が{親油基:しんゆき}。向きが、よく出題されます。",sc:"k11_mic",c:["外側","内側"],hold:1100,o:{cap:"ミセルの、向きに注意！"}},
  {t:"油を、細かいつぶにして、水の中に散らばらせるはたらきを、[[乳化作用]]といいます。",sc:"k11_nyu",c:["細かい"],d:2,hold:800,o:{cap:"乳化作用"}},
  {t:"セッケンは、カルシウムなどが多い[[硬水]]では、かすができて、落ちにくくなります。[[合成洗剤]]なら、硬水でも使えます。",sc:"k11_hard",c:["かす","硬水でも"],d:1.3,hold:900,o:{cap:"硬水（Caが多い水）で洗うと？"}},
  ...AN.QA("油よごれの中に、もぐりこむのは、どちらでしょう。",["油よごれの中に、","もぐりこむのは？"],["親水基（頭）","親油基（しっぽ）"],1,"答えは、{親油基:しんゆき}です。漢字のとおり、油に親しむ部分です。","親油基","「油に親しむ」と書いて、親油基")
]};
D.k11_mk=(t,s,o)=>bg()+head(o.cap,INK)+g(seg(s,0),tr(66,150,1.5,IC.oil())+text(66,222,"油脂",{s:22}))+g(seg(s,1),text(122,160,"＋",{s:28})+box(144,112,132,76,["水酸化","ナトリウム"],PURPLE,{s:20})+text(210,222,"強いアルカリ",{s:18}))+g(seg(s,2),arrow(288,150,324,150,RED,6)+tr(388,122,1.2,IC.soap())+text(388,176,"セッケン",{s:22,c:RED})+text(388,206,"＋",{s:20})+text(388,234,"グリセリン",{s:20})+note("この反応 ＝ けん化",304,RED,22));
D.k11_nyu=(t,s,o)=>{const k=seg(s,0);let x=bg()+head(o.cap,RED)+AN.beaker(110,70,260,220,.9,"#a9d8f2");for(let i=0;i<16;i++){const fx=132+(i%6)*43+8*Math.sin(t+i),fy=112+Math.floor(i/6)*62+(i%2)*22+6*Math.cos(t*1.2+i);const X=mix(240+(rnd(i)-.5)*180,fx,k),Y=mix(108+rnd(i+5)*14,fy,k);x+=circ(X,Y,mix(26,10,k),"#ffe48a",k>.5?"#2563a8":"none",3)}return x+note("油のつぶが、水の中に散らばる",318,INK)};
})();
