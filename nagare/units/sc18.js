/* ================= SC18 火山と地震 ================= */
Object.assign(TERMS,{
  "プレート": {r:"ぷれーと", c:"語句", d:"地球の表面をおおう、十数枚の厚い岩の板。1年に数cmずつ動いていて、火山や地震の原因になる。", rel:["海溝"]},
  "海溝": {r:"かいこう", c:"語句", d:"海洋プレートが大陸プレートの下にしずみこむところにできる、海底の深いみぞ。浅めのものをトラフという。例：日本海溝、南海トラフ。"},
  "マグマ": {r:"まぐま", c:"物質", d:"地下で岩石がとけてできた、どろどろの物質。地表に出たものを溶岩という。"},
  "マグマだまり": {r:"まぐまだまり", c:"語句", d:"地下でマグマがたまっている場所。"},
  "火山フロント": {r:"かざんふろんと", c:"語句", d:"火山が帯のように並ぶ列の、海溝側のはし。しずみこんだプレートが深さ約100〜150kmに達した真上にできる。ここより海溝側には火山がない。"},
  "粘性": {r:"ねんせい", c:"語句", d:"ねばりけ。マグマの粘性は、二酸化ケイ素（SiO₂）が多いほど大きい。", tip:"粘性大→急な形・激しい噴火・白っぽい。粘性小→なだらか・おだやか・黒っぽい。"},
  "鐘状火山": {r:"しょうじょうかざん", c:"語句", d:"ねばりけが大きいマグマでできる、つりがねのような急な形の火山。激しい噴火。例：昭和新山・有珠山。"},
  "成層火山": {r:"せいそうかざん", c:"語句", d:"溶岩と火山灰が交互に重なってできた、円すい形の火山。例：富士山・浅間山。"},
  "盾状火山": {r:"たてじょうかざん", c:"語句", d:"ねばりけが小さいマグマでできる、なだらかな形の火山。おだやかな噴火。例：マウナロア（ハワイ）。"},
  "震源": {r:"しんげん", c:"語句", d:"地震が起こった地下の場所。真上の地表の点を震央という。"},
  "断層": {r:"だんそう", c:"しくみ", d:"地層や岩石に大きな力がかかって、割れてずれたもの。正断層・逆断層・横ずれ断層がある。", tip:"引く力→正断層、おす力→逆断層。"},
  "褶曲": {r:"しゅうきょく", c:"しくみ", d:"地層が両側からおされて、割れずに波のように曲がったもの。"},
  "P波": {r:"ぴーは", c:"語句", d:"速く伝わる地震波（縦波）。小さなゆれ（初期微動）を起こす。固体・液体・気体を伝わる。", rel:["S波","初期微動継続時間"]},
  "S波": {r:"えすは", c:"語句", d:"おそく伝わる地震波（横波）。大きなゆれ（主要動）を起こす。固体しか伝わらない。", rel:["P波"]},
  "初期微動継続時間": {r:"しょきびどうけいぞくじかん", c:"語句", d:"P波が着いてからS波が着くまでの時間（小さなゆれが続く時間）。震源から遠いほど長い。"},
  "マグニチュード": {r:"まぐにちゅーど", c:"語句", d:"地震そのもののエネルギーの大きさ（規模）。1つの地震に1つ。1大きいとエネルギーは約32倍、2大きいと約1000倍。", rel:["震度"]},
  "震度": {r:"しんど", c:"語句", d:"それぞれの場所でのゆれの強さ。0〜7の10段階（5と6は弱・強に分かれる）。震源からの距離や地盤で変わる。", rel:["マグニチュード"]},
  "液状化現象": {r:"えきじょうかげんしょう", c:"しくみ", d:"地震のゆれで、地下水を多くふくむ砂の地盤が、液体のようになる現象。建物がかたむき、マンホールがうき上がる。うめ立て地や川ぞいで起こりやすい。"},
  "ハザードマップ": {r:"はざーどまっぷ", c:"語句", d:"災害が起きたときに予想される被害の範囲や、避難場所・避難経路を示した地図。"}
});

