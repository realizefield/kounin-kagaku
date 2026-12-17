/* =========================================================
   高認 科学と人間生活 GAMBA ― データ部分
   単元は units/scNN.js に1ファイルずつ。node build.js で index.html ができます。
   書き方：
     [[語句]]         … 赤シートで隠れる重要語句（タップで説明）
     [[表示=見出し語]] … 表示と、説明の見出し語がちがうとき
     ((語句))         … 隠さないが、タップで説明が出る語句
     {漢字:よみ}       … ふりがな
     **太字**
   各カード：h 見出し / p 説明文 / sim さわれる図解の名前（SIMS） / point ここが大事 / exam テストに出る
   4択：c の最初が正解（表示時にシャッフル）。t:"n" は高認形式。
   音声：VOICEVOX:四国めたん（tools/gen-audio.js）
   ========================================================= */

const TERMS = {};
const UNITS = [];
const SIMS = {};
const GROUPS = [
  ["物質の科学", u => u.no <= 11],
  ["光と熱", u => u.no >= 12 && u.no <= 15],
  ["宇宙・地球", u => u.no >= 16]
];
/* さわれる図解の小道具 */
const SV = {
  q: (el, s) => el.querySelector(s),
  qa: (el, s) => [...el.querySelectorAll(s)],
  msg: (el, t) => { const m = el.querySelector(".simmsg"); if (m) m.innerHTML = t; },
  ns: "http://www.w3.org/2000/svg",
  reduce: () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches
};
/* まだ新しい形になっていない単元（もとのページへリンク）。新しく作ったら units/ に入れ、ここから消す */
const LEGACY = [
  [4,"栄養素と炭水化物","SC04_intro.html"],[5,"タンパク質","SC05_intro.html"],[6,"油脂・無機質・ビタミン","SC06_intro.html"],
  [7,"プラスチックの種類と性質","SC07_intro.html"],[8,"リサイクル（3R）","SC08_intro.html"],[9,"天然繊維","SC09_intro.html"],
  [10,"化学繊維","SC10_intro.html"],[11,"界面活性剤","SC11_intro.html"],[12,"光の反射","SC12_intro.html"],[13,"光の屈折","SC13_intro.html"],
  [14,"光の分散・電磁波","SC14_intro.html"],[15,"熱とエネルギー","sc15.html"],[16,"太陽と地球①　天体の運動と暦","SC16_intro.html"],
  [17,"太陽と地球②　太陽活動・大気・熱収支","SC17_intro.html"],[18,"火山と地震","SC18_intro.html"],[19,"大気・気象","SC19_intro.html"]
].map(([no,title,href])=>({id:"SC"+String(no).padStart(2,"0"),no,title,href:"../"+href}));
