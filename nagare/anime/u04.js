/* 単元4　デンプンがグルコースになるまで */
(()=>{
const {INK,RED,BLUE,GREEN,GOLD,GRAY,PURPLE,mix,n,seg,bg,g,text,tag,head,line,arrow,rect,circ,path,tr,rnd,note,box,tube,flame,cross}=AN,D=ANIME_DRAW;
const glu=(x,y,r=17)=>{let p="";for(let i=0;i<6;i++){const a=Math.PI/3*i;p+=(i?"L":"M")+n(x+r*Math.cos(a))+" "+n(y+r*Math.sin(a))}return path(p+"Z","#ffd98a","#b06a00",3)};
const sci=(x,y,op,c)=>tr(x,y,1,line(`M0 0L${n(-16*op-3)} -34M0 0L${n(16*op+3)} -34`,GRAY,6)+circ(-10,12,9,"none",c,5)+circ(10,12,9,"none",c,5));
/* つながった数　s 0→1→2→3 */
D.k04_kind=(t,s,o)=>bg()+head(o.cap,INK)+[["単糖類",1,"グルコース",GREEN],["二糖類",2,"マルトース など",BLUE],["多糖類",7,"デンプン など",RED]].map(([a,c,e,col],i)=>{const y=100+i*88;return g(.25+.75*seg(s,i),rect(20,y-38,440,78,"#fff",col,16)+text(36,y+8,a,{a:"start",s:25,c:col})+Array.from({length:c},(_,j)=>(j?line(`M${146+j*31-20} ${n(y-12+(c>2?3*Math.sin(t*2+j-.5):0))}h9`,INK,5):"")+glu(146+j*31,y-12+(c>2?3*Math.sin(t*2+j):0),13)).join("")+text(134,y+31,e,{a:"start",s:18}))}).join("");
/* 消化　12個のくさり　s 0→1：はさみ1（2つずつ）　1→2：1つずつ　2→3：かべを通る */
D.k04_cut=(t,s,o)=>{
  const a=seg(s,0),b=seg(s,1),c=seg(s,2),N=12;let x=bg("#fff8f4")+head(o.cap,o.c||INK);
  x+=rect(0,236,480,20,"#f6b3a6","#b8503c",0)+[0,1,2,3,4,5,6,7,8].map(i=>rect(i*58-6,230,30,32,"#f9cfc6","#b8503c",12,2)).join("")+text(12,333,"小腸のかべ",{a:"start",s:17,c:"#8a2f22"});
  const G=[];for(let i=0;i<N;i++){const pr=Math.floor(i/2),X=mix(mix(75+i*30,61+pr*72+(i%2?16:-16),a),43+i*36,b),th=c>0?AN.ease(c*1.6-i*.05):0;G.push([X,mix(140+4*Math.sin(t*2+pr),300,th)])}
  G.forEach((p,i)=>{if(i<N-1&&(i%2?a:b)<.5)x+=line(`M${n(p[0]+13)} ${n(p[1])}L${n(G[i+1][0]-13)} ${n(G[i+1][1])}`,INK,5)});G.forEach(p=>x+=glu(p[0],p[1],14));
  if(o.sc){const k=o.sc===1?a:b;if(k>0&&k<1||s<=o.sc)for(let j=0;j<(o.sc===1?5:6);j++){const X=o.sc===1?97+j*72:61+j*72;x+=sci(X,mix(206,176,Math.sin(Math.PI*Math.min(1,k))),k<1?.5+.5*Math.sin(t*10):.6,o.sc===1?RED:BLUE)}}
  if(o.lab)x+=tag(240,84,o.lab,o.lc||INK,21);
  return x;
};
/* ヨウ素液とベネジクト液　s 0→1：左　1→2：右 */
D.k04_test=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);
  return bg()+head(o.cap,INK)+line("M240 60V326","#d8d3c8",3)+[["デンプン","ヨウ素液","青紫色","#fdf6dc","#4b3fa8",a,120,PURPLE],["糖","ベネジクト液","赤褐色","#a9d3f0","#b5451f",b,360,RED]].map(([p,q,r,c0,c1,k,x,c],i)=>text(x,86,p,{s:24})+text(x,112,"＋ "+q,{s:19})+tube(x-26,128,52,110,.72,AN.lerpC(c0,c1,k))+(i?flame(x,284,.6,t)+text(x+62,274,"加熱",{s:18,c:RED}):"")+g(k,tag(x,308,r,c,22))).join("")};