UNITS.push({
  id:"SC18", no:18, short:"火山と地震", title:"火山と地震", field:"宇宙・地球", lv:3,
  catch:"日本は、世界でも火山と地震がとても多い国です。その原因は、足もとの大地をつくる「プレート」の動き。しくみを知ることは、自分や家族の命を守ることにもつながります。",
  flowSteps:["プレート","火山のしくみ","火山の形","地震と断層","P波とS波","規模・震度・液状化"],
  flow:[
    {h:"① プレートと日本列島",
     talk:[["S","どうして日本は、地震や火山が多いの？"],["T","日本は4枚のプレートがぶつかり合う場所にあるからよ。プレートの動きが、地震と火山の両方の原因なの！"]],
     p:["地球の表面は、十数枚の厚い岩の板でおおわれています。これを[[プレート]]といい、1年に数cmずつ動いています。",
        "プレートには、大陸の下にある軽い大陸プレートと、海の下にある重い海洋プレートがあります。2つがぶつかると、重い海洋プレートが大陸プレートの下にしずみこみます。しずみこむところにできる深いみぞを[[海溝]]やトラフといいます。",
        "日本列島は、ユーラシアプレートと北米プレートという大陸プレートの上にあります。その下に、太平洋プレートとフィリピン海プレートという海洋プレートがしずみこんでいます。"],
     sim:"sc18_plate",
     point:"日本付近の4枚：ユーラシア・北米（大陸）、太平洋・フィリピン海（海洋）。太平洋プレート→日本海溝、フィリピン海プレート→南海トラフ。",
     exam:"「南海トラフでしずみこんでいるプレートは？」→ フィリピン海プレート。"},
    {h:"② 火山ができるしくみ",
     p:["海洋プレートがしずみこむと、プレートにふくまれる水が、まわりの岩石に加わります。水が加わると岩石がとけやすくなり、[[マグマ]]ができます。",
        "マグマはまわりの岩石より軽いので、上がってきて地下にたまります。これを[[マグマだまり]]といい、ここから地表にふき出したものが火山です。",
        "マグマは、しずみこんだプレートが深さ約100〜150kmに達したあたりの真上でできやすくなります。火山が並ぶ列の、海溝側のはしを[[火山フロント]]といいます。火山フロントより海溝側には、火山はありません。"],
     sim:"sc18_front",
     point:"しずみこむプレートの水 → 岩石がとけてマグマ。深さ約100〜150kmの真上に火山フロント。火山フロントより海溝側に火山はない。",
     exam:"「火山フロントは、プレートが深さ何kmに達した真上？」→ 約100〜150km。"},
    {h:"③ 火山の形とマグマのねばりけ",
     p:["火山の形は、マグマの[[粘性]]、つまりねばりけで決まります。ねばりけを決めるのは、ガラスの原料でもある二酸化ケイ素の量です。二酸化ケイ素が多いほど、ねばりけが大きくなります。",
        "ねばりけが大きいマグマは流れにくく、ガスがぬけにくいので、激しく爆発します。急な形の[[鐘状火山]]になり、岩石は白っぽくなります。例は昭和新山や有珠山です。",
        "ねばりけが小さいマグマはさらさら流れ、おだやかに噴火します。なだらかな[[盾状火山]]になり、岩石は黒っぽくなります。例はハワイのマウナロアです。",
        "その中間が、富士山のような円すい形の[[成層火山]]です。"],
     sim:"sc18_visc",
     point:"ねばりけ大（二酸化ケイ素多い）→ 鐘状・激しい噴火・白っぽい。中間 → 成層火山（富士山）。ねばりけ小 → 盾状・おだやか・黒っぽい。",
     exam:"「マグマのねばりけが大きいと、火山の形は？」→ 傾斜が急な形になる。"},
    {h:"④ 地震のしくみと断層",
     p:["プレートが動くと、地下の岩石に長い年月をかけて力がたまります。その力にたえきれなくなって、岩石が急にこわれてずれると、地震が起こります。",
        "地震が起こった地下の場所を[[震源]]、その真上の地表の点を震央といいます。",
        "地層に力がかかって割れずに曲がったものを[[褶曲]]、割れてずれたものを[[断層]]といいます。両側から引っぱる力でできるのが正断層、両側からおす力でできるのが逆断層、横にずれるのが横ずれ断層です。"],
     sim:"sc18_fault",
     point:"震源＝地下の場所、震央＝その真上の地表。引く力→正断層、おす力→逆断層、横にずれる→横ずれ断層。曲がるだけ→褶曲。",
     exam:"断層の図を見て「正断層・逆断層」を答える問題が出る。"},
    {h:"⑤ P波とS波",
     p:["地震が起こると、震源から地震波が伝わります。地震波には、速い[[P波]]と、おそい[[S波]]があります。",
        "P波は縦波で、先に着いて小さなゆれ（初期微動）を起こします。S波は横波で、あとから着いて大きなゆれ（主要動）を起こします。S波は固体しか伝わりません。",
        "P波が着いてからS波が着くまでの時間を[[初期微動継続時間]]といいます。震源から遠いほど、この時間は長くなります。"],
     sim:"sc18_wave",
     point:"P波＝速い・縦波・初期微動。S波＝おそい・横波・主要動・固体だけ伝わる。初期微動継続時間は震源から遠いほど長い。",
     exam:"「初期微動を起こす地震波は？」→ P波。「初期微動継続時間が長いのは？」→ 震源から遠い地点。"},
    {h:"⑥ マグニチュード・震度・液状化",
     p:["[[マグニチュード]]は、地震そのもののエネルギーの大きさです。1つの地震に1つの値です。マグニチュードが1大きいとエネルギーは約32倍、2大きいと約1000倍になります。",
        "[[震度]]は、それぞれの場所でのゆれの強さです。0から7までの10段階で、震源からの距離や地盤によって、場所ごとにちがいます。",
        "地下水を多くふくむ砂の地盤では、ゆれによって地面が液体のようになることがあります。これを[[液状化現象]]といい、うめ立て地や川ぞいで起こりやすくなります。",
        "災害のときに予想される被害や、避難場所を示した地図を[[ハザードマップ]]といいます。ふだんから自分の地域のものを見ておきましょう。"],
     sim:"sc18_mag",
     point:"マグニチュード＝規模（1つの地震に1つ）。1大きいと約32倍、2大きいと約1000倍。震度＝場所ごとのゆれ（10段階）。液状化＝砂の地盤＋地下水。",
     exam:"「マグニチュード9.0は7.0の約何倍のエネルギー？」→ 約1000倍。"}
  ],
  quiz:[
    {q:"日本列島の下にしずみこんでいる海洋プレートの組み合わせはどれか。",c:["太平洋プレート・フィリピン海プレート","ユーラシアプレート・北米プレート","太平洋プレート・ユーラシアプレート","北米プレート・フィリピン海プレート"],e:"ユーラシア・北米は大陸プレート。"},
    {q:"南海トラフでしずみこんでいるプレートはどれか。",c:["フィリピン海プレート","太平洋プレート","北米プレート","ユーラシアプレート"],e:"日本海溝は太平洋プレート。"},
    {q:"マグマが地下にたまっている場所を何というか。",c:["マグマだまり","震源","海溝","カルデラ"],e:"ここから地表へふき出す。"},
    {q:"火山フロントは、しずみこんだプレートが深さ約何kmに達した真上にできるか。",c:["約100〜150km","約10〜20km","約50km","約500km"],e:"海溝側には火山がない。"},
    {q:"富士山のような円すい形の火山を何というか。",c:["成層火山","鐘状火山","盾状火山","カルデラ"],e:"溶岩と火山灰が重なる。"},
    {q:"マグマのねばりけが大きいときの特ちょうとして正しいものはどれか。",c:["激しい噴火で、急な形の火山になる","おだやかな噴火で、なだらかな火山になる","溶岩が黒っぽくなる","噴火は起こらない"],e:"二酸化ケイ素が多い。白っぽい。"},
    {q:"両側から引っぱる力がはたらいてできる断層はどれか。",c:["正断層","逆断層","横ずれ断層","褶曲"],e:"おす力なら逆断層。"},
    {q:"地震で初期微動を起こす地震波はどれか。",c:["P波","S波","表面波","電波"],e:"速い縦波。"},
    {q:"S波について正しいものはどれか。",c:["横波で、固体しか伝わらない","縦波で、もっとも速い","液体の中だけを伝わる","初期微動を起こす"],e:"主要動を起こす。"},
    {q:"初期微動継続時間について正しいものはどれか。",c:["震源から遠いほど長い","震源に近いほど長い","どこでも同じ","マグニチュードだけで決まる"],e:"P波とS波の差が広がる。"},
    {q:"マグニチュードと震度の説明として正しいものはどれか。",c:["マグニチュードは地震の規模、震度は場所ごとのゆれの強さ","マグニチュードは場所ごとのゆれ、震度は地震の規模","どちらも場所ごとに変わる","どちらも1つの地震に1つだけ"],e:"震度は場所で変わる。"},
    {q:"マグニチュード9.0の地震のエネルギーは、7.0の約何倍か。",c:["約1000倍","約2倍","約32倍","約100万倍"],e:"32×32≒1000。",t:"n"},
    {q:"液状化現象が起こりやすい場所として、もっとも適当なものはどれか。",c:["地下水を多くふくむ砂の地盤のうめ立て地","かたい岩盤の山の上","乾いた高台の粘土の地盤","地下水の少ない岩石の地盤"],e:"砂＋地下水＋強いゆれ。",t:"n"},
    {q:"日本に火山が多い理由として、もっとも適当なものはどれか。",c:["海洋プレートがしずみこみ、水が加わって岩石がとけ、マグマができるから","大陸プレートが海洋プレートの下にしずみこむから","太陽の熱で地下の岩石がとけるから","海水が地下でふっとうするから"],e:"重い海洋プレートがしずみこむ。",t:"n"},
    {q:"自然災害で予想される被害の範囲や避難場所などを示した地図を何というか。",c:["ハザードマップ","天気図","地形図","震度分布図"],e:"ふだんから確認しておく。",t:"n"}
  ]
});

