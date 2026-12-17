/* ================= SC02 金属の精錬 ================= */
Object.assign(TERMS,{
  "鉱石": {r:"こうせき", c:"物質", d:"金属を取り出す原料になる岩石。多くの金属は、酸素や硫黄と結びついた酸化物や硫化物として鉱石の中にある。"},
  "酸化物": {r:"さんかぶつ", c:"物質", d:"物質が酸素と結びついてできたもの。鉄鉱石（酸化鉄）や、ボーキサイトからとれるアルミナ（酸化アルミニウム）など。"},
  "製錬": {r:"せいれん", c:"語句", d:"鉱石から金属を取り出すこと。さらに純度を高めることを精錬という。高認では「精錬」とまとめて出ることも多い。", tip:"製錬＝鉱石から取り出す／精錬＝純度を上げる。どちらも「せいれん」。", rel:["還元"]},
  "還元": {r:"かんげん", c:"しくみ", d:"酸化物から酸素を取りはずす化学変化。「元に還す」と書くとおり、金属を元の姿にもどす。酸化と還元は同時に起こる。", tip:"還元＝酸素をうばわれる。酸化＝酸素と結びつく。セットで覚えよう。", rel:["酸化","製錬"]},
  "酸化": {r:"さんか", c:"しくみ", d:"物質が酸素と結びつく化学変化。鉄がさびる、物が燃えるのも酸化。", rel:["還元"]},
  "鉄鉱石": {r:"てっこうせき", c:"物質", d:"鉄の原料になる鉱石。赤鉄鉱（おもに酸化鉄Fe₂O₃）や磁鉄鉱（Fe₃O₄）など。"},
  "溶鉱炉": {r:"ようこうろ", c:"装置", d:"鉄鉱石・コークス・石灰石を入れ、下から熱風を送って鉄を取り出す高い炉。高炉ともいう。コークスからできる一酸化炭素が鉄鉱石を還元する。", rel:["コークス","銑鉄"]},
  "コークス": {r:"こーくす", c:"物質", d:"石炭をむし焼きにしてつくる、ほぼ炭素のかたまり。溶鉱炉で燃えて高温をつくり、一酸化炭素になって鉄鉱石から酸素をうばう。"},
  "一酸化炭素": {r:"いっさんかたんそ", c:"物質", d:"炭素が不完全に燃えるとできる気体（CO）。溶鉱炉の中で鉄鉱石の酸素をうばい、二酸化炭素になる。人には有毒。"},
  "石灰石": {r:"せっかいせき", c:"物質", d:"炭酸カルシウムが主成分の岩石。溶鉱炉では、鉱石の中の不純物（岩石の成分）と結びついてスラグとして取りのぞく。"},
  "スラグ": {r:"すらぐ", c:"物質", d:"溶鉱炉で、石灰石と不純物が結びついてできるかす。鉄より軽いので上にうく。セメントの原料などに利用される。"},
  "銑鉄": {r:"せんてつ", c:"物質", d:"溶鉱炉から出たばかりの鉄。炭素を約4％ふくみ、かたいがもろい。鋳物（いもの）に使われるほか、転炉で鋼にする。", tip:"銑鉄＝炭素が多い・かたいがもろい。鋼＝炭素が少ない・ねばり強い。", rel:["鋼","転炉"]},
  "転炉": {r:"てんろ", c:"装置", d:"銑鉄に酸素をふきこみ、ふくまれる炭素を燃やして減らし、鋼にする炉。", rel:["銑鉄","鋼"]},
  "鋼": {r:"こう", c:"物質", d:"炭素を約0.02〜2％にへらした鉄。かたくてねばり強く、建物の骨組み・レール・自動車などに使われる。スチールともいう。", rel:["銑鉄"]},
  "黄銅鉱": {r:"おうどうこう", c:"物質", d:"銅・鉄・硫黄をふくむ、銅の代表的な鉱石。"},
  "粗銅": {r:"そどう", c:"物質", d:"黄銅鉱を溶鉱炉や転炉で処理してできる、純度約99％の銅。電解精錬で純銅にする。", rel:["電解精錬","純銅"]},
  "電解精錬": {r:"でんかいせいれん", c:"しくみ", d:"電気分解を使って金属の純度を高める方法。銅では、陽極に粗銅、陰極に純銅の板を使い、硫酸銅水溶液に電流を流す。陰極に純度99.99％の銅がつく。", tip:"陽極＝粗銅（とける）、陰極＝純銅（ふえる）。陽極の下には金や銀を含む陽極泥がたまる。", rel:["粗銅","純銅","陽極泥"]},
  "純銅": {r:"じゅんどう", c:"物質", d:"電解精錬で得られる、純度99.99％以上の銅。電気をよく通すので電線に使われる。"},
  "陽極泥": {r:"ようきょくでい", c:"物質", d:"銅の電解精錬で、陽極の下にたまる泥。銅よりイオン化傾向の小さい金や銀などがふくまれ、回収して利用する。"},
  "ボーキサイト": {r:"ぼーきさいと", c:"物質", d:"アルミニウムの原料となる鉱石。熱帯の地域で多くとれる。精製すると酸化アルミニウム（アルミナ）が得られる。", rel:["アルミナ","融解塩電解"]},
  "アルミナ": {r:"あるみな", c:"物質", d:"酸化アルミニウムのこと。ボーキサイトから不純物を取りのぞいてつくる白い粉。融解塩電解でアルミニウムにする。"},
  "融解塩電解": {r:"ゆうかいえんでんかい", c:"しくみ", d:"物質を高温でとかした液体に電流を流して金属を取り出す方法。アルミニウムは、アルミナを氷晶石といっしょにとかして電気分解する。溶融塩電解ともいう。大量の電気を使う。", tip:"アルミニウムは「電気の缶詰」。リサイクルすれば、新しくつくるときの約3％のエネルギーですむ。", rel:["アルミナ","電気の缶詰"]},
  "電気の缶詰": {r:"でんきのかんづめ", c:"語句", d:"アルミニウムのよび名。つくるときに大量の電気を使うことから。だからリサイクルがとても大切。"}
});

