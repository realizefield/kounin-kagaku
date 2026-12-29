/* 単元13　光の屈折と全反射（水の屈折率 1.33 で計算） */
(()=>{
const {INK,RED,BLUE,GREEN,GOLD,GRAY,mix,n,seg,bg,g,text,tag,head,line,arrow,rect,circ,path,tr,rnd,note,box,arc,dash,ray,eye,wave}=AN,D=ANIME_DRAW;
const R=Math.PI/180,X=240,Y=190,air=(w)=>rect(0,0,480,Y,"#f7fbff","none",0)+rect(0,Y,480,150,"#a9d8f2","none",0)+line(`M0 ${Y}H480`,"#3b82c4",3)+text(20,Y-12,"空気",{s:20,a:"start",c:GRAY})+text(20,Y+28,"水",{s:22,a:"start",c:BLUE});
const up=(a,L)=>[X+Math.sin(a*R)*L,Y-Math.cos(a*R)*L],dn=(a,L)=>[X-Math.sin(a*R)*L,Y+Math.cos(a*R)*L];
/* o.from："air" 空気→水／"water" 水→空気　s 0→1 入る　1→2 曲がる　2→3 法線と角度 */
D.k13_ref=(t,s,o)=>{const a=seg(s,0),b=seg(s,1),c=seg(s,2),W=o.from==="water",aw=32,aa=Math.asin(1.33*Math.sin(aw*R))/R;
  const U=[X-Math.sin(aa*R)*145,Y-Math.cos(aa*R)*145],V=[X+Math.sin(aw*R)*140,Y+Math.cos(aw*R)*140],S=[X+Math.sin(aa*R)*140,Y+Math.cos(aa*R)*140];
  let x=air()+head(o.cap,o.c||INK);const f=W?[V,U]:[U,V];
  x+=g(c,dash(X,60,X,330)+text(X+8,74,"法線",{s:18,a:"start",c:GRAY}));
  if(!W)x+=g(b,dash(X,Y,S[0],S[1],"#e0b050",3));
  x+=ray(f[0][0],f[0][1],X,Y,a)+ray(X,Y,f[1][0],f[1][1],b);
  x+=g(c,arc(X,Y,58,0,-aa,RED,6)+text(X-82,Y-78,W?"屈折角":"入射角",{s:20,c:RED,a:"end"}).replace("","")+line(`M${X-78} ${Y-84}L${X-28} ${Y-54}`,RED,2)+arc(X,Y,58,180,180-aw,GREEN,6)+text(X+90,Y+62,W?"入射角":"屈折角",{s:20,c:GREEN,a:"start"})+line(`M${X+86} ${Y+56}L${X+20} ${Y+56}`,GREEN,2));
  return x+(o.big?rect(286,66,180,72,"#fff",RED,14)+text(376,96,"空気側の角が",{s:20,c:RED})+text(376,124,"大きい！",{s:22,c:RED}):"")};
/* 全反射　s：0→1 入射角 10→40度　1→2 40→48.7度　2→3 60度（全反射） */
D.k13_tot=(t,s,o)=>{const a=s<1?mix(12,38,seg(s,0)):s<2?mix(38,48.75,seg(s,1)):mix(48.75,60,seg(s,2)),q=1.33*Math.sin(a*R),tot=q>=1,r=tot?90:Math.asin(q)/R;
  const P=dn(a,140),E=up(r,150),F=[X+Math.sin(a*R)*140,Y+Math.cos(a*R)*140];let x=air()+head(o.cap,o.c||INK)+dash(X,60,X,330)+ray(P[0],P[1],X,Y,1);
  x+=tot?ray(X,Y,F[0],F[1],1,"#e8362c",7):ray(X,Y,E[0],Math.min(E[1],Y-3),1)+g(.3,ray(X,Y,F[0],F[1],1,"#f59f00",3));
  x+=arc(X,Y,48,180,180+a,GREEN,5)+text(X-74,Y+104,"入射角",{s:18,c:GREEN,a:"end"})+text(X-74,Y+128,Math.round(a)+"°",{s:24,c:GREEN,a:"end"});
  x+=tot?tag(372,120,"空気に出られない！",RED,20)+tag(396,300,"全反射",RED,24):arc(X,Y,48,0,r,RED,5)+text(396,96,"屈折角",{s:18,c:RED})+text(396,122,Math.round(r)+"°",{s:24,c:RED});
  return x+(!tot&&o.lim?tag(356,300,"臨界角 ＝ 約49°",INK,20):"")};
/* 光ファイバー */
D.k13_fib=(t,s,o)=>{const k=seg(s,0);let x=bg("#f7fbff")+head(o.cap,INK)+rect(20,110,440,130,"#d7dfea","#6d7787",10)+rect(20,140,440,70,"#cdeeff","#2563a8",2);const P=[];for(let i=0;i<=8;i++)P.push([20+i*55,i%2?208:142]);
  const L=k*8;let d=`M${P[0][0]} ${P[0][1]}`;for(let i=1;i<=8;i++){if(L>=i)d+=`L${P[i][0]} ${P[i][1]}`;else if(L>i-1){const q=L-i+1;d+=`L${n(mix(P[i-1][0],P[i][0],q))} ${n(mix(P[i-1][1],P[i][1],q))}`}}
  x+=line(d,"#f59f00",6);if(k>=.99){const q=(t*2.2)%8,i=Math.floor(q),f=q-i;x+=circ(mix(P[i][0],P[i+1][0],f),mix(P[i][1],P[i+1][1],f),8,"#fff","#e8362c",4)}
  return x+text(240,133,"クラッド（外側）",{s:18,c:"#4a5260"})+tag(240,272,"コア（中心）の中で、全反射をくり返す",RED,20)+line("M120 256V200",RED,3)+note("インターネット・胃カメラ",320,INK)};
/* コイン　s 0→1：水なし　1→2：水を入れると見える */
D.k13_coin=(t,s,o)=>{const w=seg(s,0),b=seg(s,1);const wy=mix(296,176,w),cx=196,cy=290,hx=278;let x=bg("#f7fbff")+head(o.cap,INK)+rect(142,wy,176,302-wy,"#a9d8f2","none",3)+line("M140 110V304H320V110",INK,5);
  const co=(y,op,c)=>g(op,`<ellipse cx="${cx}" cy="${y}" rx="24" ry="8" fill="${c}" stroke="#7a6200" stroke-width="3"/>`);
  x+=co(cy,1,"#e0b050")+eye(436,96,1.1,1)+ray(cx,cy-6,hx,wy,b)+ray(hx,wy,418,98,b)+g(b,dash(hx,wy,cx+4,238,"#f59f00",4))+co(244,b*.6,"#ffe06b")+g(b,tag(82,240,"浮いて見える",RED,18)+tag(76,290,"本当の位置",INK,18))+g(w,text(300,mix(290,196,w),"水",{s:19,c:BLUE}));
  return x+g(b,note("水面で、光が曲がるから",328,RED,18))};
D.k13_straw=(t,s,o)=>{const k=seg(s,0);return bg("#f7fbff")+head(o.cap,INK)+rect(162,150,156,146,"#a9d8f2","none",4)+line("M160 90V298H320V90",INK,5)+line("M318 66L262 150",RED,12)+dash(262,150,172,284,GRAY,4)+line("M262 150L170 247","#e07a7a",12)+text(196,292,"本当",{s:17,c:GRAY})+line("M162 150H318","#3b82c4",3)+g(k,tag(392,160,"折れて見える",RED,20)+arrow(326,164,282,154,RED,5))};
ANIME[13]={title:"光の曲がり方と、全反射",sub:"「空気側の角が大きい」がわかります（約2分）",lines:[
  {t:"コップの水にストローを入れると、折れて見えます。光が、水面で曲がるからです。",sc:"k13_straw",c:["折れて"],hold:400,o:{cap:"ストローが、折れて見える"}},
  {t:"光が、空気から水へ、ななめに入ると、境目で折れ曲がります。これが、[[光の屈折]]です。",sc:"k13_ref",c:["空気から","折れ"],hold:700,o:{cap:"空気 → 水",from:"air"}},
  {t:"法線をひきましょう。空気から水へ進むときは、入射角より、[[屈折角]]のほうが小さくなります。",sc:"k13_ref",s:2,c:["法線"],hold:900,o:{cap:"空気 → 水：屈折角が小さい",from:"air"}},
  {t:"反対に、水から空気へ出るときは、屈折角のほうが大きくなります。",sc:"k13_ref",c:["水から","出る","大きく"],hold:700,o:{cap:"水 → 空気：屈折角が大きい",from:"water"}},
  {t:"どちらの場合も、空気側の角が大きい。この合言葉を、覚えましょう。",sc:"k13_ref",s:3,hold:1200,o:{cap:"合言葉",from:"water",big:1,c:RED}},
  {t:"では、水の中から出る光の、入射角を、だんだん大きくします。屈折角は、もっと大きくなっていきます。",sc:"k13_tot",c:["だんだん"],d:4,hold:400,o:{cap:"入射角を、大きくしていくと？"}},
  {t:"とうとう、水面すれすれになりました。このときの入射角が[[臨界角]]で、水ではおよそ49度です。",sc:"k13_tot",s:1,c:["すれすれ"],d:.8,hold:800,o:{cap:"屈折角が、90度に近づいた",lim:1}},
  {t:"これをこえると、光は空気に出られず、すべて反射します。これが、[[全反射]]です。",sc:"k13_tot",s:2,c:["こえる"],d:1,hold:1000,o:{cap:"臨界角を こえると…",c:RED}},
  {t:"全反射は、水やガラスから空気へ進むときだけ、起こります。空気から水へのときは、起こりません。",sc:"list",c:["水やガラス","空気から"],hold:1000,o:{cap:"全反射が、起こるのは？",w:200,items:[["水・ガラス → 空気","起こる",GREEN],["空気 → 水・ガラス","起こらない",RED]]}},
  {t:"この全反射をくり返して、光を遠くまで運ぶのが、[[光ファイバー]]です。",sc:"k13_fib",c:["くり返して"],d:2.4,hold:1500,o:{cap:"光ファイバー"}},
  {t:"水の中のものが、浅く見えるのも、屈折のためです。コインが、浮き上がって見えます。",sc:"k13_coin",c:["","コイン"],d:1.6,hold:1000,o:{cap:"コップの底の、コイン"}},
  ...AN.QA("光が水から空気へ出るとき、大きいのは、どちらの角でしょう。",["光が 水 → 空気 と進むとき、","大きいのは？"],["入射角（水の側）","屈折角（空気の側）"],1,"答えは、屈折角です。空気側の角が大きい、でしたね。","屈折角","合言葉：空気側の角が大きい")
]};
})();