SIMS.sc18_plate = {
  title:"日本のまわりのプレートをタップしよう",
  html:`<svg viewBox="0 0 360 230" role="img" aria-label="日本付近のプレート"><polygon class="p0" points="0,0 180,0 180,110 230,140 140,180 120,230 0,230" fill="#e8d7b9"/><polygon class="p1" points="180,0 360,0 360,40 290,130 230,140 180,110" fill="#d6c8e8"/>
    <polygon class="p2" points="290,130 360,40 360,230 300,230" fill="#bfdaf2"/><polygon class="p3" points="120,230 140,180 230,140 290,130 300,230" fill="#c9e7c9"/>
    <path d="M150,170 Q200,150 230,110 Q250,70 250,30" fill="none" stroke="#7a7a7a" stroke-width="10" stroke-linecap="round"/>
    <path d="M290,130 L360,40" fill="none" stroke="#2457a8" stroke-width="3" stroke-dasharray="7 4"/><path d="M140,180 L230,140 L290,130" fill="none" stroke="#2f7d32" stroke-width="3" stroke-dasharray="7 4"/>
    <g font-size="11"><text x="20" y="60">ユーラシア</text><text x="250" y="20">北米</text><text x="305" y="180">太平洋</text><text x="170" y="210">フィリピン海</text><text x="300" y="100" fill="#2457a8">日本海溝</text><text x="150" y="160" fill="#2f7d32">南海トラフ</text></g></svg>
  <div class="simctl" style="flex-wrap:wrap"><button data-pl="0">ユーラシア</button><button data-pl="1">北米</button><button data-pl="2">太平洋</button><button data-pl="3">フィリピン海</button></div>
  <p class="simmsg"></p>`,
  init(el){
    const L=[["ユーラシアプレート","大陸プレート","日本列島の西側がのっている。"],["北米プレート","大陸プレート","日本列島の東北側がのっている。"],["太平洋プレート","海洋プレート","東から<b>日本海溝</b>でしずみこむ。"],["フィリピン海プレート","海洋プレート","南から<b>南海トラフ</b>でしずみこむ。"]];
    SV.msg(el,"ボタンをタップしてみよう。（図は大まかなイメージ）");
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-pl]");if(!b)return;const i=+b.dataset.pl;SV.qa(el,"[data-pl]").forEach(x=>x.classList.toggle("on",x===b));
      [0,1,2,3].forEach(k=>{const p=SV.q(el,".p"+k);p.setAttribute("opacity",k===i?1:0.35)});SV.msg(el,`<b>${L[i][0]}</b>（${L[i][1]}）：${L[i][2]}`)});
  }
};

