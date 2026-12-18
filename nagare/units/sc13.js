/* ================= SC13 光の屈折 ================= */
Object.assign(TERMS,{
  "光の屈折": {r:"ひかりのくっせつ", c:"しくみ", d:"光が、空気から水やガラスなど、ちがう物質にななめに進むとき、境目で折れ曲がること。物質によって光の進む速さがちがうために起こる。", rel:["屈折角","全反射"]},
  "屈折角": {r:"くっせつかく", c:"語句", d:"折れ曲がって進む光と、法線とのあいだの角度。", tip:"空気→水・ガラス：入射角＞屈折角。水・ガラス→空気：入射角＜屈折角。「空気側の角がいつも大きい」。"},
  "屈折率": {r:"くっせつりつ", c:"語句", d:"光がその物質の中でどれだけおそく進むか（どれだけ曲がりやすいか）を表す数。真空は1、水は約1.33、ガラスは約1.5、ダイヤモンドは約2.4。"},
  "全反射": {r:"ぜんはんしゃ", c:"しくみ", d:"水やガラスの中から空気へ光が進むとき、入射角がある角度（臨界角）より大きいと、光が空気中に出られず、すべて反射すること。", tip:"全反射は「水・ガラス → 空気」のときだけ起こる。空気→水では起こらない。", rel:["臨界角","光ファイバー"]},
  "臨界角": {r:"りんかいかく", c:"語句", d:"全反射が起こりはじめる境目の入射角。水から空気へ出るときは約49°。"},
  "光ファイバー": {r:"ひかりふぁいばー", c:"語句", d:"中心のコア（屈折率が大きい）と、まわりのクラッド（屈折率が小さい）でできた細いガラスなどの線。光が境目で全反射をくり返して、遠くまで伝わる。インターネットの通信や胃カメラ（内視鏡）に使われる。", rel:["全反射"]}
});

