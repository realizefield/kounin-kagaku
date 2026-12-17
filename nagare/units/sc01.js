/* ================= SC01 金属の分類と性質 ================= */
Object.assign(TERMS,{
  "金属": {r:"きんぞく", c:"語句", d:"みがくと光り、電気や熱をよく通し、たたくと広がる性質をもつ物質。鉄・銅・アルミニウム・金・銀など。常温で液体の水銀以外は固体。", rel:["自由電子","金属光沢"]},
  "原子": {r:"げんし", c:"語句", d:"物質をつくっている、とても小さな粒。金属では原子がぎっしり規則正しく並んでいる。"},
  "自由電子": {r:"じゆうでんし", c:"しくみ", d:"金属の原子と原子の間を自由に動き回っている電子。金属の光沢・電気や熱の伝えやすさ・展性・延性は、すべて自由電子のはたらきによる。", tip:"「金属の性質は何のはたらき？」→答えはいつも「自由電子」。", rel:["金属結合","電気伝導性"]},
  "金属結合": {r:"きんぞくけつごう", c:"しくみ", d:"金属の原子どうしを、自由電子が共有してつなぎとめる結びつき。原子の位置が少しずれても結びつきが切れないので、金属はたたいても割れずに広がる。", rel:["自由電子"]},
  "金属光沢": {r:"きんぞくこうたく", c:"語句", d:"金属をみがいたときに出る、ピカッとした独特の輝き。自由電子が光をはね返すために生まれる。", rel:["自由電子"]},
  "展性": {r:"てんせい", c:"語句", d:"たたくと、うすく広がる性質。金は展性がとくに大きく、1万分の1mmほどの金箔にできる。", tip:"展性＝「展（ひろ）げる」＝たたいてうすく広がる。延性とセットで出る。", rel:["延性","金箔"]},
  "延性": {r:"えんせい", c:"語句", d:"引っぱると、細く長くのびる性質。針金や電線はこの性質を利用している。", tip:"延性＝「延（の）ばす」＝引っぱって細くのびる。", rel:["展性"]},
  "金箔": {r:"きんぱく", c:"物質", d:"金をたたいて、向こうがすけて見えるほどうすく広げたもの。金の展性が大きいことの代表例。"},
  "熱伝導性": {r:"ねつでんどうせい", c:"語句", d:"熱をよく伝える性質。なべやフライパンに金属が使われるのはこのため。"},
  "電気伝導性": {r:"でんきでんどうせい", c:"語句", d:"電気をよく通す性質。自由電子が流れることで電流が流れる。銀がもっとも電気を通しやすく、次が銅。電線にはおもに銅が使われる。", tip:"電気を通しやすい順：銀＞銅＞金＞アルミニウム。電線は値段とのバランスで銅。", rel:["自由電子","銅"]},
  "水銀": {r:"すいぎん", c:"物質", d:"常温（ふつうの温度）で液体の、ただ1つの金属。以前は温度計に使われていた。毒性があるので、今は使われることが少ない。"},
  "密度": {r:"みつど", c:"語句", d:"1cm³あたりの質量（g/cm³）。同じ体積で比べた「重さ」のこと。水は約1、アルミニウムは約2.7、鉄は約7.9、金は約19.3。"},
  "軽金属": {r:"けいきんぞく", c:"語句", d:"密度がおよそ4〜5g/cm³より小さい、軽い金属。アルミニウム・マグネシウム・チタンなど。乗り物を軽くするのに役立つ。", rel:["重金属","アルミニウム"]},
  "重金属": {r:"じゅうきんぞく", c:"語句", d:"密度がおよそ4〜5g/cm³より大きい、重い金属。鉄・銅・鉛・金・銀など。", rel:["軽金属"]},
  "貴金属": {r:"ききんぞく", c:"語句", d:"空気中で変化しにくく（さびにくく）、美しい輝きを長く保つ金属。金・銀・白金（プラチナ）など。量が少なく高価。", tip:"貴金属＝さびにくい・輝きが続く・高価。金・銀・白金の3つを覚えよう。", rel:["卑金属"]},
  "卑金属": {r:"ひきんぞく", c:"語句", d:"空気中の酸素や水と反応しやすい（さびやすい）金属。鉄・アルミニウム・亜鉛など、貴金属以外の多くの金属。", rel:["貴金属"]},
  "アルミニウム": {r:"あるみにうむ", c:"物質", d:"密度約2.7g/cm³の軽金属。1円玉・アルミ缶・飛行機の機体（合金）などに使われる。表面にできる酸化被膜のおかげで、さびが内部まで進みにくい。"},
  "銅": {r:"どう", c:"物質", d:"赤っぽい色の金属。銀の次に電気をよく通し、電線や10円玉（青銅）に使われる。"},
  "イオン化傾向": {r:"いおんかけいこう", c:"しくみ", d:"金属が水や酸の中で、電子を失って陽イオンになろうとする性質の強さ。大きい金属ほど反応しやすく、さびやすい。小さい金属ほど変化しにくい。", tip:"「貸そうかな まああてにすな ひどすぎる借金」＝K Ca Na Mg Al Zn Fe Ni Sn Pb（H₂）Cu Hg Ag Pt Au。", rel:["貴金属","卑金属"]},
  "陽イオン": {r:"ようイオン", c:"語句", d:"電子を失って、＋（プラス）の電気をおびた粒。金属は陽イオンになりやすい。"}
});