SIMS.sc18_front = {
  title:"どこでマグマができる？",
  html:`<svg viewBox="0 0 360 200" role="img" aria-label="プレートのしずみこみと火山フロント"><rect x="0" y="30" width="360" height="170" fill="#f1e3cc"/><rect x="0" y="20" width="120" height="10" fill="#9cc9ef"/><text x="10" y="16" font-size="11">海溝</text>
    <path d="M0,30 L120,30 L340,190" stroke="#2457a8" stroke-width="12" fill="none" opacity=".6"/><text x="140" y="80" font-size="11" fill="#2457a8">海洋プレート</text>
    <line x1="0" y1="96" x2="360" y2="96" stroke="var(--sub)" stroke-dasharray="3 3"/><text x="300" y="92" font-size="10" fill="var(--sub)">深さ100km</text><line x1="0" y1="129" x2="360" y2="129" stroke="var(--sub)" stroke-dasharray="3 3"/><text x="300" y="125" font-size="10" fill="var(--sub)">深さ150km</text>
    <line class="pl" y1="30" stroke="#e5533c" stroke-width="2"/><circle class="mg" r="0" fill="#e5533c" opacity=".8"/><path class="vo" fill="#8b5a2b"/><text class="dep" font-size="12" font-weight="700"></text></svg>
  <div class="simctl"><span style="font-size:13px">海溝側</span><input type="range" min="130" max="320" step="10" value="150" aria-label="場所" style="width:60%"><span style="font-size:13px">大陸側</span></div>
  <p class="simmsg"></p>`,
  init(el){
    const r=SV.q(el,"input");
    const draw=()=>{const x=+r.value,y=30+(x-120)*160/220,dep=Math.round((y-30)/0.66);
      const l=SV.q(el,".pl");l.setAttribute("x1",x);l.setAttribute("x2",x);l.setAttribute("y2",y);const ok=dep>=100&&dep<=150;
      const m=SV.q(el,".mg");m.setAttribute("cx",x);m.setAttribute("cy",y-14);m.setAttribute("r",ok?9:0);
      SV.q(el,".vo").setAttribute("d",ok?`M${x-18},30 L${x},8 L${x+18},30Z`:"");const t=SV.q(el,".dep");t.setAttribute("x",x+6);t.setAttribute("y",y+16);t.textContent=`深さ約${dep}km`;
      SV.msg(el,ok?"プレートが深さ<b>約100〜150km</b>に達した → 水が加わって岩石がとけ、<b>マグマ</b>ができる → 真上に<b>火山</b>！":dep<100?"まだ浅い → マグマができない → 火山はない（<b>火山フロントより海溝側</b>）。":"この深さでもマグマはできるが、火山が多く並ぶのは100〜150kmの真上あたり。")};
    r.addEventListener("input",draw);draw();
  }
};