/* だ液の実験　s 0→1：温度　1→2：ヨウ素液 */
D.k04_exp=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);
  return bg("#f6fbff")+head(o.cap,INK)+[["40℃",0,120],["100℃",1,360]].map(([p,hot,x])=>text(x,86,p,{s:28,c:hot?RED:BLUE})+tube(x-34,100,68,140,.8,hot?AN.lerpC("#f7f3e6","#4b3fa8",b):AN.lerpC("#f7f3e6","#f4e2a0",b))+(hot?flame(x,286,.6,t):"")+
    g(a*(1-b*.8),(hot?tr(x,190,.9,line("M-12 -20L0 0L14 -16M0 0L-4 20","#a02318",7)):tr(x,196,.8,sci(0,0,.5+.5*Math.sin(t*9),RED))))+g(a,text(x,hot?306:270,hot?"酵素がこわれた":"酵素がはたらく",{s:19,c:hot?RED:GREEN}))+g(b,text(x,hot?330:300,hot?"青紫色のまま残る":"デンプンはない",{s:19}))).join("")+line("M240 60V326","#d8d3c8",3)};
ANIME[4]={title:"ごはんが、あまくなるまで",sub:"デンプンの消化と、酵素のはたらきがわかります（約2分）",lines:[
  {t:"ごはんを長くかんでいると、だんだん、あまくなります。どうしてでしょう。",sc:"list",c:["ごはん","あまく"],hold:400,o:{cap:"なぜ、あまくなる？",w:140,items:[["ごはん","デンプンが多い",GOLD,"rice"],["かむと…","あまい！",RED,"tongue"]]}},
  {t:"糖は、つながった数で分けます。1つなら[[単糖類]]、2つなら[[二糖類]]、たくさんなら[[多糖類]]です。",sc:"k04_kind",c:["1つ","2つ","たくさん"],hold:900,o:{cap:"いくつ、つながっている？"}},
  {t:"ごはんの[[デンプン]]は、グルコースが、たくさんつながった多糖類です。大きすぎて、小腸のかべを通れません。",sc:"k04_cut",hold:600,o:{cap:"デンプンは、大きすぎる",lab:"デンプン",lc:RED}},
  {t:"そこで、はさみの役をするのが、[[消化酵素]]です。だ液の[[アミラーゼ]]が、デンプンを切っていきます。",sc:"k04_cut",c:["切って"],d:1.6,hold:600,o:{cap:"だ液の、アミラーゼが切る",sc:1,c:RED}},
  {t:"グルコースが2つつながった、[[マルトース]]になりました。だから、あまく感じるのです。",sc:"k04_cut",s:1,hold:800,o:{cap:"2つずつ ＝ マルトース",lab:"マルトース",lc:BLUE}},
  {t:"次に、小腸の[[マルターゼ]]が、マルトースを切って、[[グルコース]]にします。",sc:"k04_cut",s:1,c:["切って"],d:1.4,hold:800,o:{cap:"小腸の、マルターゼが切る",sc:2,c:BLUE}},
  {t:"ここまで小さくなると、小腸のかべを通って、体の中に入れます。",sc:"k04_cut",s:2,c:["かべ"],d:2.4,hold:900,o:{cap:"グルコースになると、通れる",lab:"グルコース",lc:GREEN}},
  {t:"調べ方です。デンプンは、ヨウ素液で青紫色になります。糖は、ベネジクト液を入れて熱すると、赤褐色になります。",sc:"k04_test",c:["青紫","赤褐色"],d:1.2,hold:900,o:{cap:"デンプンと糖の、調べ方"}},
  {t:"だ液とデンプンを、40度で温めると、酵素がよくはたらきます。でも、100度にすると、酵素がこわれてしまいます。",sc:"k04_exp",c:["酵素"],hold:500,o:{cap:"温度を変えると？"}},
  {t:"だから、ヨウ素液を入れると、100度のほうだけ、青紫色になります。デンプンが、残っているからです。",sc:"k04_exp",s:1,c:["青紫"],hold:900,o:{cap:"ヨウ素液を入れると？"}},
  {t:"酵素がこわれて、はたらかなくなることを、[[失活]]といいます。冷やしても、もとにはもどりません。",sc:"k04_exp",s:2,hold:900,o:{cap:"失活（しっかつ）"}},
  ...AN.QA("デンプンを、マルトースに分解する酵素は、どれでしょう。",["デンプンを、マルトースに","分解する酵素は？"],["アミラーゼ","ペプシン","リパーゼ"],0,"答えは、アミラーゼです。だ液にも、すい液にも、ふくまれています。","アミラーゼ","ペプシン＝タンパク質　リパーゼ＝油脂")
]};
})();