UNITS.push({
  id:"SC01", no:1, short:"金属の性質", title:"金属の分類と性質", field:"物質の科学（金属）", lv:1,
  catch:"スプーン、なべ、1円玉、電車のレール、スマホの配線……。身のまわりは[[金属]]であふれています。「金属はなぜ光るの？」「なぜ電気を通すの？」――答えはぜんぶ、目に見えない小さな粒にあります。",
  flowSteps:["金属の正体＝自由電子","5つの共通の性質","2つの分け方","イオン化傾向"],
  flow:[
    {h:"① 金属の正体 ～自由電子のはたらき～",
     talk:[["S","金属って、どうしてピカピカ光るの？"],["T","金属の中を動き回っている、小さな粒のおかげなの。いっしょに見てみよう！"]],
     p:["金属を細かく見ていくと、たくさんの[[原子]]がぎっしり並んでいます。原子と原子のすき間を、とても小さな電子が自由に動き回っています。この電子を[[自由電子]]といいます。",
        "自由電子が原子どうしをつなぎとめる結びつきを[[金属結合]]といいます。これから学ぶ金属の性質は、**すべて自由電子のはたらき**で生まれます。"],
     sim:"sc01_electron",
     point:"金属の性質（光る・電気や熱を通す・たたくと広がる）は、すべて[[自由電子]]のはたらき！",
     exam:"「金属が電気をよく通すのは何のはたらきか」→ 自由電子。原子核や中性子ではない。"},
    {h:"② 金属に共通する5つの性質",
     p:["自由電子のおかげで、金属には共通の性質があります。みがくとピカッと光る[[金属光沢]]、たたくとうすく広がる[[展性]]、引っぱると細くのびる[[延性]]です。",
        "さらに、熱をよく伝える[[熱伝導性]]、電気をよく通す[[電気伝導性]]もあります。電気をいちばん通しやすいのは銀で、次が[[銅]]です。電線には、値段が手ごろな銅が使われます。",
        "金属はふつう固体ですが、[[水銀]]だけは常温で液体です。"],
     sim:"sc01_props",
     point:"展性＝たたいて「広げる」（[[金箔]]）／延性＝引っぱって「延ばす」（針金・電線）。漢字で区別しよう。",
     exam:"展性と延性の入れかえ問題がよく出る。金箔は展性、電線・針金は延性。"},
    {h:"③ 金属の分類 ～2つの分け方～",
     p:["金属は、見方によって2通りに分けられます。1つめは重さ（[[密度]]）で分ける方法です。密度がおよそ4〜5g/cm³より小さいものを[[軽金属]]、大きいものを[[重金属]]といいます。",
        "[[アルミニウム]]やマグネシウム、チタンは軽金属です。鉄・銅・鉛・金は重金属です。",
        "2つめは、さびやすさで分ける方法です。金・銀・白金のように、さびにくく輝きが続く金属を[[貴金属]]、鉄やアルミニウムのように、さびやすい金属を[[卑金属]]といいます。"],
     sim:"sc01_sort",
     point:"重さで分ける→軽金属／重金属。さびやすさで分ける→卑金属／貴金属。アルミニウムは「軽金属」で「卑金属」。",
     exam:"「1円玉や飛行機に使われる軽金属は？」→ アルミニウム。「金・銀・白金をまとめて何という？」→ 貴金属。"},
    {h:"④ イオン化傾向 ～反応しやすさの順番～",
     p:["金属が水や酸の中で、電子を手放して[[陽イオン]]になろうとする性質の強さを、[[イオン化傾向]]といいます。",
        "イオン化傾向が大きい金属ほど反応しやすく、さびやすいです。ナトリウムやカリウムは、冷たい水とも激しく反応します。",
        "反対に、イオン化傾向が小さい金や白金は、ほとんど変化しません。だから、何百年たっても輝きを失わない貴金属になるのです。"],
     sim:"sc01_ion",
     point:"イオン化傾向が大きい＝反応しやすい・さびやすい（卑金属）。小さい＝変化しにくい（貴金属）。",
     exam:"覚え方「貸そうかな まああてにすな ひどすぎる借金」。カリウム・カルシウム・ナトリウムは水と反応し、金・白金はほとんど反応しない。"}
  ],
  quiz:[
    {q:"金属の中を自由に動き回り、原子どうしを結びつけている粒子を何というか。",c:["自由電子","原子核","中性子","陽子"],e:"自由電子が、金属のいろいろな性質を生み出している。"},
    {q:"金属が電気や熱をよく伝えるのは、何のはたらきによるか。",c:["自由電子のはたらき","磁石の力","重力","原子核の回転"],e:"自由電子が移動することで、電気や熱が伝わる。"},
    {q:"たたくとうすく広がる金属の性質を何というか。",c:["展性","延性","金属光沢","熱伝導性"],e:"展性＝「展げる」。金箔は展性の代表例。"},
    {q:"引っぱると細く長くのびる金属の性質を何というか。",c:["延性","展性","電気伝導性","磁性"],e:"延性＝「延ばす」。針金・電線に利用。"},
    {q:"常温（ふつうの温度）で液体の金属はどれか。",c:["水銀","鉛","スズ","亜鉛"],e:"水銀はただ1つの液体の金属。"},
    {q:"電気をもっともよく通す金属はどれか。",c:["銀","銅","アルミニウム","鉄"],e:"銀＞銅＞金＞アルミニウムの順。電線は値段とのバランスで銅。"},
    {q:"1円玉や飛行機の機体（合金）に使われる、軽金属に分類される金属はどれか。",c:["アルミニウム","鉄","銅","鉛"],e:"アルミニウムの密度は約2.7g/cm³。"},
    {q:"金・銀・白金のように、さびにくく輝きを長く保つ金属をまとめて何というか。",c:["貴金属","卑金属","軽金属","重金属"],e:"貴金属は空気中で変化しにくい。"},
    {q:"軽金属と重金属を分ける目安は、密度がおよそ何g/cm³か。",c:["4〜5g/cm³","1g/cm³","10g/cm³","20g/cm³"],e:"およそ4〜5g/cm³より小さいものが軽金属。"},
    {q:"イオン化傾向が大きい金属の性質として正しいものはどれか。",c:["反応しやすく、さびやすい","反応しにくく、さびにくい","電気を通さない","常温で液体である"],e:"イオン化傾向が大きいほど陽イオンになりやすく、反応しやすい。"},
    {q:"金属についての説明として正しいものはどれか。",c:["金属光沢・展性・延性は、自由電子のはたらきによる","金属はすべて常温で固体である","金属は熱を伝えにくいのでなべに使われる","貴金属は空気中でさびやすい金属のことである"],e:"水銀は液体。金属は熱をよく伝える。貴金属はさびにくい。",t:"n"},
    {q:"次の組み合わせのうち、正しいものはどれか。",c:["展性 ― 金箔","延性 ― 金箔","展性 ― 電線","金属光沢 ― 電線"],e:"金箔はたたいて広げる＝展性。電線は引きのばす＝延性。",t:"n"},
    {q:"アルミニウムの分類として正しいものはどれか。",c:["軽金属で、卑金属","軽金属で、貴金属","重金属で、卑金属","重金属で、貴金属"],e:"アルミニウムは軽く（約2.7g/cm³）、酸素と結びつきやすい卑金属。",t:"n"},
    {q:"金が何百年たっても輝きを失わない理由として、もっとも適当なものはどれか。",c:["イオン化傾向が小さく、ほとんど反応しないから","イオン化傾向が大きく、すぐに反応するから","密度が小さく、軽いから","電気を通さないから"],e:"金や白金はイオン化傾向が小さく、空気や水とほとんど反応しない。",t:"n"}
  ]
});