SIMS.sc18_visc = {
  title:"マグマのねばりけを変えてみよう",
  html:`<svg viewBox="0 0 360 160" role="img" aria-label="マグマのねばりけと火山の形"><rect x="0" y="130" width="360" height="30" fill="#d9c6a5"/><path class="mt" stroke="#5a4632" stroke-width="2"/><g class="ex"></g><text class="nm" x="180" y="152" font-size="14" font-weight="700" text-anchor="middle"></text></svg>
  <div class="simctl"><span style="font-size:13px">さらさら</span><input type="range" min="0" max="2" value="1" aria-label="ねばりけ" style="width:55%"><span style="font-size:13px">ねばねば</span></div>
  <p class="simmsg"></p>`,
  init(el){
    const r=SV.q(el,"input");
    const T=[["M30,130 Q180,95 330,130Z","#3b3b3b","盾状火山","二酸化ケイ素が<b>少ない</b> → ねばりけ<b>小</b> → 溶岩がさらさら流れて、<b>なだらか</b>な形。おだやかな噴火。岩石は<b>黒っぽい</b>。例：マウナロア",""],
      ["M70,130 L170,40 L190,40 L290,130Z","#6e6258","成層火山","ねばりけ<b>中くらい</b> → 溶岩と火山灰が重なって<b>円すい形</b>。例：富士山・浅間山",""],
      ["M120,130 Q120,50 180,45 Q240,50 240,130Z","#d8d2c6","鐘状火山","二酸化ケイ素が<b>多い</b> → ねばりけ<b>大</b> → ガスがぬけにくく<b>激しく爆発</b>。急な形。岩石は<b>白っぽい</b>。例：昭和新山・有珠山",`<g fill="#9a8f84" opacity=".8"><circle cx="160" cy="25" r="10"/><circle cx="185" cy="15" r="13"/><circle cx="208" cy="27" r="9"/></g>`]];
    const draw=()=>{const t=T[+r.value];const m=SV.q(el,".mt");m.setAttribute("d",t[0]);m.setAttribute("fill",t[1]);SV.q(el,".nm").textContent=t[2];SV.q(el,".ex").innerHTML=t[4];SV.msg(el,t[3])};
    r.addEventListener("input",draw);draw();
  }
};

