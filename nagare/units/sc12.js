/* ================= SC12 光の反射 ================= */
Object.assign(TERMS,{
  "光の直進": {r:"ひかりのちょくしん", c:"しくみ", d:"光は、同じ物質の中ではまっすぐ進むという性質。影ができるのはこのため。"},
  "光の反射": {r:"ひかりのはんしゃ", c:"しくみ", d:"光が鏡などの物の表面に当たって、はね返ること。", rel:["反射の法則","乱反射"]},
  "法線": {r:"ほうせん", c:"語句", d:"鏡や境界面に対して垂直に引いた線。入射角・反射角・屈折角は、この法線から測る。", tip:"角度は「面」からではなく「法線」から測る。ここがひっかけポイント！"},
  "入射角": {r:"にゅうしゃかく", c:"語句", d:"入ってくる光と、法線とのあいだの角度。"},
  "反射角": {r:"はんしゃかく", c:"語句", d:"はね返った光と、法線とのあいだの角度。"},
  "反射の法則": {r:"はんしゃのほうそく", c:"しくみ", d:"光が反射するとき、入射角と反射角はいつも等しいというきまり。", tip:"入射角＝反射角。入射角30°なら反射角も30°。"},
  "虚像": {r:"きょぞう", c:"語句", d:"実際にはそこに光が集まっていないのに、そこに物があるように見える像。鏡に映る像は、鏡のうしろ側の、物と同じ距離の位置に見える虚像。"},
  "正反射": {r:"せいはんしゃ", c:"しくみ", d:"鏡のようななめらかな面で、光がそろって一定の方向に反射すること。鏡面反射ともいう。"},
  "乱反射": {r:"らんはんしゃ", c:"しくみ", d:"紙や壁のような、細かいでこぼこのある面で、光がいろいろな方向に反射すること。乱反射のおかげで、物はどの方向からでも見える。", rel:["正反射"]}
});

