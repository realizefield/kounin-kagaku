/* 単元16　地球と月の動き（北極の上から見ると、自転も公転も反時計まわり） */
(()=>{
const {INK,RED,BLUE,GREEN,GOLD,GRAY,PURPLE,mix,n,seg,bg,g,text,tag,head,line,arrow,rect,circ,path,tr,rnd,note,box,sun,earth,dash,arc}=AN,D=ANIME_DRAW;
const night=(c="#1d2340")=>rect(0,0,480,340,c,"none",0)+Array.from({length:26},(_,i)=>circ(rnd(i)*480,50+rnd(i+50)*280,1+rnd(i+9),"#fff")).join("");
/* 月の見え方。a：新月からの角度（0〜360度）。右側から満ちる */
const phase=(x,y,r,a)=>{a=((a%360)+360)%360;const k=Math.cos(a*Math.PI/180),w=a<=180;/* 光る側の半円＋境目のだ円 */
  return circ(x,y,r,"#3b415f","#7a80a0",2)+`<path d="M${n(x)} ${n(y-r)}A${r} ${r} 0 0 ${w?1:0} ${n(x)} ${n(y+r)}A${n(Math.abs(k)*r)} ${r} 0 0 ${(w?k>0:k<=0)?0:1} ${n(x)} ${n(y-r)}Z" fill="#ffe88a"/>`};
/* 自転。上から見た地球と、立っている人 */
D.k16_rot=(t,s,o)=>{const a=-t*.9;let x=night()+head(o.cap,INK)+circ(170,186,86,"#5aa9e6","#fff",3)+circ(170,186,5,"#fff")+text(170,176,"北極",{s:16,c:"#fff"});
  [0,1,2,3].forEach(i=>{const A=a+i*Math.PI/2;x+=tr(170+48*Math.cos(A),186+48*Math.sin(A),1,path("M-18 -8Q0 -20 16 -8Q20 8 0 12Q-18 10 -18 -8Z","#6fbf73"),A*180/Math.PI)});
  const px=170+86*Math.cos(a),py=186+86*Math.sin(a);x+=tr(px,py,.42,AN.person(0,0,70,"#ff9c7a"),a*180/Math.PI+90)+`<path d="M78 124A108 108 0 0 0 76 246" fill="none" stroke="#ffd34d" stroke-width="6"/>`+arrow(70,232,78,250,"#ffd34d",6)+sun(420,186,34,t);
  return x+tag(146,316,"地球は 西 → 東 に自転",BLUE,20)+g(seg(s,0),tag(392,270,"だから、空は",INK,18)+tag(384,304,"東 → 西 に見える",RED,18))};
/* 季節　s 0→1：夏　1→2：冬 */
D.k16_sea=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);const E=(x)=>earth(x,180,40)+tr(x,180,1,line("M0 -62V62","#ff6a5c",5),23.4)+`<path d="M${n(x-37)} ${n(180-16)}L${n(x+37)} ${n(180+16)}" stroke="#fff" stroke-width="3" stroke-dasharray="5 5"/>`;
  let x=night()+head(o.cap,INK)+`<ellipse cx="240" cy="180" rx="164" ry="58" fill="none" stroke="#8a90b5" stroke-width="2" stroke-dasharray="7 7"/>`+sun(240,180,32,t)+E(76)+E(404);
  x+=g(a,arrow(196,170,128,160,"#ffd34d",6)+tag(94,272,"北半球が 太陽の側",RED,17)+tag(94,306,"夏・昼が長い",RED,20))+g(b,arrow(284,170,352,160,"#ffd34d",6)+tag(392,272,"北半球が 反対側",BLUE,17)+tag(392,306,"冬・夜が長い",BLUE,20));
  return x+text(240,96,"地軸は、約23.4°かたむいたまま",{s:19,c:"#ffb3aa"})};
