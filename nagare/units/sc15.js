/* ================= SC15 熱とエネルギー ================= */
Object.assign(TERMS,{
  "熱運動": {r:"ねつうんどう", c:"しくみ", d:"物質をつくる分子や原子が、たえず不規則に動き回っていること。温度が高いほど激しく動く。", tip:"温度＝熱運動の激しさの目安。", rel:["絶対温度"]},
  "ブラウン運動": {r:"ぶらうんうんどう", c:"しくみ", d:"液体や気体の中の小さな粒が、まわりの分子に四方八方からぶつかられて、不規則に動く現象。分子の熱運動の証拠になる。"},
  "伝導": {r:"でんどう", c:"しくみ", d:"熱が、物の中（おもに固体）を、温度の高いところから低いところへ順に伝わること。例：金属のなべ全体が熱くなる。", tip:"金属は熱を伝えやすく、木・空気は伝えにくい。", rel:["対流","放射"]},
  "対流": {r:"たいりゅう", c:"しくみ", d:"液体や気体が、自分で動きながら熱を運ぶこと。あたためられた部分は軽くなって上へ、冷たい部分は下へ動く。例：お風呂のお湯、エアコンの暖房。", rel:["伝導","放射"]},
  "放射": {r:"ほうしゃ", c:"しくみ", d:"熱が、赤外線などの電磁波として、はなれた物に直接伝わること。物質がなくても（真空でも）伝わる。例：太陽の熱、ストーブの前があたたかい。", tip:"太陽の熱が宇宙を通って地球に届く＝放射。", rel:["伝導","対流"]},
  "セルシウス温度": {r:"せるしうすおんど", c:"語句", d:"ふだん使う温度（℃）。水がこおる温度を0℃、水がふっとうする温度を100℃とした温度。"},
  "絶対温度": {r:"ぜったいおんど", c:"語句", d:"−273℃を0とした温度。単位はK（ケルビン）。目もりの間かくは℃と同じ。絶対温度＝セルシウス温度＋273。", tip:"27℃→300K、0℃→273K、100℃→373K。", rel:["絶対零度"]},
  "絶対零度": {r:"ぜったいれいど", c:"語句", d:"これ以上低くならない、もっとも低い温度。−273℃（0K）。分子の熱運動がもっとも小さくなる。"},
  "熱平衡": {r:"ねつへいこう", c:"しくみ", d:"温度のちがう物をふれさせておくと、熱が移動して、やがて同じ温度になり、熱の移動が止まった状態。"},
  "熱量保存の法則": {r:"ねつりょうほぞんのほうそく", c:"しくみ", d:"外に熱がにげなければ、高温の物が出した熱量と、低温の物が受け取った熱量は等しい。"},
  "熱量": {r:"ねつりょう", c:"語句", d:"移動した熱の量。単位はJ（ジュール）。熱量＝質量×比熱×温度変化。"},
  "比熱": {r:"ひねつ", c:"語句", d:"物質1gの温度を1K（1℃）上げるのに必要な熱量。水は4.2で、とても大きい。比熱が大きいほど、あたたまりにくく冷めにくい。", tip:"水4.2＞アルミニウム0.88＞鉄0.44＞銅0.39。", rel:["熱容量"]},
  "熱容量": {r:"ねつようりょう", c:"語句", d:"その物全体の温度を1K上げるのに必要な熱量。熱容量＝質量×比熱。", tip:"比熱は「物質の種類」で決まる。熱容量は「その物全体」（重さで変わる）。", rel:["比熱"]},
  "力学的エネルギー": {r:"りきがくてきえねるぎー", c:"語句", d:"位置エネルギーと運動エネルギーの合計。"},
  "位置エネルギー": {r:"いちえねるぎー", c:"語句", d:"高いところにある物がもっているエネルギー。高いほど大きい。"},
  "運動エネルギー": {r:"うんどうえねるぎー", c:"語句", d:"動いている物がもっているエネルギー。速いほど大きい。"},
  "力学的エネルギー保存の法則": {r:"りきがくてきえねるぎーほぞんのほうそく", c:"しくみ", d:"まさつや空気の抵抗がなければ、位置エネルギーと運動エネルギーの合計（力学的エネルギー）はいつも一定。"},
  "エネルギー保存の法則": {r:"えねるぎーほぞんのほうそく", c:"しくみ", d:"エネルギーは、形を変えても、全体の量は変わらない。"},
  "熱機関": {r:"ねつきかん", c:"装置", d:"熱を仕事（物を動かすはたらき）に変える装置。自動車のエンジン、火力発電所のタービンなど。"},
  "熱効率": {r:"ねつこうりつ", c:"語句", d:"熱機関に与えた熱量のうち、仕事に変わった割合。熱効率＝仕事÷与えた熱量。かならず1（100%）より小さい。"}
});