/* ---------- さわれる図解 ---------- */
SIMS.sc01_electron = {
  title:"自由電子の動きを見てみよう",
  html:`<svg viewBox="0 0 360 170" role="img" aria-label="金属の原子と自由電子のモデル図">
    <rect x="2" y="2" width="356" height="166" rx="14" fill="var(--paper)" stroke="var(--line)"/>
    <g class="ions"></g><g class="els"></g>
    <g class="batt" opacity="0"><text x="16" y="96" font-size="22" fill="var(--red)">－</text><text x="332" y="96" font-size="22" fill="var(--red)">＋</text></g>
  </svg>
  <div class="simctl"><button data-s="free" class="on">ふだんの金属</button><button data-s="volt">電池をつなぐ</button></div>
  <p class="simmsg">オレンジ＝金属の原子（＋）。青い粒＝自由電子。ふだんは、あちこち自由に動き回っています。</p>`,
  init(el){
    const ions=SV.q(el,".ions"), els=SV.q(el,".els"), ns=SV.ns; let mode="free";
    for(let r=0;r<3;r++)for(let c=0;c<6;c++){const g=document.createElementNS(ns,"g");g.innerHTML=`<circle cx="${45+c*54}" cy="${40+r*45}" r="15" fill="#f4a340"/><text x="${45+c*54}" y="${46+r*45}" font-size="16" text-anchor="middle" fill="#fff">＋</text>`;ions.appendChild(g)}
    const E=[];for(let i=0;i<16;i++){const c=document.createElementNS(ns,"circle");c.setAttribute("r","5");c.setAttribute("fill","#3d6fd6");els.appendChild(c);E.push({c,x:20+Math.random()*320,y:20+Math.random()*130,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2})}
    const step=()=>{if(!el.isConnected)return;E.forEach(e=>{if(mode==="volt"){e.vx=e.vx*.9+0.35;e.vy*=.9}else if(Math.random()<.05){e.vx=(Math.random()-.5)*2.4;e.vy=(Math.random()-.5)*2.4}
      e.x+=e.vx;e.y+=e.vy;if(e.y<16||e.y>154)e.vy*=-1;if(e.x>344)e.x=16;if(e.x<16)e.x=344;e.c.setAttribute("cx",e.x.toFixed(1));e.c.setAttribute("cy",e.y.toFixed(1))});requestAnimationFrame(step)};
    if(!SV.reduce())step();else E.forEach(e=>{e.c.setAttribute("cx",e.x);e.c.setAttribute("cy",e.y)});
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-s]");if(!b)return;mode=b.dataset.s;SV.qa(el,"[data-s]").forEach(x=>x.classList.toggle("on",x===b));
      SV.q(el,".batt").setAttribute("opacity",mode==="volt"?"1":"0");
      SV.msg(el,mode==="volt"?"電池をつなぐと、自由電子がいっせいに＋の方へ流れます。<br>これが<b>電流</b>＝金属が電気を通すしくみです。":"オレンジ＝金属の原子（＋）。青い粒＝自由電子。ふだんは、あちこち自由に動き回っています。")});
  }
};
SIMS.sc01_props = {
  title:"5つの性質をタップ",
  html:`<svg viewBox="0 0 360 150" role="img" aria-label="金属の性質の図"><g class="fig"></g></svg>
  <div class="simctl"><button data-p="0">✨光沢</button><button data-p="1">🔨展性</button><button data-p="2">🧵延性</button><button data-p="3">🔥熱</button><button data-p="4">⚡電気</button></div>
  <p class="simmsg">ボタンを押すと、性質のイメージが動きます。</p>`,
  init(el){
    const F=[
      [`<rect x="120" y="40" width="120" height="70" rx="10" fill="#d9a520"/><polygon class="shine" points="140,50 160,50 130,100 110,100" fill="#fff" opacity=".7"><animateTransform attributeName="transform" type="translate" from="0 0" to="120 0" dur="1.4s" repeatCount="indefinite"/></polygon>`,"<b>金属光沢</b>：自由電子が光をはね返して、ピカッと光る。（金・銀のアクセサリー）"],
      [`<rect x="150" y="45" width="60" height="60" rx="4" fill="#d9a520"><animate attributeName="width" values="60;200;60" dur="2.4s" repeatCount="indefinite"/><animate attributeName="x" values="150;80;150" dur="2.4s" repeatCount="indefinite"/><animate attributeName="height" values="60;14;60" dur="2.4s" repeatCount="indefinite"/><animate attributeName="y" values="45;90;45" dur="2.4s" repeatCount="indefinite"/></rect><text x="180" y="30" font-size="24" text-anchor="middle">🔨</text>`,"<b>展性</b>：たたくと、うすく<b>広がる</b>。（金箔）"],
      [`<rect x="150" y="60" width="60" height="30" rx="4" fill="#c46a3c"><animate attributeName="width" values="60;300;60" dur="2.4s" repeatCount="indefinite"/><animate attributeName="x" values="150;30;150" dur="2.4s" repeatCount="indefinite"/><animate attributeName="height" values="30;4;30" dur="2.4s" repeatCount="indefinite"/><animate attributeName="y" values="60;73;60" dur="2.4s" repeatCount="indefinite"/></rect><text x="20" y="80" font-size="20">✋</text><text x="318" y="80" font-size="20">✋</text>`,"<b>延性</b>：引っぱると、細く長く<b>のびる</b>。（針金・電線）"],
      [`<rect x="60" y="80" width="240" height="18" rx="6" fill="#9aa3ad"/><rect x="60" y="80" width="0" height="18" rx="6" fill="#e5533c"><animate attributeName="width" values="0;240" dur="2s" repeatCount="indefinite"/></rect><text x="45" y="125" font-size="26">🔥</text>`,"<b>熱伝導性</b>：熱がすぐに伝わる。（なべ・フライパン）"],
      [`<line x1="40" y1="75" x2="320" y2="75" stroke="#c46a3c" stroke-width="10" stroke-linecap="round"/><circle r="6" fill="#3d6fd6"><animateMotion path="M40 75 L320 75" dur="1.2s" repeatCount="indefinite"/></circle><circle r="6" fill="#3d6fd6"><animateMotion path="M40 75 L320 75" dur="1.2s" begin=".4s" repeatCount="indefinite"/></circle><circle r="6" fill="#3d6fd6"><animateMotion path="M40 75 L320 75" dur="1.2s" begin=".8s" repeatCount="indefinite"/></circle><text x="330" y="60" font-size="24">💡</text>`,"<b>電気伝導性</b>：自由電子が流れて電気を通す。銀がいちばん、次が銅。（電線）"]];
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-p]");if(!b)return;const f=F[+b.dataset.p];SV.q(el,".fig").innerHTML=f[0];SV.msg(el,f[1]);SV.qa(el,"[data-p]").forEach(x=>x.classList.toggle("on",x===b))});
    SV.qa(el,"[data-p]")[0].click();
  }
};
SIMS.sc01_sort = {
  title:"金属を2つの見方で分けよう",
  html:`<svg viewBox="0 0 360 230" role="img" aria-label="密度とさびやすさで金属を分ける図">
    <rect x="40" y="10" width="150" height="95" fill="var(--greenbg)"/><rect x="190" y="10" width="150" height="95" fill="var(--sea)"/>
    <rect x="40" y="105" width="150" height="95" fill="light-dark(#fbf1dc,#3a301c)"/><rect x="190" y="105" width="150" height="95" fill="var(--redbg)"/>
    <text x="115" y="28" font-size="12" text-anchor="middle" fill="var(--sub)">軽金属・卑金属</text><text x="265" y="28" font-size="12" text-anchor="middle" fill="var(--sub)">重金属・卑金属</text>
    <text x="115" y="196" font-size="12" text-anchor="middle" fill="var(--sub)">（軽い貴金属はない）</text><text x="265" y="196" font-size="12" text-anchor="middle" fill="var(--sub)">重金属・貴金属</text>
    <text x="190" y="222" font-size="13" text-anchor="middle">← 軽い　　密度　　重い →</text>
    <text x="14" y="58" font-size="12" writing-mode="tb">さびやすい</text><text x="14" y="150" font-size="12" writing-mode="tb">さびにくい</text>
    <g class="pins"></g></svg>
  <div class="simctl"><button data-mm="Al">アルミ</button><button data-mm="Mg">マグネシウム</button><button data-mm="Ti">チタン</button><button data-mm="Fe">鉄</button><button data-mm="Cu">銅</button><button data-mm="Ag">銀</button><button data-mm="Au">金</button><button data-mm="Pt">白金</button></div>
  <p class="simmsg">金属のボタンを押すと、表のどこに入るかがわかります。</p>`,
  init(el){
    const M={Al:["アルミニウム",2.7,0,"軽金属・卑金属。1円玉・アルミ缶。"],Mg:["マグネシウム",1.7,0,"軽金属・卑金属。花火の白い光にも使われる。"],Ti:["チタン",4.5,0,"軽金属。軽くて強く、さびに強い。めがねのフレームなど。"],
      Fe:["鉄",7.9,0,"重金属・卑金属。いちばん多く使われる金属。"],Cu:["銅",9.0,0,"重金属。電線・10円玉。"],Ag:["銀",10.5,1,"重金属・貴金属。電気をいちばんよく通す。"],Au:["金",19.3,1,"重金属・貴金属。展性が大きく金箔になる。"],Pt:["白金",21.4,1,"重金属・貴金属（プラチナ）。"]};
    const X=d=>d<4.5?40+d/4.5*150:190+Math.min(1,(d-4.5)/17)*150, pins=SV.q(el,".pins"); const placed={};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-mm]");if(!b)return;const k=b.dataset.mm,m=M[k];b.classList.add("on");
      if(!placed[k]){placed[k]=1;const x=Math.max(60,Math.min(318,X(m[1]))),n=Object.keys(placed).length,y=m[2]?120+(n%3)*22:42+(n%3)*20;
        const g=document.createElementNS(SV.ns,"g");g.innerHTML=`<rect x="${x-26}" y="${y}" width="52" height="20" rx="10" fill="var(--paper)" stroke="var(--green)"/><text x="${x}" y="${y+15}" font-size="11.5" text-anchor="middle">${m[0].slice(0,5)}</text>`;pins.appendChild(g)}
      SV.msg(el,`<b>${m[0]}</b>（密度 ${m[1]} g/cm³）<br>${m[3]}`)});
  }
};
SIMS.sc01_ion = {
  title:"イオン化傾向の順に並べると…",
  html:`<div class="scroll"><svg viewBox="0 0 640 120" style="min-width:560px" role="img" aria-label="イオン化傾向の順に並んだ金属"><g class="irow"></g>
    <text x="10" y="112" font-size="12" fill="var(--red)">← 大きい（反応しやすい・さびやすい）</text><text x="630" y="112" font-size="12" text-anchor="end" fill="var(--green)">小さい（変化しにくい） →</text></svg></div>
  <p class="simmsg">記号をタップすると、その金属の反応のようすが出ます。</p>`,
  init(el){
    const L=[["K","カリウム","冷たい水と激しく反応する。"],["Ca","カルシウム","冷たい水と反応する。"],["Na","ナトリウム","冷たい水と激しく反応する。石油の中に保存する。"],["Mg","マグネシウム","熱い水と反応する。"],["Al","アルミニウム","高温の水蒸気と反応。うすい酸にとける。表面の酸化被膜で守られる。"],["Zn","亜鉛","うすい酸にとけて水素を出す。トタンのメッキ。"],["Fe","鉄","うすい酸にとけて水素を出す。さびやすい。"],["Ni","ニッケル","うすい酸にゆっくりとける。"],["Sn","スズ","うすい酸にゆっくりとける。ブリキのメッキ。"],["Pb","鉛","うすい塩酸とはほとんど反応しない。"],["H₂","（水素）","ここより右の金属は、うすい酸にとけない。"],["Cu","銅","うすい酸にとけない。硝酸などにはとける。"],["Hg","水銀","硝酸などにとける。常温で液体。"],["Ag","銀","硝酸などにとける。"],["Pt","白金","王水（濃塩酸＋濃硝酸）にしかとけない。貴金属。"],["Au","金","王水にしかとけない。貴金属。"]];
    const row=SV.q(el,".irow");L.forEach((m,i)=>{const x=24+i*38.5,c=i<10?`hsl(${355+i*3},70%,${55+i*2}%)`:i===10?"#9aa3ad":`hsl(150,45%,${60-(i-11)*4}%)`;
      row.insertAdjacentHTML("beforeend",`<g data-i="${i}" style="cursor:pointer"><circle cx="${x}" cy="50" r="17" fill="${c}"/><text x="${x}" y="56" font-size="14" text-anchor="middle" fill="#fff">${m[0]}</text><text x="${x}" y="88" font-size="10" text-anchor="middle" fill="var(--sub)">${m[1].length>5?m[1].slice(0,4):m[1]}</text></g>`)});
    el.addEventListener("click",ev=>{const g=ev.target.closest("[data-i]");if(!g)return;const m=L[+g.dataset.i];SV.msg(el,`<b>${m[0]}　${m[1]}</b><br>${m[2]}`)});
  }
};
