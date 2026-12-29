/* 単元14　光の色・虹・青空と夕焼け・電磁波 */
(()=>{
const {INK,RED,BLUE,GREEN,GOLD,GRAY,PURPLE,mix,n,seg,bg,g,text,tag,head,line,arrow,rect,circ,path,tr,rnd,note,box,ray,wave,sun,cloud}=AN,D=ANIME_DRAW,IC=AN.IC;
const RB=["#e5352b","#f28a1c","#f4c90f","#2fa84f","#2b7fe0","#2a4db8","#7b3fb5"],NM=["赤","橙","黄","緑","青","藍","紫"];
/* 波長　s 0→1：波　1→2：7色 */
D.k14_wave=(t,s,o)=>{const b=seg(s,1);return bg()+head(o.cap,INK)+(b<1?g(1-b,wave(40,440,150,42,130,t*3,"#f59f00",6)+(()=>{const p=60+((((t*3-Math.PI/2)/(2*Math.PI)*130-20)%130)+130)%130;return arrow(p,218,p+130,218,RED,4)+arrow(p+130,218,p,218,RED,4)+line(`M${n(p)} 108V226M${n(p+130)} 108V226`,RED,2)})()+tag(240,252,"波長（山から山まで）",RED,20)):"")+g(b,RB.map((c,i)=>{const y=78+i*33;return text(34,y+7,NM[i],{s:21,c})+wave(60,372,y,9,64-i*5.4,t*3,c,5)}).join("")+text(424,88,"波長が",{s:18,c:RED})+text(424,112,"長い",{s:24,c:RED})+arrow(424,130,424,226,GRAY,5)+text(424,256,"波長が",{s:18,c:PURPLE})+text(424,280,"短い",{s:24,c:PURPLE}))};
/* プリズム　s 0→1：白い光　1→2：分かれる　o.one：単色光 */
D.k14_pri=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);let x=bg("#2a2f45")+head(o.cap,INK);x+=path("M210 80L300 250H120Z","#8fb0d6","#fff",4).replace('fill="#8fb0d6"','fill="#8fb0d6" fill-opacity=".35"');
  x+=ray(14,226,163,172,a,o.one?RB[0]:"#fff",7);
  const ex=i=>[262+i*1.6,170+i*2.6],end=i=>[430,150+i*24];(o.one?[0]:[0,1,2,3,4,5,6]).forEach(i=>{const p=ex(i),q=end(i);x+=g(b,line(`M163 172L${n(mix(163,p[0],b))} ${n(mix(172,p[1],b))}`,o.one?RB[0]:RB[i],o.one?7:4)+(b>.5?line(`M${n(p[0])} ${n(p[1])}L${n(mix(p[0],q[0],b*2-1))} ${n(mix(p[1],q[1],b*2-1))}`,RB[i],o.one?7:9):""))});
  if(b>.95&&!o.one)x+=text(452,157,"赤",{s:19,c:"#ff8a80"})+text(452,302,"紫",{s:19,c:"#d3a6ff"})+tag(170,316,"紫が、いちばん大きく曲がる",PURPLE,18);
  if(o.one)x+=g(b,tag(330,300,"分かれない",RED,21));
  return x+g(a,text(66,258,o.one?"赤い光だけ":"白色光",{s:19,c:"#fff"}))};
/* 空の色。o.eve：夕方　s 0→1 光が進む　1→2 散らばる */
D.k14_sky=(t,s,o)=>{const e=o.eve,a=seg(s,0),b=seg(s,1);let x=rect(0,0,480,340,e?AN.lerpC("#dfeffb","#ffc9a0",b):AN.lerpC("#f3f7fb","#a9d6fb",b),"none",0)+`<ellipse cx="240" cy="560" rx="420" ry="262" fill="#9ccf9a" stroke="#4d8a4c" stroke-width="4"/>`+head(o.cap,e?RED:BLUE);
  const sx=e?34:240,sy=e?230:86,gx=e?400:240,gy=e?304:300;x+=sun(sx,sy,24,t);
  const dots=e?[0,1,2,3,4,5]:[0,1];const L=[["#e5352b",-8],["#2b7fe0",8]];
  const px=k=>mix(sx+(e?34:0),gx-(e?20:0),k),py=k=>mix(sy+(e?6:36),gy-(e?16:40),k);
  L.forEach(([c,d],j)=>{const lim=e&&j===1?.55:1,k=a*lim;const ox=e?0:d,oy=e?d:0;for(let i=0;i<10;i++){const k0=i/10,k1=(i+1)/10;if(k0<k)x+=`<path d="M${n(px(k0)+ox)} ${n(py(k0)+oy)}L${n(px(Math.min(k1,k))+ox)} ${n(py(Math.min(k1,k))+oy)}" stroke="${c}" stroke-width="7" stroke-linecap="round" opacity="${j===1&&e?n(1-k0/.55*b*.9):1}"/>`}});
  if(b>0)(e?[.12,.24,.36,.48]:[.3,.65]).forEach((k,i)=>{const X=px(k)+(e?0:8),Y=py(k)+(e?8:0);x+=circ(X,Y,6,"#fff",GRAY,2);for(let q=0;q<6;q++){const A=q*Math.PI/3+i,l=(18+((t*30+q*9)%26))*(e?.9:1.6);x+=g(b*(1-l/90),line(`M${n(X+Math.cos(A)*12)} ${n(Y+Math.sin(A)*12)}L${n(X+Math.cos(A)*l)} ${n(Y+Math.sin(A)*l)}`,"#2b7fe0",4))}});
  x+=tr(gx,gy+(e?6:6),1,AN.person(0,0,46,"#6f8fb0"));
  return x+g(b,e?tag(330,92,"光が、空気の中を長く通る",INK,18)+tag(330,126,"青は、途中で散らばって消える",BLUE,18)+tag(360,236,"赤が届く",RED,21):box(48,176,136,64,["青い光が","散らばる"],BLUE,{s:20})+tag(380,206,"空が、青く見える",BLUE,20))};