SIMS.sc18_fault = {
  title:"力の向きを選んで、断層を見よう",
  html:`<svg viewBox="0 0 360 170" role="img" aria-label="断層"><g class="fl"></g></svg>
  <div class="simctl"><button data-ft="0" class="on">引く力</button><button data-ft="1">おす力</button><button data-ft="2">横にずらす力</button></div>
  <p class="simmsg"></p>`,
  init(el){
    const S=`<g stroke="#8a6d3b" stroke-width="1" opacity=".6">`;
    const ar=(x1,x2,y)=>`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#e5533c" stroke-width="4" marker-end="url(#a18)"/>`;
    const def=`<defs><marker id="a18" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" fill="#e5533c"/></marker></defs>`;
    const F=[
      [def+`<polygon points="60,40 190,40 150,140 60,140" fill="#e8c98f"/><polygon points="200,60 310,60 310,160 160,160" fill="#d9b26f"/><line x1="195" y1="50" x2="155" y2="150" stroke="#5a4632" stroke-width="3"/>`+ar(55,15,90)+ar(315,350,110),"<b>正断層</b>：両側から<b>引っぱる</b>力 → 上側（右のブロック）が<b>ずり下がる</b>。"],
      [def+`<polygon points="60,60 190,60 150,160 60,160" fill="#e8c98f"/><polygon points="200,30 310,30 310,130 160,130" fill="#d9b26f"/><line x1="195" y1="40" x2="155" y2="150" stroke="#5a4632" stroke-width="3"/>`+ar(15,55,110)+ar(350,315,80),"<b>逆断層</b>：両側から<b>おす</b>力 → 上側（右のブロック）が<b>のし上がる</b>。"],
      [def+`<rect x="60" y="30" width="120" height="120" fill="#e8c98f"/><rect x="180" y="60" width="120" height="100" fill="#d9b26f"/><line x1="180" y1="20" x2="180" y2="165" stroke="#5a4632" stroke-width="3"/>`+`<line x1="120" y1="120" x2="120" y2="50" stroke="#e5533c" stroke-width="4" marker-end="url(#a18)"/><line x1="240" y1="80" x2="240" y2="150" stroke="#e5533c" stroke-width="4" marker-end="url(#a18)"/><text x="180" y="14" font-size="11" text-anchor="middle">上から見た図</text>`,"<b>横ずれ断層</b>：水平に逆向きの力 → <b>横に</b>ずれる。"]];
    const show=i=>{SV.q(el,".fl").innerHTML=F[i][0];SV.msg(el,F[i][1]+"<br>割れずに曲がるだけなら<b>褶曲</b>。")};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-ft]");if(!b)return;SV.qa(el,"[data-ft]").forEach(x=>x.classList.toggle("on",x===b));show(+b.dataset.ft)});show(0);
  }
};