UNITS.push({
  id:"SC15", no:15, short:"熱とエネルギー", title:"熱とエネルギー", field:"光と熱", lv:3,
  catch:"なべがあたたまる、お風呂のお湯が上から熱くなる、ストーブの前がぽかぽかする。熱の正体と伝わり方を知ると、身のまわりの「あたたかさ」がすっきり説明できます。計算問題も、手順どおりにやれば大丈夫です。",
  flowSteps:["熱の正体と伝わり方","℃とK","比熱と熱容量","熱量と混合温度","エネルギーの変換","熱効率"],
  flow:[
    {h:"① 熱の正体と、3つの伝わり方",
     talk:[["S","熱って、目に見えないけど、何なの？"],["T","物をつくっている小さな粒が動き回る、その動きが熱の正体なの。熱の伝わり方は3つ覚えればいいわ！"]],
     p:["物質をつくる分子は、いつも不規則に動き回っています。これを[[熱運動]]といいます。温度が高いほど、分子ははげしく動きます。",
        "水にミルクを落とすと、かき混ぜなくても広がります。水の中の小さな粒が、まわりの分子にぶつかられて不規則に動くからです。これを[[ブラウン運動]]といいます。",
        "熱は、温度の高いところから低いところへ移動します。伝わり方は3つです。固体の中を順に伝わる[[伝導]]、液体や気体が動いて熱を運ぶ[[対流]]、赤外線などで、はなれた物に直接伝わる[[放射]]です。",
        "放射は、物質がなくても伝わります。太陽の熱が、宇宙を通って地球に届くのは放射です。"],
     sim:"sc15_3ways",
     point:"伝導＝固体の中を伝わる（金属のなべ）。対流＝液体・気体が動いて運ぶ（お風呂・暖房）。放射＝赤外線で直接伝わる（太陽・ストーブ）。",
     exam:"「太陽から地球に熱が届く伝わり方は？」→ 放射。例と伝わり方の組み合わせがよく出る。"},
    {h:"② 温度の表し方 ～℃とK～",
     p:["ふだん使う温度は[[セルシウス温度]]です。水がこおる温度を0℃、水がふっとうする温度を100℃としています。",
        "温度を下げていくと、−273℃より低くはなりません。この、もっとも低い温度を[[絶対零度]]といいます。",
        "絶対零度を0として数えた温度を[[絶対温度]]といい、単位はケルビン（K）です。目もりの間かくはセルシウス温度と同じなので、セルシウス温度に273を足せば、絶対温度になります。"],
     sim:"sc15_kelvin",
     point:"絶対温度＝セルシウス温度＋273。0K＝−273℃（絶対零度）、273K＝0℃、373K＝100℃。",
     exam:"「27℃は何K？」→ 273＋27＝300K。「310Kは何℃？」→ 310−273＝37℃。"},
    {h:"③ 熱平衡・比熱・熱容量",
     p:["温度のちがう物をふれさせると、熱が高温の物から低温の物へ移り、やがて同じ温度になります。この状態を[[熱平衡]]といいます。外に熱がにげなければ、出した熱量と受け取った熱量は等しくなります。これを[[熱量保存の法則]]といいます。",
        "物質1gの温度を1℃上げるのに必要な熱量を[[比熱]]といいます。水の比熱は4.2で、とても大きいので、水はあたたまりにくく冷めにくい物質です。",
        "その物全体の温度を1℃上げるのに必要な熱量を[[熱容量]]といいます。熱容量は、質量×比熱で求めます。同じ鉄でも、重いなべほど熱容量は大きくなります。"],
     sim:"sc15_spec",
     point:"比熱が大きい＝あたたまりにくく冷めにくい（水がいちばん大きい）。熱容量＝質量×比熱。",
     exam:"「同じ熱を加えたとき、いちばん温度が上がりにくいのは？」→ 比熱がいちばん大きい水。"},
    {h:"④ 熱量の計算と、混ぜたときの温度",
     talk:[["S","計算問題、苦手なんだよね……。"],["T","式はひとつだけ。質量×比熱×温度変化よ。混ぜる問題は「出した熱＝もらった熱」と置くだけで解けるわ！"]],
     p:["物の温度を変えるのに必要な[[熱量]]は、質量×比熱×温度変化で求めます。単位はジュールです。",
        "たとえば、水200gを10℃から40℃にするには、200×4.2×30で、25200ジュールが必要です。",
        "60℃のお湯300gに、10℃の水200gを混ぜると、何℃になるでしょう。混ぜたあとの温度をt℃とおくと、お湯が出した熱と、水が受け取った熱が等しいので、300×（60−t）＝200×（t−10）となります。これを解くと、tは40℃です。",
        "答えは、かならず2つの温度の間になります。重いほうの温度に近くなるのもポイントです。"],
     sim:"sc15_mix",
     point:"熱量＝質量×比熱×温度変化。混合の問題は「高温が出した熱量＝低温が受け取った熱量」。答えはかならず2つの温度の間。",
     exam:"「80℃の湯400gと20℃の水200gを混ぜると？」→ 400×（80−t）＝200×（t−20）より t＝60℃。"},
    {h:"⑤ エネルギーの変換と保存",
     p:["エネルギーには、[[位置エネルギー]]、[[運動エネルギー]]、熱エネルギー、化学エネルギー、電気エネルギー、光エネルギーなどがあり、たがいに形を変えることができます。",
        "水力発電は、位置エネルギーが運動エネルギーに、さらに電気エネルギーに変わります。太陽電池は、光エネルギーを電気エネルギーに変えます。",
        "エネルギーは形を変えても、全体の量は変わりません。これを[[エネルギー保存の法則]]といいます。",
        "振り子では、いちばん高いところで位置エネルギーが最大、いちばん低いところで運動エネルギーが最大になります。2つの合計の[[力学的エネルギー]]は、いつも同じです。これを[[力学的エネルギー保存の法則]]といいます。"],
     sim:"sc15_pend",
     point:"位置エネルギー＋運動エネルギー＝力学的エネルギー（一定）。振り子の両はし＝位置エネルギー最大・速さ0、いちばん下＝運動エネルギー最大。",
     exam:"「水力発電のエネルギー変換は？」→ 位置 → 運動 → 電気。「振り子の最下点では？」→ 運動エネルギーが最大。"},
    {h:"⑥ 熱機関と熱効率",
     p:["自動車のエンジンや火力発電所のタービンのように、熱を仕事に変える装置を[[熱機関]]といいます。",
        "熱機関に与えた熱の全部が、仕事に変わるわけではありません。残りの熱は、まわりに捨てられます。与えた熱量のうち、仕事に変わった割合を[[熱効率]]といいます。",
        "熱効率は、仕事÷与えた熱量で求めます。たとえば、9000ジュールの熱で2700ジュールの仕事をすれば、熱効率は0.30、つまり30%です。熱効率は、かならず1より小さくなります。"],
     sim:"sc15_eff",
     point:"熱効率＝仕事÷与えた熱量。仕事＝与えた熱量−捨てた熱量。熱効率はかならず1（100%）より小さい。",
     exam:"「5000Jの熱で1500Jの仕事をする熱機関の熱効率は？」→ 1500÷5000＝0.30。"}
  ],
  quiz:[
    {q:"太陽から地球に熱が届くときの伝わり方はどれか。",c:["放射","伝導","対流","分散"],e:"赤外線などの電磁波で、真空でも伝わる。"},
    {q:"お風呂のお湯が上のほうから熱くなる熱の伝わり方はどれか。",c:["対流","伝導","放射","屈折"],e:"あたためられた水が軽くなって上へ動く。"},
    {q:"金属のなべの取っ手に、木やプラスチックが使われる理由はどれか。",c:["木やプラスチックは熱を伝えにくいから","木やプラスチックは熱を伝えやすいから","放射を強めるため","対流を起こすため"],e:"金属は伝導で熱をよく伝える。"},
    {q:"27℃は絶対温度で何Kか。",c:["300K","27K","246K","273K"],e:"273＋27＝300。"},
    {q:"絶対温度0Kは何℃か。",c:["−273℃","0℃","273℃","−100℃"],e:"絶対零度＝−273℃。"},
    {q:"同じ質量で同じ熱量を加えたとき、もっとも温度が上がりにくい物質はどれか。",c:["水","銅","鉄","アルミニウム"],e:"比熱がいちばん大きい（4.2）。"},
    {q:"鉄（比熱0.44 J/g・K）500gの熱容量はいくらか。",c:["220 J/K","0.44 J/K","44 J/K","440 J/K"],e:"500×0.44＝220。"},
    {q:"水（比熱4.2 J/g・K）200gを10℃から40℃にするのに必要な熱量はいくらか。",c:["25200 J","8400 J","2520 J","33600 J"],e:"200×4.2×30＝25200。"},
    {q:"振り子がいちばん低い位置にあるときについて、正しいものはどれか。",c:["運動エネルギーが最大","位置エネルギーが最大","速さが0","力学的エネルギーが0"],e:"高さ0で、そのぶん速さが最大。"},
    {q:"太陽電池のエネルギー変換として正しいものはどれか。",c:["光エネルギー → 電気エネルギー","化学エネルギー → 電気エネルギー","電気エネルギー → 光エネルギー","熱エネルギー → 位置エネルギー"],e:"光を直接電気に変える。"},
    {q:"5000Jの熱を吸収して1500Jの仕事をする熱機関の熱効率はいくらか。",c:["0.30","0.15","0.50","3.3"],e:"1500÷5000＝0.30。"},
    {q:"80℃の湯400gに20℃の水200gを加えると何℃になるか。（外に熱はにげないものとする）",c:["60℃","50℃","40℃","70℃"],e:"400×（80−t）＝200×（t−20） → 600t＝36000 → t＝60。",t:"n"},
    {q:"接触させた2つの物体について述べた文として正しいものはどれか。",c:["熱は高温の物体から低温の物体へ移動し、やがて同じ温度になる","熱は低温の物体から高温の物体へ移動する","2つの物体の温度差はしだいに大きくなる","熱容量の大きい物体の温度がかならず上がる"],e:"熱平衡になる。",t:"n"},
    {q:"ある熱機関が12000Jの熱を吸収し、7200Jを低温部分に放出した。この熱機関の熱効率はいくらか。",c:["0.40","0.60","0.20","0.30"],e:"仕事＝12000−7200＝4800。4800÷12000＝0.40。",t:"n"},
    {q:"水力発電におけるエネルギーの移り変わりとして正しいものはどれか。",c:["位置エネルギー → 運動エネルギー → 電気エネルギー","化学エネルギー → 電気エネルギー","光エネルギー → 電気エネルギー","熱エネルギー → 位置エネルギー → 電気エネルギー"],e:"高いところの水が流れ落ちて発電機を回す。",t:"n"}
  ]
});