UNITS.push({
  id:"SC02", no:2, short:"金属の精錬", title:"金属の精錬", field:"物質の科学（金属）", lv:2,
  catch:"金や白金のように、そのままの姿で見つかる金属はごくわずか。鉄も銅もアルミニウムも、自然の中では酸素や硫黄と結びついた[[鉱石]]として眠っています。そこから金属を取り出すのがこの単元のテーマです。",
  flowSteps:["還元で酸素を取る","鉄：溶鉱炉→転炉","銅：電解精錬","アルミ：融解塩電解"],
  flow:[
    {h:"① 還元 ～鉱石から酸素をうばう～",
     talk:[["S","鉄って、地面からそのまま掘り出せないの？"],["T","鉄は酸素とくっついた形で眠っているの。その酸素を取りはずすのがポイントよ！"]],
     p:["自然の中の金属の多くは、酸素と結びついた[[酸化物]]や、硫黄と結びついた硫化物の形で[[鉱石]]にふくまれています。鉱石から金属を取り出すことを[[製錬]]といいます。",
        "そのカギが[[還元]]です。還元とは、酸化物から酸素を取りはずすことです。反対に、物質が酸素と結びつくことを[[酸化]]といいます。",
        "たとえば、黒い酸化銅に炭素をまぜて加熱すると、炭素が酸素をうばって二酸化炭素になり、赤い銅が残ります。このとき、酸化銅は還元され、炭素は酸化されています。"],
     sim:"sc02_reduce",
     point:"[[還元]]＝酸化物から酸素を取りはずす。酸化と還元は、いつも同時に起こる！",
     exam:"「酸化物から酸素を取りはずす化学変化は？」→ 還元。酸化・中和・燃焼とまちがえない。"},
    {h:"② 鉄の精錬 ～溶鉱炉と転炉～",
     img:"img/sc02_iron.webp", imgAlt:"鉄鉱石から鋼ができるまで（溶鉱炉→転炉→鋼）",
     p:["鉄の原料は[[鉄鉱石]]です。これを[[コークス]]、[[石灰石]]といっしょに[[溶鉱炉]]に入れ、下から熱風を送ります。",
        "コークスが燃えてできた[[一酸化炭素]]が、鉄鉱石から酸素をうばいます。つまり、鉄鉱石が還元されて鉄が取り出されます。石灰石は不純物と結びつき、[[スラグ]]となって取りのぞかれます。",
        "溶鉱炉から出た鉄を[[銑鉄]]といいます。炭素を約4％ふくみ、かたいけれどもろいのが特徴です。そこで[[転炉]]に入れて酸素をふきこみ、炭素を燃やして減らします。こうしてできるのが、ねばり強い[[鋼]]です。"],
     sim:"sc02_iron",
     point:"鉄鉱石 →（溶鉱炉で還元）→ [[銑鉄]]（炭素が多くもろい）→（転炉で炭素を減らす）→ [[鋼]]（ねばり強い）",
     exam:"溶鉱炉で鉄鉱石を還元するのは「一酸化炭素」。転炉でふきこむのは「酸素」。"},
    {h:"③ 銅の精錬 ～電解精錬～",
     p:["銅の原料は[[黄銅鉱]]です。溶鉱炉や転炉で処理すると、純度約99％の[[粗銅]]ができます。電線に使うには、もっと純度を上げなければなりません。",
        "そこで[[電解精錬]]を行います。硫酸銅水溶液の中で、粗銅の板を陽極、純銅のうすい板を陰極にして電流を流します。",
        "すると、陽極の粗銅がとけて銅イオンになり、陰極に純度99.99％の[[純銅]]がつきます。陽極の下には、金や銀をふくむ[[陽極泥]]がたまります。"],
     sim:"sc02_cu",
     point:"電解精錬：陽極＝粗銅（へる）、陰極＝純銅（ふえる）。陽極泥には金・銀がふくまれる。",
     exam:"「粗銅から純銅を得る方法は？」→ 電解精錬（電気分解）。"},
    {h:"④ アルミニウムの精錬 ～電気の缶詰～",
     p:["アルミニウムの原料は[[ボーキサイト]]です。不純物を取りのぞいて、白い粉の[[アルミナ]]にします。",
        "アルミナは、炭素で還元することができません。そこで、高温でとかして電流を流す[[融解塩電解]]で、アルミニウムを取り出します。",
        "このとき大量の電気を使うため、アルミニウムは[[電気の缶詰]]とよばれます。使い終わったアルミ缶をリサイクルすれば、新しくつくるときの約3％のエネルギーですみます。"],
     sim:"sc02_al",
     point:"アルミニウム：ボーキサイト → アルミナ →（[[融解塩電解]]）→ アルミニウム。大量の電気が必要＝リサイクルが大事！",
     exam:"アルミニウムの原料は「ボーキサイト」。鉄鉱石・黄銅鉱と入れかえる問題に注意。"}
  ],
  quiz:[
    {q:"酸化物から酸素を取りはずす化学変化を何というか。",c:["還元","酸化","中和","燃焼"],e:"還元＝酸素をうばわれる変化。"},
    {q:"鉱石から金属を取り出すことを何というか。",c:["製錬","蒸留","ろ過","中和"],e:"製錬（精錬）という。"},
    {q:"溶鉱炉の中で、鉄鉱石から酸素をうばう気体はどれか。",c:["一酸化炭素","二酸化炭素","酸素","窒素"],e:"コークスからできた一酸化炭素が鉄鉱石を還元する。"},
    {q:"溶鉱炉から出たばかりの、炭素を多くふくみもろい鉄を何というか。",c:["銑鉄","鋼","粗銅","純銅"],e:"銑鉄は炭素を約4％ふくむ。"},
    {q:"銑鉄に酸素をふきこみ、炭素を減らして鋼にする炉はどれか。",c:["転炉","溶鉱炉","電気炉","焼却炉"],e:"転炉で炭素を燃やして減らす。"},
    {q:"溶鉱炉で、不純物を取りのぞくために入れるものはどれか。",c:["石灰石","食塩","硫酸","アルミナ"],e:"石灰石が不純物と結びついてスラグになる。"},
    {q:"不純物の多い粗銅から、純度の高い純銅を得る方法はどれか。",c:["電解精錬","融解塩電解","ろ過","蒸留"],e:"硫酸銅水溶液中で電気分解する。"},
    {q:"銅の電解精錬で、陽極の下にたまり、金や銀をふくむものを何というか。",c:["陽極泥","スラグ","アルミナ","コークス"],e:"銅よりイオン化傾向の小さい金・銀などがたまる。"},
    {q:"アルミニウムの原料となる鉱石はどれか。",c:["ボーキサイト","鉄鉱石","黄銅鉱","石灰石"],e:"ボーキサイト→アルミナ→アルミニウム。"},
    {q:"アルミニウムが「電気の缶詰」とよばれる理由はどれか。",c:["つくるときに大量の電気を使うから","電気を通さないから","電池の材料だから","缶詰にしか使われないから"],e:"融解塩電解で大量の電気を使う。"},
    {q:"鉄の精錬の流れとして正しいものはどれか。",c:["鉄鉱石 → 溶鉱炉 → 銑鉄 → 転炉 → 鋼","鉄鉱石 → 転炉 → 鋼 → 溶鉱炉 → 銑鉄","鉄鉱石 → 電解精錬 → 純鉄","鉄鉱石 → 融解塩電解 → 鋼"],e:"溶鉱炉で銑鉄、転炉で鋼。",t:"n"},
    {q:"銅の電解精錬についての説明として正しいものはどれか。",c:["陽極に粗銅、陰極に純銅を使い、陰極に純度の高い銅がつく","陽極に純銅、陰極に粗銅を使い、陽極に銅がつく","ボーキサイトをとかして電流を流す","溶鉱炉で一酸化炭素により還元する"],e:"陽極の粗銅がとけ、陰極に純銅がつく。",t:"n"},
    {q:"金属と原料・取り出し方の組み合わせとして正しいものはどれか。",c:["アルミニウム ― ボーキサイト ― 融解塩電解","鉄 ― 黄銅鉱 ― 電解精錬","銅 ― ボーキサイト ― 溶鉱炉","アルミニウム ― 鉄鉱石 ― 転炉"],e:"鉄＝鉄鉱石・溶鉱炉、銅＝黄銅鉱・電解精錬、アルミ＝ボーキサイト・融解塩電解。",t:"n"},
    {q:"アルミ缶をリサイクルすると、新しくつくるときに比べて、エネルギーはおよそどれくらいですむか。",c:["約3％","約30％","約60％","約90％"],e:"約3％ですむので、リサイクルの効果がとても大きい。",t:"n"}
  ]
});