UNITS.push({
  id:"SC13", no:13, short:"光の屈折", title:"光の屈折", field:"光と熱", lv:3,
  catch:"コップの水に入れたストローが折れて見える。プールの底が浅く見える。これは光が水の境目で曲がるからです。光の曲がり方のきまりと、インターネットを支える全反射のしくみを見ていきましょう。",
  flowSteps:["屈折とは","空気→水・水→空気","全反射","光ファイバー","身近な屈折"],
  flow:[
    {h:"① 光の屈折 ～空気側の角が大きい～",
     p:["光が、空気から水やガラスへななめに進むとき、境目で折れ曲がります。これを[[光の屈折]]といいます。光の進む速さが、物質によってちがうために起こります。",
        "折れ曲がった光と法線との角度を[[屈折角]]といいます。空気から水やガラスに入るときは、入射角より屈折角が小さくなります。",
        "ホースから出る水で考えてみましょう。ホースをななめに向けて水を出すと、水はホースの向きにそって進みます。このとき、ホースの口を「空気と水の境目」だと考えてください。光が、速く進む空気から、おそく進む水やガラスに入るとき、入射角は屈折角より大きくなります。",
        "反対に、水やガラスから空気に出るときは、入射角より屈折角が大きくなります。どちらの場合も「空気側の角が大きい」と覚えましょう。"],
     img:"img/sc13_hose.webp", imgAlt:"ホースから出る水で考える光の屈折。空気→水：入射角＞屈折角、水→空気：入射角＜屈折角。【暗記】空気は大きい",
     sim:"sc13_refract",
     point:"空気 → 水・ガラス：入射角 ＞ 屈折角。水・ガラス → 空気：入射角 ＜ 屈折角。合言葉は「空気側の角が大きい」！",
     exam:"光の進む道すじを選ぶ図の問題がよく出る。法線をかいて、空気側の角が大きいほうを選ぼう。"},
    {h:"② 全反射",
     p:["水やガラスの中から空気へ光が進むとき、入射角をだんだん大きくしていくと、屈折角はもっと大きくなっていきます。",
        "入射角がある角度をこえると、光は空気中に出られなくなり、すべて境目で反射します。これを[[全反射]]といいます。全反射が起こりはじめる入射角を[[臨界角]]といいます。水から空気へのときは約49°です。",
        "全反射は、水やガラスから空気へ進むときだけ起こります。空気から水へ進むときには起こりません。"],
     sim:"sc13_total",
     point:"全反射の条件：①水・ガラス → 空気へ進む ②入射角が臨界角より大きい。",
     exam:"「全反射が起こるのは？」→ 水（ガラス）から空気へ、入射角が臨界角をこえたとき。"},
    {h:"③ 光ファイバー",
     p:["全反射を利用したのが[[光ファイバー]]です。中心のコアは屈折率が大きく、まわりのクラッドは屈折率が小さくなっています。",
        "光は、コアとクラッドの境目で全反射をくり返しながら、外にもれずに遠くまで進みます。インターネットの光通信や、体の中を見る内視鏡（胃カメラ）に使われています。"],
     sim:"sc13_fiber",
     point:"光ファイバー：コア（屈折率 大）とクラッド（屈折率 小）の境目で全反射をくり返す。",
     exam:"「光ファイバーで光が伝わるしくみは？」→ 全反射。乱反射や屈折とまちがえない。"},
    {h:"④ 身近な屈折",
     p:["水の中の物は、実際より浅いところにあるように見えます。水の中から来た光が、水面で屈折して目に届くからです。ストローが折れて見えたり、プールが浅く見えたりするのはこのためです。",
        "厚いガラス板に光をななめに入れると、光はガラスの中で曲がりますが、出てくる光は入る光と平行になります。ただし、少し横にずれます。"],
     sim:"sc13_coin",
     point:"水の中の物は浮き上がって（浅く）見える。平行なガラス板を通った光は、入る光と平行（横にずれる）。",
     exam:"「コップの底のコインが、水を入れると見えるようになる理由は？」→ 光が水面で屈折するから。"}
  ],
  quiz:[
    {q:"光が空気から水にななめに入るとき、境目で折れ曲がることを何というか。",c:["光の屈折","光の反射","乱反射","全反射"],e:"屈折という。"},
    {q:"光が空気から水へななめに進むとき、入射角と屈折角の関係はどれか。",c:["入射角 ＞ 屈折角","入射角 ＜ 屈折角","入射角 ＝ 屈折角","決まっていない"],e:"空気側（入射角）が大きい。"},
    {q:"光がガラスから空気へななめに進むとき、入射角と屈折角の関係はどれか。",c:["入射角 ＜ 屈折角","入射角 ＞ 屈折角","入射角 ＝ 屈折角","屈折角は0°"],e:"空気側（屈折角）が大きい。"},
    {q:"水の中から空気へ光が進むとき、入射角が大きいと、光がすべて反射することを何というか。",c:["全反射","乱反射","正反射","分散"],e:"全反射。"},
    {q:"全反射が起こりはじめる入射角を何というか。",c:["臨界角","屈折角","反射角","視角"],e:"水→空気では約49°。"},
    {q:"全反射を利用して、光を遠くまで伝えるものはどれか。",c:["光ファイバー","凸レンズ","プリズム","平面鏡"],e:"通信や内視鏡に使われる。"},
    {q:"光ファイバーのコアとクラッドの屈折率の関係として正しいものはどれか。",c:["コアのほうが大きい","クラッドのほうが大きい","同じ","どちらも0"],e:"屈折率が大きい側から小さい側へ進むときに全反射が起こる。"},
    {q:"プールの底が、実際より浅く見える理由はどれか。",c:["光が水面で屈折するから","光が水面で全反射するから","光が水にすいこまれるから","光が水の中で直進しないから"],e:"屈折で浮き上がって見える。"},
    {q:"厚い平行なガラス板に光をななめに入れたとき、出てくる光はどうなるか。",c:["入る光と平行だが、横にずれる","入る光とまったく同じ位置から出る","入る光と直角の向きに出る","ガラスの中で全反射して出てこない"],e:"平行で横にずれる。"},
    {q:"全反射が起こる条件として正しいものはどれか。",c:["水やガラスから空気へ進み、入射角が臨界角より大きいとき","空気から水へ進み、入射角が大きいとき","入射角が0°のとき","空気から空気へ進むとき"],e:"屈折率の大きいほうから小さいほうへ進むときだけ。",t:"n"},
    {q:"光の屈折についての説明として正しいものはどれか。",c:["物質によって光の進む速さがちがうために起こる","光が鏡で反射するために起こる","光が熱に変わるために起こる","空気中だけで起こる現象である"],e:"速さのちがいで曲がる。",t:"n"},
    {q:"光ファイバーについての説明として正しいものはどれか。",c:["コアとクラッドの境目で全反射をくり返して光が進む","コアの中で乱反射をくり返して光が進む","クラッドの屈折率をコアより大きくしてある","光を屈折させて外に広げるための線である"],e:"全反射。コアの屈折率が大きい。",t:"n"}
  ]
});