SIMS.sc15_3ways = {
  title:"この熱の伝わり方はどれ？",
  html:`<div class="q3" style="font-size:22px;text-align:center;margin:6px 0 2px"></div><p class="q3t" style="text-align:center;font-weight:700;margin:0 0 6px"></p>
  <div class="simctl"><button data-w="伝導">伝導</button><button data-w="対流">対流</button><button data-w="放射">放射</button></div>
  <p class="simmsg"></p><div class="simctl"><button data-nx="1">次の例 ▶</button></div>`,
  init(el){
    const L=[["🍳","フライパンを火にかけると、取っ手のほうまで熱くなる","伝導","金属の中を熱が順に伝わる。"],
      ["🛁","お風呂をわかすと、上のほうからお湯が熱くなる","対流","あたたまった水が軽くなって上へ動く。"],
      ["☀️","太陽の熱が、宇宙を通って地球に届く","放射","宇宙には物質がほとんどないが、放射は赤外線で直接伝わる。"],
      ["🔥","ストーブの前に立つと、顔だけがあたたかい","放射","赤外線がまっすぐ飛んでくる。"],
      ["🌬️","エアコンの暖房で、部屋全体があたたまる","対流","あたたかい空気が動いて、部屋に広がる。"],
      ["🥄","熱いスープに金属のスプーンを入れると、柄まで熱くなる","伝導","固体の中を伝わる。"]];
    let i=0;const show=()=>{SV.q(el,".q3").textContent=L[i][0];SV.q(el,".q3t").textContent=L[i][1];SV.qa(el,"[data-w]").forEach(b=>b.classList.remove("on"));SV.msg(el,"伝導・対流・放射のどれかな？ タップしよう。")};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-w]");if(b){const ok=b.dataset.w===L[i][2];SV.qa(el,"[data-w]").forEach(x=>x.classList.toggle("on",x===b));
        SV.msg(el,(ok?"⭕ <b>正解！</b> ":"❌ 答えは <b>"+L[i][2]+"</b>。 ")+L[i][3]);return}
      if(ev.target.closest("[data-nx]")){i=(i+1)%L.length;show()}});show();
  }
};

