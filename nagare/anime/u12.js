/* 単元12　光の反射 */
(()=>{
const {INK,RED,BLUE,GREEN,GOLD,GRAY,mix,n,seg,bg,g,text,tag,head,line,arrow,rect,circ,path,tr,rnd,note,box,arc,dash,ray,eye,person}=AN,D=ANIME_DRAW;
const mir=(x1,x2,y)=>rect(x1,y,x2-x1,14,"#bcd9ee","#4c6a8a",2,3)+Array.from({length:Math.floor((x2-x1)/16)},(_,i)=>line(`M${x1+8+i*16} ${y+22}l-8 10`,GRAY,2)).join("");
/* 反射の法則　s 0→1 入る光　1→2 はね返る　2→3 法線　3→4 入射角　4→5 反射角 */
D.k12_law=(t,s,o)=>{const A=o.sw?45+22*Math.sin(t*.9):45,r=A*Math.PI/180,L=170/Math.max(.72,Math.cos(r)),X=240,Y=262,dx=Math.sin(r)*L,dy=Math.cos(r)*L;
  return bg("#f7fbff")+head(o.cap,o.c||INK)+mir(60,420,Y)+text(440,Y+14,"鏡",{s:20})+g(seg(s,2),dash(X,Y,X,66)+text(X+8,80,"法線",{s:19,a:"start",c:GRAY})+line(`M${X} ${Y-16}H${X+16}V${Y}`,GRAY,2.5))+
   ray(X-dx,Y-dy,X,Y,seg(s,0))+ray(X,Y,X+dx,Y-dy,seg(s,1))+g(seg(s,3),arc(X,Y,64,0,-A,RED,6)+text(X-Math.sin(r/2)*98,Y-Math.cos(r/2)*98+8,o.sw?Math.round(A)+"°":"入射角",{s:21,c:RED}))+g(seg(s,4),arc(X,Y,64,0,A,BLUE,6)+text(X+Math.sin(r/2)*98,Y-Math.cos(r/2)*98+8,o.sw?Math.round(A)+"°":"反射角",{s:21,c:BLUE}))+(o.foot?note(o.foot,320,RED,20):"")};
/* ひっかけ　s 0→1：60°　1→2：30° */
D.k12_trap=(t,s,o)=>{const X=240,Y=250,a=seg(s,0),b=seg(s,1),dx=180*Math.sin(Math.PI/6),dy=180*Math.cos(Math.PI/6);return bg("#fff8f5")+head(o.cap,RED)+mir(60,420,Y)+ray(X-dx,Y-dy,X,Y,1)+dash(X,Y,X,70)+text(X+8,86,"法線",{s:19,a:"start",c:GRAY})+
   g(a,arc(X,Y,52,-90,-30,GRAY,5)+text(X-88,Y-28,"60°",{s:24,c:GRAY})+g(b,AN.cross(X-122,Y-36,10,5)))+g(b,arc(X,Y,84,-30,0,RED,7)+text(X-30,Y-102,"30°",{s:26,c:RED})+box(292,120,170,84,["入射角は","90−60 ＝ 30°"],RED,{s:22}))+g(b,note("角度は「法線」から測る！",314,RED,21))};
/* 鏡の像（上から見た図ではなく横）　s 0→1 反射して目へ　1→2 まっすぐ来たと感じる　2→3 像と距離 */
D.k12_img=(t,s,o)=>{const a=seg(s,0),b=seg(s,1),c=seg(s,2),mx=250,ox=120,oy=250,ix=380,ex=110,ey=110;
  const hy=oy-34+( (ey-(oy-34))*( (mx-ox)/((mx-ox)+(mx-ex)) ) );const can=(x,o2)=>g(o2,rect(x-11,oy-16,22,56,"#ffd9d9",RED,4)+AN.flame(x,oy-16,.62,t));
  return bg("#f7fbff")+head(o.cap,INK)+rect(250,66,376-366+4,240,"#bcd9ee","#4c6a8a",2)+text(257,326,"鏡",{s:19})+can(ox,1)+eye(ex,ey,1.05,-1)+text(ox,312,"もの",{s:19})+
   ray(ox,oy-34,mx,hy,AN.clamp(a*2))+ray(mx,hy,ex+18,ey,AN.clamp(a*2-1))+g(b,dash(mx,hy,ix,oy-34,"#f59f00",4))+can(ix,b*.55)+g(b,text(ix,312,"像",{s:22,c:RED}))+
   g(c,arrow(236,280,140,280,BLUE,3)+arrow(140,280,236,280,BLUE,3)+arrow(272,280,358,280,BLUE,3)+arrow(358,280,272,280,BLUE,3)+text(190,302,"同じ",{s:18,c:BLUE})+text(314,302,"同じ",{s:18,c:BLUE}))+(o.vir?tag(376,150,"虚像（きょぞう）",RED,20):"")};
/* 全身　s 0→1 頭の光　1→2 足の光　2→3 半分 */
D.k12_body=(t,s,o)=>{const a=seg(s,0),b=seg(s,1),c=seg(s,2),F=308,H=220,top=F-H,ey=F-H*.88+0,px=120,mx=330,m1=(top+ey)/2,m2=(F+ey)/2;
  return bg("#f7fbff")+head(o.cap,INK)+line("M20 308H460",INK,4)+line(`M${mx} 74V308`,"#c9d6e2",3)+person(px,F,H,"#8fb4d8")+rect(mx,m1,12,m2-m1,"#8cc4ee","#2563a8",2)+
   ray(px,top,mx,m1,AN.clamp(a*2),RED,4)+ray(mx,m1,px+12,ey,AN.clamp(a*2-1),RED,4)+ray(px,F-2,mx,m2,AN.clamp(b*2),BLUE,4)+ray(mx,m2,px+12,ey,AN.clamp(b*2-1),BLUE,4)+
   g(c,line(`M50 ${top}V${F}M42 ${top}H58M42 ${F}H58`,INK,3)+text(44,204,o.num?"160":"身長",{s:o.num?22:19,a:"end"}).replace('text-anchor="end"','text-anchor="end"')+line(`M356 ${m1}V${m2}M348 ${m1}H364M348 ${m2}H364`,GREEN,4)+text(370,(m1+m2)/2+8,o.num?"80cm":"半分！",{s:26,c:GREEN,a:"start"}))};
/* 正反射と乱反射　s 0→1：左　1→2：右 */
D.k12_dif=(t,s,o)=>{const a=seg(s,0),b=seg(s,1);let x=bg("#f7fbff")+head(o.cap,INK)+line("M240 60V326","#d8d3c8",3)+text(120,84,"なめらかな面",{s:21})+text(360,84,"でこぼこの面",{s:21})+rect(20,240,200,12,"#bcd9ee","#4c6a8a",2)+path("M260 252L272 238L288 250L304 236L322 249L338 238L356 250L374 236L392 249L408 238L424 250L440 238L460 252Z","#e6dcc8","#8a6a4a",3);
  [0,1,2].forEach(i=>{const X=70+i*42;x+=ray(X-44,120,X,238,AN.clamp(a*2),"#f59f00",4)+ray(X,238,X+44,120,AN.clamp(a*2-1),"#f59f00",4);const Y=302+i*46,A=[-56,6,44][i]*Math.PI/180;x+=ray(Y-44,120,Y,240,AN.clamp(b*2),"#f59f00",4)+ray(Y,240,Y+Math.sin(A)*92,240-Math.cos(A)*92,AN.clamp(b*2-1),"#f59f00",4)});
  return x+g(a,text(120,288,"正反射",{s:25,c:BLUE})+text(120,316,"そろって はね返る",{s:18}))+g(b,text(360,288,"乱反射",{s:25,c:RED})+text(360,316,"いろいろな向きへ",{s:18}))};
ANIME[12]={title:"光のはね返り方",sub:"反射の法則と、鏡の像がわかります（約2分）",lines:[
  {t:"光は、まっすぐ進みます。鏡に当たると、はね返ります。これが、[[光の反射]]です。",sc:"k12_law",c:["まっすぐ","はね返り"],hold:600,o:{cap:"光が、鏡に当たると？"}},
  {t:"鏡に垂直な線を、1本ひきます。この線を、[[法線]]といいます。",sc:"k12_law",s:2,c:["垂直"],hold:500,o:{cap:"まず、法線をひく"}},
  {t:"法線と、入ってくる光との角度が、[[入射角]]。法線と、はね返った光との角度が、[[反射角]]です。",sc:"k12_law",s:3,c:["入って","はね返った"],hold:900,o:{cap:"角度は、法線から測る"}},
  {t:"光の向きを変えても、入射角と反射角は、いつも同じです。これを、[[反射の法則]]といいます。",sc:"k12_law",s:5,hold:2200,o:{cap:"反射の法則",sw:1,foot:"入射角 ＝ 反射角",c:RED}},
  {t:"ひっかけ問題に注意しましょう。鏡と光の角度が60度なら、入射角は、90ひく60で、30度です。",sc:"k12_trap",c:["鏡と","90ひく"],hold:1300,o:{cap:"ひっかけに、注意！"}},
  {t:"次は、鏡に映る像です。ものから出た光は、鏡ではね返って、目に届きます。",sc:"k12_img",c:["ものから"],d:2.2,hold:500,o:{cap:"鏡に、映るわけ"}},
  {t:"目は、光がまっすぐ来たと感じるので、鏡のうしろに、ものがあるように見えます。",sc:"k12_img",s:1,c:["まっすぐ"],hold:700,o:{cap:"鏡のうしろに、見える"}},
  {t:"実際にはないのに見える像を、[[虚像]]といいます。ものと同じ距離だけ、鏡のうしろに見えます。",sc:"k12_img",s:2,c:["同じ距離"],hold:900,o:{cap:"像は、同じ距離だけ うしろ",vir:1}},
  {t:"全身を映すには、どれくらいの鏡がいるでしょう。頭の光も、足の光も、ちょうど真ん中の高さで反射します。",sc:"k12_body",c:["頭","足の"],d:1.7,hold:500,o:{cap:"全身を映す鏡の大きさ"}},
  {t:"だから、鏡の長さは、身長の半分で足ります。身長160センチメートルなら、80センチメートルです。",sc:"k12_body",s:2,c:["身長の"],hold:1100,o:{cap:"全身を映す鏡 ＝ 身長の半分",num:1}},
  {t:"なめらかな面では、光がそろってはね返ります。[[正反射]]です。でこぼこの面では、いろいろな向きにはね返ります。[[乱反射]]です。",sc:"k12_dif",c:["光が","いろいろ"],d:1.8,hold:1000,o:{cap:"2つの、はね返り方"}},
  ...AN.QA("黒板の字が、どの席からでも読めるのは、なぜでしょう。",["黒板の字が、どの席からでも","読めるのは？"],["正反射するから","乱反射するから"],1,"答えは、乱反射するからです。いろいろな向きに光が進むので、どこからでも見えるのです。","乱反射","いろいろな向きに、光が進む")
]};
})();