UNITS.push({
  id:"SC12", no:12, short:"光の反射", title:"光の反射", field:"光と熱", lv:2,
  catch:"鏡に自分の顔が映るのも、教科書の文字がどこからでも読めるのも、光の反射のおかげ。光がはね返るときのきまりを、実際に光を動かしながら見ていきましょう。",
  flowSteps:["光はまっすぐ進む","反射の法則","鏡に映る像","全身を映す鏡","乱反射"],
  flow:[
    {h:"① 光の直進と反射の法則",
     talk:[["S","光がはね返る角度って、決まっているの？"],["T","決まっているの！入ってきた角度と同じ角度ではね返るのよ。光を動かして確かめてみよう。"]],
     p:["光は、何もじゃまするものがなければ、まっすぐ進みます。これを[[光の直進]]といいます。光が鏡に当たってはね返ることを[[光の反射]]といいます。",
        "鏡の面に垂直な線を[[法線]]といいます。入ってくる光と法線との角度を[[入射角]]、はね返った光と法線との角度を[[反射角]]といいます。",
        "光が反射するとき、入射角と反射角はいつも等しくなります。これを[[反射の法則]]といいます。"],
     sim:"sc12_reflect",
     point:"[[反射の法則]]：入射角 ＝ 反射角。角度は鏡の面ではなく「法線」から測る！",
     exam:"「入射角30°のとき反射角は？」→ 30°。図で鏡と光の角度（60°）を出して、ひっかける問題に注意。"},
    {h:"② 鏡に映る像",
     p:["鏡を見ると、鏡のうしろに物があるように見えます。これは、物から出た光が鏡で反射して目に届き、目は光がまっすぐ進んできたと感じるからです。",
        "このように、実際にはそこにないのに見える像を[[虚像]]といいます。鏡に映る像は、鏡をはさんで物と対称の位置、つまり鏡から物と同じ距離だけうしろに見えます。"],
     sim:"sc12_image",
     point:"鏡の像（虚像）は、鏡のうしろの「物と同じ距離」の位置に見える。左右が逆に見える。",
     exam:"作図問題：像の位置は鏡に対して物と対称の位置。"},
    {h:"③ 全身を映すのに必要な鏡",
     p:["全身を鏡に映すには、身長と同じ大きさの鏡が必要だと思うかもしれません。でも、実は身長の半分の長さがあれば十分です。",
        "頭のてっぺんから出た光は、頭と目のちょうど真ん中の高さで反射して目に届きます。足先から出た光は、足先と目のちょうど真ん中の高さで反射して目に届きます。",
        "そのため、必要な鏡の長さは身長の半分になります。この長さは、鏡から離れても変わりません。"],
     sim:"sc12_body",
     point:"全身を映す鏡の長さ＝身長の半分（1/2）。鏡からの距離には関係しない。",
     exam:"「身長160cmの人に必要な鏡の長さは？」→ 80cm。"},
    {h:"④ 正反射と乱反射",
     p:["鏡のようになめらかな面では、光がそろって同じ方向に反射します。これを[[正反射]]といいます。",
        "紙や壁のように、細かいでこぼこがある面では、光がいろいろな方向に反射します。これを[[乱反射]]といいます。",
        "乱反射のおかげで、自分で光を出さない物も、どの方向からでも見ることができます。黒板の文字がどの席からでも読めるのも乱反射のおかげです。"],
     sim:"sc12_diffuse",
     point:"なめらかな面＝正反射（そろってはね返る）。でこぼこの面＝乱反射（いろいろな方向）→ どこからでも見える。",
     exam:"「紙や壁がどの方向からでも見える理由は？」→ 乱反射するから。"}
  ],
  quiz:[
    {q:"光が鏡に当たってはね返ることを何というか。",c:["光の反射","光の屈折","光の分散","光の直進"],e:"反射という。"},
    {q:"鏡の面に垂直に引いた線を何というか。",c:["法線","境界線","光軸","焦点"],e:"角度はこの法線から測る。"},
    {q:"光が鏡に入射角30°で当たった。反射角は何度か。",c:["30°","60°","15°","90°"],e:"入射角＝反射角。"},
    {q:"光が鏡の面に対して20°の角度で当たった。反射角は何度か。",c:["70°","20°","40°","90°"],e:"法線から測ると入射角は90°−20°＝70°。反射角も70°。"},
    {q:"反射の法則として正しいものはどれか。",c:["入射角と反射角は等しい","入射角は反射角より大きい","入射角は反射角より小さい","入射角と反射角の和は180°"],e:"入射角＝反射角。"},
    {q:"鏡に映って見える像を何というか。",c:["虚像","実像","残像","影"],e:"実際に光が集まっていない像。"},
    {q:"鏡から50cm離れて立つと、鏡に映る像は、自分から何cm離れた位置に見えるか。",c:["100cm","50cm","25cm","200cm"],e:"像は鏡のうしろ50cm。自分からは50＋50＝100cm。"},
    {q:"身長170cmの人が全身を鏡に映すのに、最低必要な鏡の長さはどれか。",c:["85cm","170cm","42.5cm","340cm"],e:"身長の半分。"},
    {q:"紙や壁のようなでこぼこした面で、光がいろいろな方向に反射することを何というか。",c:["乱反射","正反射","全反射","屈折"],e:"乱反射のおかげでどこからでも見える。"},
    {q:"教科書の文字が、教室のどの席からでも見えるのはなぜか。",c:["紙の表面で光が乱反射するから","紙が自分で光を出しているから","光が紙を通りぬけるから","紙の表面で光が全反射するから"],e:"乱反射。",t:"n"},
    {q:"全身を映す鏡についての説明として正しいものはどれか。",c:["必要な鏡の長さは身長の半分で、鏡から離れても変わらない","必要な鏡の長さは身長と同じである","鏡から離れるほど、必要な鏡の長さは短くなる","鏡に近づくほど、必要な鏡の長さは短くなる"],e:"身長の1/2。距離には関係しない。",t:"n"},
    {q:"鏡に映る像についての説明として正しいものはどれか。",c:["鏡に対して物と対称な位置に見える","鏡の表面の上に見える","物と鏡のまん中に見える","鏡から物までの距離の2倍うしろに見える"],e:"鏡のうしろの、物と同じ距離の位置。",t:"n"}
  ]
});