SIMS.sc18_wave = {
  title:"震源からの距離を変えて、ゆれの記録を見よう",
  html:`<svg viewBox="0 0 360 140" role="img" aria-label="地震計の記録"><line x1="10" y1="70" x2="350" y2="70" stroke="var(--sub)"/><path class="sg" fill="none" stroke="#1d2b53" stroke-width="1.5"/>
    <line class="lp" y1="20" y2="120" stroke="#3d6fd6" stroke-dasharray="4 3"/><line class="ls" y1="20" y2="120" stroke="#e5533c" stroke-dasharray="4 3"/><text class="tp" y="16" font-size="11" fill="#3d6fd6">P波</text><text class="ts" y="16" font-size="11" fill="#e5533c">S波</text>
    <text x="10" y="134" font-size="10" fill="var(--sub)">地震発生 0秒</text><text x="350" y="134" font-size="10" fill="var(--sub)" text-anchor="end">100秒</text></svg>
  <div class="simctl"><span style="font-size:13px">近い</span><input type="range" min="30" max="300" step="10" value="100" aria-label="震源距離" style="width:60%"><span style="font-size:13px">遠い</span></div>
  <p class="simmsg"></p>`,
  init(el){
    const r=SV.q(el,"input"),X=s=>10+s*3.4;
    const draw=()=>{const d=+r.value,tp=d/7,ts=d/3.5;let p="M10,70";for(let s=0;s<=100;s+=0.5){const a=s<tp?0:s<ts?5:(s<ts+25?28*Math.exp(-(s-ts)/14):0);p+=` L${X(s).toFixed(1)},${(70+a*Math.sin(s*5)).toFixed(1)}`}
      SV.q(el,".sg").setAttribute("d",p);[["lp","tp",tp],["ls","ts",ts]].forEach(([l,t,v])=>{SV.q(el,"."+l).setAttribute("x1",X(v));SV.q(el,"."+l).setAttribute("x2",X(v));SV.q(el,"."+t).setAttribute("x",X(v)-8)});
      SV.msg(el,`震源から <b>${d}km</b>：P波 約${tp.toFixed(0)}秒後、S波 約${ts.toFixed(0)}秒後に到着。<br>初期微動継続時間 ＝ <b>約${(ts-tp).toFixed(0)}秒</b>（遠いほど長い）。`)};
    r.addEventListener("input",draw);draw();
  }
};

SIMS.sc18_mag = {
  title:"マグニチュードが大きくなると？",
  html:`<svg viewBox="0 0 360 150" role="img" aria-label="マグニチュードとエネルギー"><g class="bx"></g></svg>
  <div class="simctl"><span style="font-size:13px">M7.0</span><input type="range" min="0" max="2" step="1" value="1" aria-label="マグニチュード" style="width:55%"><span style="font-size:13px">M9.0</span></div>
  <p class="simmsg"></p>`,
  init(el){
    const r=SV.q(el,"input");
    const draw=()=>{const k=+r.value,n=[1,32,1000][k];const side=Math.sqrt(n)*4;
      SV.q(el,".bx").innerHTML=`<rect x="40" y="${120-4}" width="4" height="4" fill="#3d6fd6"/><text x="42" y="138" font-size="11" text-anchor="middle">M7.0</text><rect x="${200-side/2}" y="${120-side}" width="${side}" height="${side}" fill="#e5533c" opacity=".8"/><text x="200" y="138" font-size="11" text-anchor="middle">M${(7+k).toFixed(1)}（約${n}倍）</text>`;
      SV.msg(el,k===0?"同じ大きさ。":k===1?"マグニチュードが<b>1</b>大きい → エネルギーは<b>約32倍</b>。":"マグニチュードが<b>2</b>大きい → 32×32 ≒ <b>約1000倍</b>！")};
    r.addEventListener("input",draw);draw();
  }
};