SIMS.sc15_kelvin = {
  title:"℃ を動かして、K（ケルビン）を見よう",
  html:`<svg viewBox="0 0 360 150" role="img" aria-label="セルシウス温度と絶対温度"><rect x="30" y="60" width="300" height="16" rx="8" fill="#eee"/><rect class="bar" x="30" y="60" height="16" rx="8"/>
    <text x="30" y="96" font-size="11" fill="var(--sub)">−273℃</text><text x="268" y="96" font-size="11" fill="var(--sub)">0℃</text><text x="300" y="112" font-size="11" fill="var(--sub)">100℃</text>
    <line x1="280" y1="54" x2="280" y2="82" stroke="var(--sub)"/><line x1="330" y1="54" x2="330" y2="82" stroke="var(--sub)"/>
    <text class="c" x="100" y="38" font-size="22" font-weight="700" text-anchor="middle" fill="#e5533c"></text><text class="k" x="250" y="38" font-size="22" font-weight="700" text-anchor="middle" fill="#3d6fd6"></text>
    <text x="175" y="38" font-size="18" text-anchor="middle">＝</text><text class="ex" x="180" y="136" font-size="13" text-anchor="middle"></text></svg>
  <div class="simctl"><input type="range" min="-273" max="100" value="27" aria-label="セルシウス温度" style="width:85%"></div>
  <p class="simmsg"></p>`,
  init(el){
    const r=SV.q(el,"input");
    const draw=()=>{const c=+r.value,k=c+273,w=Math.max(4,k/373*300);const b=SV.q(el,".bar");b.setAttribute("width",w);b.setAttribute("fill",c<0?"#7fb1e8":"#f08a5d");
      SV.q(el,".c").textContent=c+"℃";SV.q(el,".k").textContent=k+"K";SV.q(el,".ex").textContent=`${c}＋273＝${k}`;
      SV.msg(el,c===-273?"<b>絶対零度</b>（0K）！ これより低い温度はない。":c===0?"0℃＝<b>273K</b>（水がこおる温度）":c===100?"100℃＝<b>373K</b>（水がふっとうする温度）":"℃に <b>273</b> を足すと K になる。目もりの間かくは同じ。")};
    r.addEventListener("input",draw);draw();
  }
};