/* ---------- さわれる図解 ---------- */
SIMS.sc02_reduce = {
  title:"酸化銅＋炭素を加熱すると…",
  html:`<svg viewBox="0 0 360 150" role="img" aria-label="酸化銅が炭素に還元されるモデル図">
    <g class="cu1"><circle cx="70" cy="70" r="20" fill="#c46a3c"/><text x="70" y="76" font-size="14" text-anchor="middle" fill="#fff">Cu</text></g>
    <g class="o1"><circle cx="98" cy="70" r="14" fill="#e5533c"/><text x="98" y="75" font-size="12" text-anchor="middle" fill="#fff">O</text></g>
    <g class="c1"><circle cx="250" cy="70" r="18" fill="#444"/><text x="250" y="76" font-size="14" text-anchor="middle" fill="#fff">C</text></g>
    <text class="lab1" x="84" y="122" font-size="13" text-anchor="middle">酸化銅（黒）</text><text class="lab2" x="250" y="122" font-size="13" text-anchor="middle">炭素</text>
    <text class="fire" x="180" y="145" font-size="20" text-anchor="middle" opacity="0">🔥🔥🔥</text>
  </svg>
  <div class="simctl"><button data-st="go">🔥 加熱する</button><button data-st="back">もとにもどす</button></div>
  <p class="simmsg">「加熱する」を押してみよう。</p>`,
  init(el){
    const o=SV.q(el,".o1");o.style.transition="transform 1.2s";const f=SV.q(el,".fire");
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-st]");if(!b)return;
      if(b.dataset.st==="go"){f.setAttribute("opacity","1");o.style.transform="translate(124px,0)";SV.q(el,".lab1").textContent="銅（赤）";SV.q(el,".lab2").textContent="二酸化炭素";SV.q(el,".cu1 circle").setAttribute("fill","#d9572b");
        SV.msg(el,"炭素が酸化銅から<b>酸素をうばった！</b><br>酸化銅は<b>還元</b>されて銅に、炭素は<b>酸化</b>されて二酸化炭素に。")}
      else{f.setAttribute("opacity","0");o.style.transform="";SV.q(el,".lab1").textContent="酸化銅（黒）";SV.q(el,".lab2").textContent="炭素";SV.q(el,".cu1 circle").setAttribute("fill","#c46a3c");SV.msg(el,"「加熱する」を押してみよう。")}});
  }
};
SIMS.sc02_iron = {
  title:"鉄ができるまでを順に見よう",
  html:`<svg viewBox="0 0 360 200" role="img" aria-label="溶鉱炉と転炉の図">
    <g class="s0"><path d="M60 20 L120 20 L135 150 L45 150 Z" fill="#8a8f98" stroke="#555"/><text x="90" y="15" font-size="11" text-anchor="middle">鉄鉱石・コークス・石灰石</text>
      <path d="M50 120 L135 120 L135 150 L45 150 Z" fill="#e5533c" class="melt" opacity=".3"/><text x="90" y="175" font-size="13" text-anchor="middle" font-weight="700">溶鉱炉</text><text x="20" y="140" font-size="11">熱風→</text></g>
    <g class="s1" opacity=".25"><text x="175" y="95" font-size="22" text-anchor="middle">→</text><rect x="150" y="105" width="50" height="22" rx="6" fill="#6b6f76"/><text x="175" y="121" font-size="12" text-anchor="middle" fill="#fff">銑鉄</text></g>
    <g class="s2" opacity=".25"><ellipse cx="270" cy="105" rx="45" ry="55" fill="#8a8f98" stroke="#555"/><text x="270" y="40" font-size="11" text-anchor="middle">酸素をふきこむ↓</text><text x="270" y="175" font-size="13" text-anchor="middle" font-weight="700">転炉</text></g>
    <g class="s3" opacity=".25"><rect x="240" y="95" width="60" height="22" rx="6" fill="#3d6fd6"/><text x="270" y="111" font-size="12" text-anchor="middle" fill="#fff">鋼</text></g>
    <g><text x="10" y="196" font-size="11" fill="var(--sub)">炭素の量</text><rect x="70" y="186" width="200" height="10" rx="5" fill="var(--line)"/><rect class="cbar" x="70" y="186" width="0" height="10" rx="5" fill="#444"/></g>
  </svg>
  <div class="simctl"><button data-st="prev">◀ もどる</button><button data-st="next" class="on">次へ ▶</button></div>
  <p class="simmsg">「次へ」を押して、鉄ができるまでを1つずつ見よう。</p>`,
  init(el){
    let i=0;const M=["「次へ」を押して、鉄ができるまでを1つずつ見よう。",
      "<b>溶鉱炉</b>：コークスが燃えてできた<b>一酸化炭素</b>が、鉄鉱石の酸素をうばう（還元）。石灰石は不純物と結びついてスラグに。",
      "出てきたのは<b>銑鉄</b>。炭素が約4％と多く、かたいけれど<b>もろい</b>。",
      "<b>転炉</b>で<b>酸素</b>をふきこみ、炭素を燃やして減らす。",
      "炭素が少ない<b>鋼</b>のできあがり！ ねばり強く、ビルの骨組みやレールに。"];
    const C=[0,0,180,60,25];
    const draw=()=>{SV.q(el,".melt").setAttribute("opacity",i>=1?".9":".3");SV.q(el,".s1").setAttribute("opacity",i>=2?"1":".25");SV.q(el,".s2").setAttribute("opacity",i>=3?"1":".25");SV.q(el,".s3").setAttribute("opacity",i>=4?"1":".25");
      const cb=SV.q(el,".cbar");cb.style.transition="width .6s";cb.setAttribute("width",C[i]);SV.msg(el,M[i])};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-st]");if(!b)return;i=Math.max(0,Math.min(4,i+(b.dataset.st==="next"?1:-1)));draw()});draw();
  }
};
SIMS.sc02_cu = {
  title:"電解精錬：電流を流してみよう",
  html:`<svg viewBox="0 0 360 200" role="img" aria-label="銅の電解精錬の図">
    <rect x="40" y="60" width="280" height="120" rx="8" fill="#cfe3f7" stroke="#7a9bb5"/><text x="300" y="175" font-size="10" text-anchor="end" fill="#4a6a85">硫酸銅水溶液</text>
    <rect class="an" x="80" y="40" width="34" height="120" fill="#a8643a"/><text x="97" y="32" font-size="12" text-anchor="middle">陽極（粗銅）</text>
    <rect class="ca" x="246" y="40" width="10" height="120" fill="#e07a46"/><text x="251" y="32" font-size="12" text-anchor="middle">陰極（純銅）</text>
    <g class="ions"></g><g class="mud"></g>
  </svg>
  <div class="simctl"><button data-st="on">⚡ 電流を流す</button><button data-st="reset">もとにもどす</button></div>
  <p class="simmsg">左の粗銅と右の純銅に注目して、電流を流してみよう。</p>`,
  init(el){
    let w=34,cw=10,timer=null,t=0;const an=SV.q(el,".an"),ca=SV.q(el,".ca"),ions=SV.q(el,".ions"),mud=SV.q(el,".mud");
    const reset=()=>{clearInterval(timer);timer=null;w=34;cw=10;t=0;an.setAttribute("width",w);ca.setAttribute("width",cw);ca.setAttribute("x",246);ions.innerHTML="";mud.innerHTML="";SV.msg(el,"左の粗銅と右の純銅に注目して、電流を流してみよう。")};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-st]");if(!b)return;if(b.dataset.st==="reset")return reset();if(timer)return;
      SV.msg(el,"粗銅がとけて<b>銅イオン（Cu²⁺）</b>になり、陰極へ移動して<b>純銅</b>としてつく……");
      timer=setInterval(()=>{if(!el.isConnected)return clearInterval(timer);t++;
        if(t%3===0&&w>12){w-=1;an.setAttribute("width",w);cw+=1;ca.setAttribute("width",cw);ca.setAttribute("x",246-(cw-10)/2)}
        if(t%4===0){const c=document.createElementNS(SV.ns,"g");const y=70+Math.random()*80;c.innerHTML=`<circle cx="0" cy="0" r="7" fill="#3d6fd6"/><text x="0" y="3" font-size="7" text-anchor="middle" fill="#fff">Cu²⁺</text>`;c.setAttribute("transform",`translate(${80+w+6},${y})`);c.style.transition="transform 1.6s linear";ions.appendChild(c);requestAnimationFrame(()=>requestAnimationFrame(()=>c.setAttribute("transform",`translate(238,${y})`)));setTimeout(()=>c.remove(),1700)}
        if(t%10===0&&mud.children.length<8){mud.insertAdjacentHTML("beforeend",`<circle cx="${84+Math.random()*30}" cy="${170+Math.random()*6}" r="3" fill="#d9a520"/>`)}
        if(w<=12){clearInterval(timer);timer=null;SV.msg(el,"陽極（粗銅）は<b>へり</b>、陰極（純銅）は<b>ふえた</b>！<br>下にたまった粒が<b>陽極泥</b>（金・銀などをふくむ）。")}},80)});
  }
};
SIMS.sc02_al = {
  title:"アルミ缶1個分のエネルギーを比べよう",
  html:`<svg viewBox="0 0 360 150" role="img" aria-label="アルミニウムを新しくつくる場合とリサイクルの場合のエネルギー比較">
    <text x="10" y="45" font-size="13">ボーキサイトから</text><rect x="120" y="30" width="0" height="24" rx="6" fill="#e5533c" class="b1"/><text class="t1" x="126" y="47" font-size="12" fill="#fff"></text>
    <text x="10" y="105" font-size="13">リサイクルで</text><rect x="120" y="90" width="0" height="24" rx="6" fill="var(--green)" class="b2"/><text class="t2" x="130" y="107" font-size="12"></text>
  </svg>
  <div class="simctl"><button data-st="go">くらべる</button></div>
  <p class="simmsg">新しくつくる場合と、リサイクルする場合をくらべてみよう。</p>`,
  init(el){
    el.addEventListener("click",ev=>{if(!ev.target.closest("[data-st]"))return;const b1=SV.q(el,".b1"),b2=SV.q(el,".b2");b1.style.transition=b2.style.transition="width 1.2s";
      b1.setAttribute("width",220);b2.setAttribute("width",7);SV.q(el,".t1").textContent="100（大量の電気）";SV.q(el,".t2").textContent="約3";
      SV.msg(el,"リサイクルなら<b>約3％</b>のエネルギーですむ！<br>だからアルミニウムは「<b>電気の缶詰</b>」とよばれ、リサイクルが大切。")});
  }
};