/* 月の満ち欠け。o.a0→o.a1：月の角度　s 0→1　太陽は右 */
D.k16_moon=(t,s,o)=>{const A=mix(o.a0,o.a1,seg(s,0)),r=A*Math.PI/180,cx=196,cy=190,R=98,mx=cx+R*Math.cos(r),my=cy-R*Math.sin(r);
  let x=night()+head(o.cap,INK)+circ(cx,cy,R,"none","#5a6088",2)+[0,1,2,3].map(i=>line(`M${330} ${120+i*46}H${302}M${310} ${113+i*46}L302 ${120+i*46}L310 ${127+i*46}`,"#ffd34d",3)).join("")+earth(cx,cy,24)+text(cx+44,cy+34,"地球",{s:17,c:"#fff"});
  x+=dash(cx,cy,mx,my,"#fff",2)+circ(mx,my,17,"#3b415f","#7a80a0",2)+`<path d="M${n(mx)} ${n(my-17)}A17 17 0 0 1 ${n(mx)} ${n(my+17)}Z" fill="#ffe88a"/>`;
  x+=text(316,96,"太陽の光",{s:17,c:"#ffd34d"})+rect(344,120,126,176,"#11152b","#8a90b5",14)+text(407,146,"地球から見た月",{s:15,c:"#fff"})+phase(407,206,40,A)+g(seg(s,0)>.97||o.a0===o.a1?1:0,text(407,280,o.nm,{s:23,c:"#ffe88a"}));
  return x+(o.time?tag(180,322,o.time,GOLD,19):"")};
/* 日食・月食　s 0→1：並ぶ */
D.k16_ec=(t,s,o)=>{const k=seg(s,0),L=o.k==="sun";let x=night()+head(o.cap,INK)+sun(66,180,44,t);const ex=L?410:290,mx=L?290:410;
  x+=g(k,`<path d="M${L?290:290} ${L?164:146}L${L?404:470} ${L?176:154}V${L?186:208}L${L?290:290} ${L?196:214}Z" fill="#000" opacity=".55"/>`)+earth(ex,180,L?38:34)+circ(mx,mix(L?90:90,180,k),16,L?"#8a90a8":AN.lerpC("#ffe88a","#a5452c",k),"#7a80a0",2);
  return x+text(66,262,"太陽",{s:21,c:"#ffd34d"})+text(ex,254,"地球",{s:21,c:"#9cd0ff"})+text(mx,L?228:232,"月",{s:21,c:"#fff"})+g(k,note(L?"太陽・月・地球 ＝ 日食（新月のとき）":"太陽・地球・月 ＝ 月食（満月のとき）",312,RED,20))};
/* 潮　o.big：大潮。上下に太陽と月が並ぶ */
D.k16_tide=(t,s,o)=>{const k=seg(s,0),b=seg(s,1);let x=night()+head(o.cap,INK);const cx=o.big?300:200,rx=mix(66,o.big?104:92,k),ry=mix(66,o.big?52:58,k);x+=`<ellipse cx="${cx}" cy="180" rx="${n(rx)}" ry="${n(ry)}" fill="#4f9fe0" stroke="#bfe3f7" stroke-width="3"/>`+earth(cx,180,46);
  x+=circ(o.big?442:420,180,o.big?20:28,"#e8e6da","#a5a28f",3)+text(o.big?442:420,o.big?222:232,"月",{s:21,c:"#fff"})+(o.big?sun(60,180,36,t)+text(60,252,"太陽",{s:21,c:"#ffd34d"}):arrow(300,180,376,180,"#fff",5)+text(340,162,"引力",{s:18,c:"#fff"}));
  return x+(o.big?g(b,note("一直線 → 差が大きい「大潮」",312,RED,21)):g(b,text(70,176,"満潮",{s:22,c:"#ffe88a"})+text(200,112,"干潮",{s:20,c:"#bfe3f7"})+text(200,262,"干潮",{s:20,c:"#bfe3f7"})+text(320,226,"満潮",{s:22,c:"#ffe88a"})+note("ふくらむ場所は、2か所",312,INK)))};