SIMS.sc15_spec = {
  title:"同じ熱を加えると、どれだけ温度が上がる？",
  html:`<p style="font-size:13px;text-align:center;margin:0 0 4px">どれも 100g に、同じ 840ジュール の熱を加える</p>
  <svg viewBox="0 0 360 170" role="img" aria-label="比熱と温度上昇"><g class="bars"></g><line x1="20" y1="140" x2="340" y2="140" stroke="var(--sub)"/></svg>
  <div class="simctl"><button data-go="1">🔥 熱を加える</button></div>
  <p class="simmsg"></p>`,
  init(el){
    const M=[["水",4.2,"#5aa9e6"],["アルミニウム",0.88,"#b0b7c3"],["鉄",0.44,"#7d6b5d"],["銅",0.39,"#d0864a"]];
    const g=SV.q(el,".bars");g.innerHTML=M.map((m,i)=>{const x=30+i*80;return `<rect class="b${i}" x="${x}" y="140" width="56" height="0" fill="${m[2]}"/><text x="${x+28}" y="156" font-size="12" text-anchor="middle">${m[0]}</text><text x="${x+28}" y="168" font-size="10" text-anchor="middle" fill="var(--sub)">比熱 ${m[1]}</text><text class="v${i}" x="${x+28}" y="134" font-size="12" font-weight="700" text-anchor="middle"></text>`}).join("");
    SV.msg(el,"「熱を加える」をおしてみよう。");
    el.addEventListener("click",ev=>{if(!ev.target.closest("[data-go]"))return;
      M.forEach((m,i)=>{const dt=840/(100*m[1]);const h=dt*5;const r=SV.q(el,".b"+i);r.setAttribute("y",140-h);r.setAttribute("height",h);const v=SV.q(el,".v"+i);v.setAttribute("y",134-h);v.textContent="+"+(Math.round(dt*10)/10)+"℃"});
      SV.msg(el,"水は <b>2℃</b> しか上がらない！ <b>比熱が大きい</b>ほど、あたたまりにくい（そして冷めにくい）。温度変化＝熱量÷（質量×比熱）。")});
  }
};