/* ---------- さわれる図解 ---------- */
SIMS.sc12_reflect = {
  title:"光の角度を変えてみよう",
  html:`<svg viewBox="0 0 360 200" role="img" aria-label="鏡で光が反射する図">
    <rect x="30" y="170" width="300" height="10" fill="#9cc7ef"/><line x1="30" y1="170" x2="330" y2="170" stroke="#4a7fae" stroke-width="2"/><text x="320" y="194" font-size="11" text-anchor="end" fill="var(--sub)">鏡</text>
    <line x1="180" y1="20" x2="180" y2="170" stroke="var(--sub)" stroke-dasharray="5 4"/><text x="184" y="30" font-size="11" fill="var(--sub)">法線</text>
    <line class="in" x1="0" y1="0" x2="180" y2="170" stroke="#e5533c" stroke-width="4"/><line class="out" x1="180" y1="170" x2="0" y2="0" stroke="#e5533c" stroke-width="4" stroke-dasharray="1 0"/>
    <path class="a1" fill="none" stroke="#3d6fd6" stroke-width="2"/><path class="a2" fill="none" stroke="#2f9e44" stroke-width="2"/>
    <text class="t1" font-size="13" fill="#3d6fd6"></text><text class="t2" font-size="13" fill="#2f9e44"></text><text class="lamp" font-size="20">🔦</text></svg>
  <div class="simctl"><input type="range" min="5" max="80" value="40" aria-label="入射角" style="width:80%"></div>
  <p class="simmsg"></p>`,
  init(el){
    const r=SV.q(el,"input"),L=150,cx=180,cy=170;
    const arc=(a,s)=>{const R=40,x0=cx,y0=cy-R,x1=cx+s*R*Math.sin(a),y1=cy-R*Math.cos(a);return `M${x0} ${y0} A${R} ${R} 0 0 ${s>0?1:0} ${x1.toFixed(1)} ${y1.toFixed(1)}`};
    const draw=()=>{const d=+r.value,a=d*Math.PI/180,ix=cx-L*Math.sin(a),iy=cy-L*Math.cos(a),ox=cx+L*Math.sin(a),oy=iy;
      const i=SV.q(el,".in"),o=SV.q(el,".out");i.setAttribute("x1",ix);i.setAttribute("y1",iy);o.setAttribute("x2",ox);o.setAttribute("y2",oy);
      SV.q(el,".a1").setAttribute("d",arc(a,-1));SV.q(el,".a2").setAttribute("d",arc(a,1));
      const t1=SV.q(el,".t1"),t2=SV.q(el,".t2");t1.setAttribute("x",cx-58);t1.setAttribute("y",cy-48);t1.textContent=`入射角${d}°`;t2.setAttribute("x",cx+10);t2.setAttribute("y",cy-48);t2.textContent=`反射角${d}°`;
      const lp=SV.q(el,".lamp");lp.setAttribute("x",ix-14);lp.setAttribute("y",iy-2);
      SV.msg(el,`スライダーで光の向きを変えてみよう。<br>入射角 <b>${d}°</b> ＝ 反射角 <b>${d}°</b>（いつも等しい！）`)};
    r.addEventListener("input",draw);draw();
  }
};
SIMS.sc12_image = {
  title:"鏡に映る像はどこに見える？",
  html:`<svg viewBox="0 0 360 180" role="img" aria-label="鏡に映る虚像の作図"><line x1="180" y1="10" x2="180" y2="170" stroke="#4a7fae" stroke-width="5"/><text x="186" y="22" font-size="11" fill="var(--sub)">鏡</text>
    <g class="obj" style="cursor:grab"><circle class="o" r="12" fill="#e5533c"/><text class="ot" font-size="11" text-anchor="middle">物</text></g>
    <circle class="img" r="12" fill="#e5533c" opacity=".35" stroke="#e5533c" stroke-dasharray="3 3"/><text class="it" font-size="11" text-anchor="middle" fill="var(--sub)">像</text>
    <text x="90" y="160" font-size="18" text-anchor="middle">👁️</text><g class="rays"></g></svg>
  <div class="simctl"><input type="range" min="40" max="160" value="110" aria-label="物の位置" style="width:80%"></div>
  <p class="simmsg"></p>`,
  init(el){
    const r=SV.q(el,"input"),E=[90,150];
    const draw=()=>{const x=+r.value,y=60,ix=360-x;SV.q(el,".o").setAttribute("cx",x);SV.q(el,".o").setAttribute("cy",y);SV.q(el,".ot").setAttribute("x",x);SV.q(el,".ot").setAttribute("y",y-16);
      const im=SV.q(el,".img");im.setAttribute("cx",ix);im.setAttribute("cy",y);const it=SV.q(el,".it");it.setAttribute("x",ix);it.setAttribute("y",y-16);
      const t=(180-E[0])/(ix-E[0]),my=E[1]+(y-E[1])*t;
      SV.q(el,".rays").innerHTML=`<line x1="${x}" y1="${y}" x2="180" y2="${my}" stroke="#e5533c" stroke-width="2.5"/><line x1="180" y1="${my}" x2="${E[0]}" y2="${E[1]-10}" stroke="#e5533c" stroke-width="2.5"/><line x1="180" y1="${my}" x2="${ix}" y2="${y}" stroke="#e5533c" stroke-dasharray="4 4" opacity=".6"/>`;
      SV.msg(el,`物は鏡から <b>${180-x}</b>、像も鏡のうしろ <b>${ix-180}</b> の位置（同じ距離）。<br>目は、点線の方向から光が来たと感じる＝<b>虚像</b>。`)};
    r.addEventListener("input",draw);draw();
  }
};
SIMS.sc12_body = {
  title:"全身を映すには、どれだけの鏡が必要？",
  html:`<svg viewBox="0 0 360 210" role="img" aria-label="全身を映す鏡の図">
    <line x1="290" y1="5" x2="290" y2="205" stroke="#cfe3f7" stroke-width="6"/><line class="mir" x1="290" x2="290" stroke="#4a7fae" stroke-width="7"/>
    <g class="man"></g><g class="rays"></g><text class="lab" x="300" font-size="11" fill="#4a7fae"></text></svg>
  <div class="simctl"><span style="font-size:13px">鏡からの距離</span><input type="range" min="60" max="230" value="150" aria-label="鏡からの距離" style="width:60%"></div>
  <p class="simmsg"></p>`,
  init(el){
    const r=SV.q(el,"input"),H=20,F=200,E=36;
    const draw=()=>{const x=290-(+r.value);const top=(H+E)/2,bot=(E+F)/2;
      SV.q(el,".man").innerHTML=`<circle cx="${x}" cy="${H+12}" r="12" fill="#e8a33d"/><line x1="${x}" y1="${H+24}" x2="${x}" y2="${F-50}" stroke="#e8a33d" stroke-width="8"/><line x1="${x}" y1="${F-50}" x2="${x-10}" y2="${F}" stroke="#e8a33d" stroke-width="7"/><line x1="${x}" y1="${F-50}" x2="${x+10}" y2="${F}" stroke="#e8a33d" stroke-width="7"/><circle cx="${x+5}" cy="${E}" r="2.5" fill="#333"/>`;
      SV.q(el,".rays").innerHTML=`<polyline points="${x},${H} 290,${top} ${x+5},${E}" fill="none" stroke="#e5533c" stroke-width="2"/><polyline points="${x+10},${F} 290,${bot} ${x+5},${E}" fill="none" stroke="#3d6fd6" stroke-width="2"/>`;
      const m=SV.q(el,".mir");m.setAttribute("y1",top);m.setAttribute("y2",bot);const l=SV.q(el,".lab");l.setAttribute("y",(top+bot)/2);l.textContent="必要な部分";
      SV.msg(el,`必要な鏡の長さ ＝ 身長の<b>半分</b>。<br>スライダーで鏡から離れても、<b>長さは変わらない</b>！`)};
    r.addEventListener("input",draw);draw();
  }
};
SIMS.sc12_diffuse = {
  title:"なめらかな面と、でこぼこの面",
  html:`<svg viewBox="0 0 360 160" role="img" aria-label="正反射と乱反射"><g class="g"></g></svg>
  <div class="simctl"><button data-d2="0" class="on">🪞 鏡（なめらか）</button><button data-d2="1">📄 紙（でこぼこ）</button></div>
  <p class="simmsg"></p>`,
  init(el){
    const draw=k=>{let h="";
      if(!k){h+=`<rect x="20" y="130" width="320" height="12" fill="#9cc7ef"/>`;[90,140,190].forEach(x=>{h+=`<line x1="${x-60}" y1="20" x2="${x}" y2="130" stroke="#e5533c" stroke-width="2.5"/><line x1="${x}" y1="130" x2="${x+60}" y2="20" stroke="#e5533c" stroke-width="2.5"/>`})}
      else{h+=`<path d="M20 135 ${Array.from({length:16},(_,i)=>`L${30+i*20} ${i%2?126:138}`).join(" ")} L340 135 L340 150 L20 150Z" fill="#e8dcc0"/>`;[90,140,190].forEach((x,i)=>{h+=`<line x1="${x-60}" y1="20" x2="${x}" y2="132" stroke="#e5533c" stroke-width="2.5"/>`;[-50,20,70,-10].forEach((dx,j)=>{const a=[[-70,30],[40,10],[90,40],[-20,0]][(i+j)%4];h+=`<line x1="${x}" y1="132" x2="${x+a[0]}" y2="${a[1]+20}" stroke="#e5533c" stroke-width="1.8" opacity=".8"/>`})})}
      SV.q(el,".g").innerHTML=h;SV.msg(el,k?"<b>乱反射</b>：光がいろいろな方向にはね返る → <b>どの方向からでも見える</b>！":"<b>正反射</b>：光がそろって同じ方向にはね返る → 決まった方向からしか光が届かない。");SV.qa(el,"[data-d2]").forEach(b=>b.classList.toggle("on",+b.dataset.d2===k))};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-d2]");if(b)draw(+b.dataset.d2)});draw(0);
  }
};