D.k14_niji=(t,s,o)=>{const k=seg(s,0);let x=bg("#dcecf8")+head(o.cap,INK);RB.forEach((c,i)=>{const r=190-i*15,L=Math.PI*r;x+=`<path d="M${240-r} 300A${r} ${r} 0 0 1 ${240+r} 300" fill="none" stroke="${c}" stroke-width="15" stroke-dasharray="${n(L*k)} ${n(L)}"/>`});return x+rect(0,298,480,42,"#9ccf9a","none",0)+cloud(60,280,1)+cloud(420,280,1)+g(seg(s,1),tag(376,96,"外側が 赤",RED,20)+tag(240,250,"内側が 紫",PURPLE,20))};
D.k14_em=(t,s,o)=>{const it=[["電波","ラジオ・携帯電話","phone",INK],["赤外線","リモコン・ストーブ","remote",RED],["可視光線","目に見える光","sunny",GOLD],["紫外線","日焼け・殺菌","soap",PURPLE],["X線","レントゲン","xray",BLUE]];return bg()+head(o.cap,INK)+it.map(([a,b,ic,c],i)=>{const y=52+i*50,k=seg(s,i),now=s>i&&s<=i+1;return g(.25+.75*k,rect(60,y,404,45,now?"#fff3c4":"#fff",c,12,now?5:3)+tr(88,y+22,.62,ic==="soap"?sun(0,0,20,t):IC[ic](t))+text(118,y+30,a,{s:22,c,a:"start"})+text(226,y+30,b,{s:19,a:"start"}))}).join("")+text(30,72,"長い",{s:18,c:RED})+arrow(30,82,30,266,GRAY,5)+text(30,292,"短い",{s:18,c:PURPLE})+text(240,328,"波長の長い順に、ならべたもの",{s:18})};
ANIME[14]={title:"空が青く、夕日が赤いわけ",sub:"光の色と、電磁波のなかまがわかります（約2分）",lines:[
  {t:"光は、波のなかまです。波の、山から山までの長さを、[[波長]]といいます。",sc:"k14_wave",hold:500,o:{cap:"光は、波のなかま"}},
  {t:"光の色は、波長で決まります。赤は波長が長く、紫は波長が短い光です。",sc:"k14_wave",c:["","色"],d:[.1,1],hold:1000,o:{cap:"色は、波長で決まる"}},
  {t:"いろいろな色がまざった光を、[[白色光]]といいます。プリズムに通すと、色ごとに分かれます。これが、[[光の分散]]です。",sc:"k14_pri",c:["白色光","色ごと"],d:1.3,hold:800,o:{cap:"光を、プリズムに通すと？"}},
  {t:"波長の短い紫が、いちばん大きく曲がります。赤は、いちばん曲がりません。",sc:"k14_pri",s:2,hold:900,o:{cap:"大きく曲がるのは、紫"}},
  {t:"赤いレーザー光のように、1色だけの光は、プリズムに通しても、分かれません。",sc:"k14_pri",c:["赤い","プリズム"],d:1.3,hold:700,o:{cap:"1色だけの光（単色光）は？",one:1}},
  {t:"[[虹]]は、空気中の水のつぶが、プリズムのはたらきをしたものです。外側が赤、内側が紫です。",sc:"k14_niji",c:["空気","外側"],d:[2.4,.9],hold:900,o:{cap:"虹（にじ）"}},
  {t:"空が青いのは、なぜでしょう。青い光は、空気のつぶに当たると、あちこちに散らばりやすいからです。これが、[[光の散乱]]です。",sc:"k14_sky",c:["青い光","散らばり"],d:1.3,hold:900,o:{cap:"昼の空が、青いわけ"}},
  {t:"夕方は、光が空気の中を、長く{通:とお}ってきます。青い光は、途中で散らばって、なくなってしまいます。",sc:"k14_sky",c:["光が","途中"],d:[2.2,1.2],hold:300,o:{cap:"夕日が、赤いわけ",eve:1}},
  {t:"だから、残った赤い光が届いて、夕日は赤く見えるのです。",sc:"k14_sky",s:2,hold:900,o:{cap:"夕日が、赤いわけ",eve:1}},
  {t:"目に見えない光も、あります。波長の長い順に、[[電波]]、[[赤外線]]、[[可視光線]]、[[紫外線]]、[[X線]]。まとめて[[電磁波]]といいます。",sc:"k14_em",c:["[[電波","[[赤外線","[[可視光線","[[紫外線","[[X線"],d:.7,hold:1400,o:{cap:"電磁波の、なかま"}},
  ...AN.QA("夕日が赤く見えるのは、なぜでしょう。",["夕日が赤く見えるのは？"],["青い光が 途中で散らばるから","赤い光が 散らばりやすいから"],0,"答えは、青い光が、途中で散らばってなくなるからです。それで、赤い光だけが届きます。","青い光","散らばりやすいのは、波長の短い 青")
]};
})();