SIMS.sc15_mix = {
  title:"お湯と水を混ぜると何℃になる？",
  html:`<svg viewBox="0 0 360 150" role="img" aria-label="湯と水を混ぜる"><rect x="20" y="30" width="80" height="90" rx="6" fill="none" stroke="var(--sub)"/><rect class="w1" x="22" width="76" fill="#f4a582"/>
    <rect x="140" y="30" width="80" height="90" rx="6" fill="none" stroke="var(--sub)"/><rect class="w2" x="142" width="76" fill="#92c5de"/>
    <text x="120" y="80" font-size="20" text-anchor="middle">＋</text><text x="240" y="80" font-size="20" text-anchor="middle">→</text>
    <rect x="260" y="30" width="80" height="90" rx="6" fill="none" stroke="var(--sub)"/><rect class="w3" x="262" width="76"/>
    <text class="l1" x="60" y="140" font-size="12" text-anchor="middle"></text><text class="l2" x="180" y="140" font-size="12" text-anchor="middle"></text><text class="l3" x="300" y="140" font-size="15" font-weight="700" text-anchor="middle"></text>
    <text x="60" y="22" font-size="12" text-anchor="middle" fill="#c0504d">お湯</text><text x="180" y="22" font-size="12" text-anchor="middle" fill="#3d6fd6">水</text><text x="300" y="22" font-size="12" text-anchor="middle">混ぜたあと</text></svg>
  <div class="simctl" style="font-size:13px">お湯　質量<input class="m1" type="range" min="100" max="500" step="100" value="300" aria-label="お湯の質量"> 温度<input class="t1" type="range" min="40" max="90" step="10" value="60" aria-label="お湯の温度"></div>
  <div class="simctl" style="font-size:13px">水　　質量<input class="m2" type="range" min="100" max="500" step="100" value="200" aria-label="水の質量"> 温度<input class="t2" type="range" min="0" max="30" step="10" value="10" aria-label="水の温度"></div>
  <p class="simmsg"></p>`,
  init(el){
    const v=c=>+SV.q(el,"."+c).value;
    const draw=()=>{const m1=v("m1"),t1=v("t1"),m2=v("m2"),t2=v("t2"),t=(m1*t1+m2*t2)/(m1+m2),tr=Math.round(t*10)/10;
      const set=(c,m)=>{const h=m/500*86;const r=SV.q(el,"."+c);r.setAttribute("y",118-h);r.setAttribute("height",h)};set("w1",m1);set("w2",m2);set("w3",m1+m2>500?500:m1+m2);
      const k=(t-0)/90;SV.q(el,".w3").setAttribute("fill",`rgb(${Math.round(146+(244-146)*k)},${Math.round(197+(165-197)*k)},${Math.round(222+(130-222)*k)})`);
      SV.q(el,".l1").textContent=`${m1}g ${t1}℃`;SV.q(el,".l2").textContent=`${m2}g ${t2}℃`;SV.q(el,".l3").textContent=`${tr}℃`;
      SV.msg(el,`出した熱＝もらった熱：<b>${m1}×（${t1}−t）＝${m2}×（t−${t2}）</b><br>→ t＝<b>${tr}℃</b>（${t2}℃と${t1}℃の間。重いほうの温度に近い）`)};
    SV.qa(el,"input").forEach(i=>i.addEventListener("input",draw));draw();
  }
};