/* ---------- さわれる図解 ---------- */
SIMS.sc13_refract = {
  title:"光の入り方を変えてみよう",
  html:`<svg viewBox="0 0 360 220" role="img" aria-label="光の屈折の図"><rect class="top" x="20" y="10" width="320" height="100" fill="var(--paper)"/><rect class="bot" x="20" y="110" width="320" height="100" fill="#cfe3f7"/>
    <text class="tl" x="30" y="28" font-size="12" fill="var(--sub)"></text><text class="bl" x="30" y="200" font-size="12" fill="#4a7fae"></text>
    <line x1="180" y1="10" x2="180" y2="210" stroke="var(--sub)" stroke-dasharray="5 4"/><line class="in" x2="180" y2="110" stroke="#e5533c" stroke-width="4"/><line class="out" x1="180" y1="110" stroke="#e5533c" stroke-width="4"/>
    <text class="t1" font-size="12" fill="#3d6fd6"></text><text class="t2" font-size="12" fill="#2f9e44"></text></svg>
  <div class="simctl"><button data-dir="0" class="on">空気 → 水</button><button data-dir="1">水 → 空気</button></div>
  <div class="simctl"><input type="range" min="5" max="75" value="40" aria-label="入射角" style="width:80%"></div>
  <p class="simmsg"></p>`,
  init(el){
    const r=SV.q(el,"input"),n=1.33,L=95;let dir=0;
    const draw=()=>{const d=+r.value,a=d*Math.PI/180;const sinb=dir?Math.sin(a)*n:Math.sin(a)/n;
      SV.q(el,".top").setAttribute("fill",dir?"#cfe3f7":"var(--paper)");SV.q(el,".bot").setAttribute("fill",dir?"var(--paper)":"#cfe3f7");
      SV.q(el,".tl").textContent=dir?"水":"空気";SV.q(el,".bl").textContent=dir?"空気":"水";
      const i=SV.q(el,".in"),o=SV.q(el,".out");i.setAttribute("x1",180-L*Math.sin(a));i.setAttribute("y1",110-L*Math.cos(a));
      let m;if(sinb>=1){o.setAttribute("x2",180+L*Math.sin(a));o.setAttribute("y2",110-L*Math.cos(a));m=`入射角 <b>${d}°</b> → 空気に出られず、<b>全反射</b>！（臨界角 約49°をこえた）`;SV.q(el,".t2").textContent="全反射"}
      else{const b=Math.asin(sinb),bd=Math.round(b*180/Math.PI);o.setAttribute("x2",180+L*Math.sin(b));o.setAttribute("y2",110+L*Math.cos(b));SV.q(el,".t2").textContent=`屈折角${bd}°`;
        m=`入射角 <b>${d}°</b>　屈折角 <b>${bd}°</b>　→ ${dir?"入射角 ＜ 屈折角":"入射角 ＞ 屈折角"}<br>空気側の角が大きい！`}
      const t1=SV.q(el,".t1");t1.setAttribute("x",120);t1.setAttribute("y",60);t1.textContent=`入射角${d}°`;const t2=SV.q(el,".t2");t2.setAttribute("x",190);t2.setAttribute("y",sinb>=1?60:170);
      SV.msg(el,m)};
    r.addEventListener("input",draw);
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-dir]");if(!b)return;dir=+b.dataset.dir;SV.qa(el,"[data-dir]").forEach(x=>x.classList.toggle("on",x===b));draw()});draw();
  }
};
SIMS.sc13_total = {
  title:"水の中から光を出してみよう",
  html:`<svg viewBox="0 0 360 200" role="img" aria-label="全反射の図"><rect x="20" y="10" width="320" height="90" fill="var(--paper)"/><rect x="20" y="100" width="320" height="90" fill="#cfe3f7"/><text x="30" y="28" font-size="12" fill="var(--sub)">空気</text><text x="30" y="182" font-size="12" fill="#4a7fae">水</text>
    <text x="80" y="185" font-size="18">💡</text><g class="rays"></g></svg>
  <div class="simctl"><input type="range" min="0" max="80" value="20" aria-label="入射角" style="width:80%"></div>
  <p class="simmsg"></p>`,
  init(el){
    const r=SV.q(el,"input"),n=1.33,sx=95,sy=180;
    const draw=()=>{const d=+r.value,a=d*Math.PI/180,hx=sx+(sy-100)*Math.tan(a),s=Math.sin(a)*n;let h=`<line x1="${sx}" y1="${sy}" x2="${hx}" y2="100" stroke="#e5533c" stroke-width="3"/><line x1="${hx}" y1="40" x2="${hx}" y2="170" stroke="var(--sub)" stroke-dasharray="4 4"/>`;
      const refl=Math.min(1,s>=1?1:0.1+0.9*Math.pow(s,6));
      h+=`<line x1="${hx}" y1="100" x2="${hx+80*Math.sin(a)}" y2="${100+80*Math.cos(a)}" stroke="#e5533c" stroke-width="3" opacity="${refl}"/>`;
      if(s<1){const b=Math.asin(s);h+=`<line x1="${hx}" y1="100" x2="${hx+80*Math.sin(b)}" y2="${100-80*Math.cos(b)}" stroke="#e5533c" stroke-width="3" opacity="${1-refl*0.8}"/>`}
      SV.q(el,".rays").innerHTML=h;
      SV.msg(el,s>=1?`入射角 <b>${d}°</b>：光は空気に出られず、<b>すべて反射</b>＝<b>全反射</b>！`:`入射角 <b>${d}°</b>：光の多くは空気中へ<b>屈折</b>して出ていく。${d>=40?"<br>もう少しで臨界角（約49°）！":""}`)};
    r.addEventListener("input",draw);draw();
  }
};
SIMS.sc13_fiber = {
  title:"光ファイバーの中の光",
  html:`<svg viewBox="0 0 360 120" role="img" aria-label="光ファイバーの中で全反射する光"><rect x="10" y="20" width="340" height="80" rx="10" fill="#e6eef6"/><rect x="10" y="38" width="340" height="44" fill="#bcd6f0"/><text x="16" y="16" font-size="11" fill="var(--sub)">クラッド（屈折率 小）</text><text x="200" y="64" font-size="11" fill="#4a7fae">コア（屈折率 大）</text>
    <polyline points="10,60 40,38 90,82 140,38 190,82 240,38 290,82 340,38" fill="none" stroke="#e5533c" stroke-width="2.5" stroke-dasharray="400" stroke-dashoffset="400"><animate attributeName="stroke-dashoffset" from="400" to="0" dur="2.4s" repeatCount="indefinite"/></polyline></svg>
  <p class="simmsg">光は、コアとクラッドの境目で<b>全反射</b>をくり返して、外にもれずに進む。<br>インターネットの光通信・胃カメラ（内視鏡）に利用。</p>`,
  init(el){}
};
SIMS.sc13_coin = {
  title:"コップに水を入れると…",
  html:`<svg viewBox="0 0 360 190" role="img" aria-label="コップの底のコインが浮き上がって見える図"><path d="M120 40 L130 170 L230 170 L240 40" fill="none" stroke="var(--sub)" stroke-width="3"/><rect class="w" x="123" y="170" width="114" height="0" fill="#cfe3f7" opacity=".9"/>
    <circle cx="140" cy="164" r="7" fill="#b87333"/><circle class="ghost" cx="140" cy="112" r="7" fill="#b87333" opacity="0"/><text x="257" y="31" font-size="20">👁️</text><g class="ray"></g></svg>
  <div class="simctl"><button data-wt="0" class="on">水なし</button><button data-wt="1">💧 水を入れる</button></div>
  <p class="simmsg"></p>`,
  init(el){
    const draw=w=>{const wt=SV.q(el,".w");wt.setAttribute("y",w?45:170);wt.setAttribute("height",w?125:0);SV.q(el,".ghost").setAttribute("opacity",w?".55":"0");
      SV.q(el,".ray").innerHTML=w?`<polyline points="140,164 230,45 257,25" fill="none" stroke="#e5533c" stroke-width="2.5"/><line x1="230" y1="45" x2="140" y2="112" stroke="#e5533c" stroke-dasharray="4 4" opacity=".7"/>`:`<line x1="140" y1="164" x2="239" y2="47" stroke="#e5533c" stroke-width="2.5"/><line x1="239" y1="47" x2="257" y2="25" stroke="#e5533c" stroke-dasharray="3 3" opacity=".4"/><text x="244" y="52" font-size="14">✖</text>`;
      SV.msg(el,w?"光が水面で<b>屈折</b>して、コップのふちをこえて目に届く → コインが<b>浮き上がって</b>見える！":"コインからの光はコップのかべにさえぎられて、目に届かない。");SV.qa(el,"[data-wt]").forEach(b=>b.classList.toggle("on",+b.dataset.wt===w))};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-wt]");if(b)draw(+b.dataset.wt)});draw(0);
  }
};