D.k16_cal=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);return bg()+head(o.cap,INK)+[0,1,2,3].map(i=>rect(20+i*92,90,84,64,"#fff",BLUE,8)+text(62+i*92,118,"365日",{s:20})+g(a,text(62+i*92,143,"＋約6時間",{s:15,c:RED}))).join("")+g(b,arrow(400,122,420,122,RED,5)+box(376,176,92,74,["＋1日"],RED,{s:25,f:"#fdeeea"})+text(190,206,"6時間 × 4年 ＝ 24時間",{s:23,c:RED})+text(190,238,"＝ 1日",{s:23,c:RED})+note("4年に1度、2月を29日に（うるう年）",304,INK,20))};
ANIME[16]={title:"月は、なぜ形が変わる？",sub:"自転・四季・月の満ち欠け・潮がわかります（約2分）",lines:[
  {t:"太陽は、東からのぼって、西にしずみます。でも、動いているのは、地球のほうです。",sc:"k16_rot",hold:300,o:{cap:"動いているのは、地球"}},
  {t:"地球は、西から東へ[[自転]]しています。だから、空の太陽や星は、反対に、東から西へ動いて見えるのです。",sc:"k16_rot",c:["空の"],hold:900,o:{cap:"太陽が、動いて見えるわけ"}},
  {t:"地球は、[[地軸]]をかたむけたまま、太陽のまわりを[[公転]]しています。北半球が太陽の側にかたむくと、夏。反対側では、冬になります。",sc:"k16_sea",c:["北半球","反対側"],hold:1000,o:{cap:"夏と冬が、あるわけ"}},
  {t:"1年は、365日と、およそ6時間です。4年で1日ぶんずれるので、[[うるう年]]を入れます。",sc:"k16_cal",c:["およそ","4年"],hold:900,o:{cap:"うるう年が、あるわけ"}},
  {t:"次は、月です。月は自分では光らず、太陽の光が当たった側だけが、光っています。太陽と同じ方向にあるときは、見えません。新月です。",sc:"k16_moon",hold:600,o:{cap:"月は、太陽の光をはね返す",a0:0,a1:0,nm:"新月"}},
  {t:"月が、地球のまわりを4分の1回ると、右半分が光って見えます。[[上弦の月]]です。夕方6時ごろに、南に来ます。",sc:"k16_moon",c:["月が"],d:2.6,hold:700,o:{cap:"4分の1 回ると…",a0:0,a1:90,nm:"上弦の月",time:"夕方6時ごろ 南に来る"}},
  {t:"半分回ると、太陽の反対側です。光った面が全部見えて、満月になります。真夜中に、南に来ます。",sc:"k16_moon",c:["半分"],d:2.4,hold:700,o:{cap:"半分 回ると…",a0:90,a1:180,nm:"満月",time:"真夜中0時ごろ 南に来る"}},
  {t:"さらに回ると、左半分が光る、[[下弦の月]]。およそ{29.5日:にじゅうきゅうてんごにち}で、また新月にもどります。",sc:"k16_moon",c:["さらに"],d:2.4,hold:900,o:{cap:"さらに 回ると…",a0:180,a1:270,nm:"下弦の月",time:"明け方6時ごろ 南に来る"}},
  {t:"新月のとき、太陽、月、地球が、一直線に並ぶと、太陽がかくれます。[[日食]]です。",sc:"k16_ec",c:["一直線"],d:1.4,hold:600,o:{cap:"太陽が、かくれる",k:"sun"}},
  {t:"満月のとき、太陽、地球、月の順に並ぶと、月が地球の影に入ります。[[月食]]です。",sc:"k16_ec",c:["並ぶ"],d:1.4,hold:800,o:{cap:"月が、影に入る"}},
  {t:"月の引力は、海も動かします。月に近い側と、反対側の、2か所で海がふくらみ、満潮になります。",sc:"k16_tide",c:["海も","2か所"],d:1.3,hold:800,o:{cap:"潮の満ち干"}},
  {t:"新月や満月のころは、太陽の力も重なるので、満ち干の差が大きい、[[大潮]]になります。",sc:"k16_tide",c:["重なる","[[大潮"],hold:900,o:{cap:"太陽と月が、並ぶと？",big:1}},
  ...AN.QA("日食が起こるのは、どんなときでしょう。",["日食が起こるのは？"],["新月のとき","満月のとき"],0,"答えは、新月のときです。月が、太陽と地球の間に入るからです。","新月","満月のときに起こるのは、月食")
]};
})();