SIMS.sc15_pend = {
  title:"振り子を動かして、エネルギーを見よう",
  html:`<svg viewBox="0 0 360 190" role="img" aria-label="振り子のエネルギー"><line x1="110" y1="14" x2="110" y2="14" stroke="var(--sub)"/><circle cx="110" cy="14" r="3"/>
    <line class="str" x1="110" y1="14" stroke="var(--ink)" stroke-width="2"/><circle class="bob" r="12" fill="#e5533c"/><line x1="20" y1="144" x2="200" y2="144" stroke="var(--sub)" stroke-dasharray="4 4"/><text x="22" y="158" font-size="10" fill="var(--sub)">高さの基準</text>
    <rect x="230" y="20" width="28" height="140" fill="#eee"/><rect class="pe" x="230" width="28" fill="#3d6fd6"/><rect x="280" y="20" width="28" height="140" fill="#eee"/><rect class="ke" x="280" width="28" fill="#e5533c"/>
    <text x="244" y="176" font-size="11" text-anchor="middle">位置</text><text x="294" y="176" font-size="11" text-anchor="middle">運動</text>
    <text class="vp" x="244" y="14" font-size="11" text-anchor="middle"></text><text class="vk" x="294" y="14" font-size="11" text-anchor="middle"></text><text x="330" y="96" font-size="11" text-anchor="middle">合計</text><text x="330" y="112" font-size="13" font-weight="700" text-anchor="middle">10J</text></svg>
  <div class="simctl"><span style="font-size:13px">左</span><input type="range" min="-45" max="45" value="-45" aria-label="振り子の位置" style="width:70%"><span style="font-size:13px">右</span></div>
  <div class="simctl"><button data-sw="1">▶ ゆらす</button></div>
  <p class="simmsg"></p>`,
  init(el){
    const r=SV.q(el,"input"),L=130,c45=1-Math.cos(45*Math.PI/180);let tm=null;
    const draw=()=>{const d=+r.value,a=d*Math.PI/180,x=110+L*Math.sin(a),y=14+L*Math.cos(a);SV.q(el,".str").setAttribute("x2",x);SV.q(el,".str").setAttribute("y2",y);const b=SV.q(el,".bob");b.setAttribute("cx",x);b.setAttribute("cy",y);
      const pe=10*(1-Math.cos(a))/c45,ke=10-pe;const s=(c,e)=>{const h=e/10*140;const q=SV.q(el,"."+c);q.setAttribute("y",160-h);q.setAttribute("height",h)};s("pe",pe);s("ke",ke);
      SV.q(el,".vp").textContent=pe.toFixed(1)+"J";SV.q(el,".vk").textContent=ke.toFixed(1)+"J";
      SV.msg(el,Math.abs(d)>=44?"<b>両はし</b>：いちばん高い → 位置エネルギー最大、一瞬止まる（運動エネルギー0）。":Math.abs(d)<=2?"<b>いちばん下</b>：位置エネルギー0 → 運動エネルギー最大（いちばん速い）。":"位置エネルギーと運動エネルギーが入れかわる。<b>合計はいつも10J</b>（力学的エネルギー保存）。")};
    r.addEventListener("input",draw);
    el.addEventListener("click",ev=>{if(!ev.target.closest("[data-sw]"))return;if(tm){clearInterval(tm);tm=null;return}if(SV.reduce())return;let t=0;tm=setInterval(()=>{t+=0.06;r.value=Math.round(-45*Math.cos(t));draw();if(t>6*Math.PI||!el.isConnected){clearInterval(tm);tm=null}},40)});
    draw();
  }
};

SIMS.sc15_eff = {
  title:"熱効率を計算しよう",
  html:`<p style="font-size:13px;text-align:center;margin:0 0 4px">与えた熱量 Q＝10000ジュール</p>
  <svg viewBox="0 0 360 90" role="img" aria-label="熱効率"><rect x="20" y="20" width="320" height="34" fill="#eee"/><rect class="w" x="20" y="20" height="34" fill="#2f9e44"/><rect class="q2" y="20" height="34" fill="#f4a582"/>
    <text class="tw" y="42" font-size="12" fill="#fff" text-anchor="middle"></text><text class="tq" y="42" font-size="12" text-anchor="middle"></text><text class="te" x="180" y="80" font-size="15" font-weight="700" text-anchor="middle"></text></svg>
  <div class="simctl"><span style="font-size:13px">仕事</span><input type="range" min="1000" max="6000" step="500" value="3000" aria-label="仕事" style="width:70%"></div>
  <p class="simmsg"></p>`,
  init(el){
    const r=SV.q(el,"input"),Q=10000;
    const draw=()=>{const W=+r.value,ww=W/Q*320;SV.q(el,".w").setAttribute("width",ww);const q2=SV.q(el,".q2");q2.setAttribute("x",20+ww);q2.setAttribute("width",320-ww);
      const tw=SV.q(el,".tw");tw.setAttribute("x",20+ww/2);tw.textContent="仕事 "+W;const tq=SV.q(el,".tq");tq.setAttribute("x",20+ww+(320-ww)/2);tq.textContent="捨てた熱 "+(Q-W);
      const e=W/Q;SV.q(el,".te").textContent=`熱効率 ＝ ${W}÷${Q} ＝ ${e.toFixed(2)}（${Math.round(e*100)}%）`;
      SV.msg(el,"熱の一部は、かならずまわりに捨てられる。だから熱効率は <b>1（100%）より小さい</b>。仕事＝与えた熱量−捨てた熱量。")};
    r.addEventListener("input",draw);draw();
  }
};
