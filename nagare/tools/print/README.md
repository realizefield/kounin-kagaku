# 確認テストとテキストのプリント

各単元のページのボタンから開くPDFを作ります。できたPDFは `nagare/print/` に入ります。

| ファイル | 中身 | 作り方 |
|---|---|---|
| `text_uNN.pdf` | 確認テキスト（`pdf/kagaku-kakunin-text.pdf`）の、その単元のページ | `python3 split_text.py`（pypdf が必要） |
| `test_uNN.pdf`・`test_all.pdf` | 確認テスト（1単元10問、A4 1枚） | `NODE_PATH=$(npm root -g) node gen.js [単元番号…]` |
| `ans_uNN.pdf`・`ans_all.pdf` | 答えと解説（A4 1枚） | 同上 |

- 問題は `t1.js`（1〜7）・`t2.js`（8〜13）・`t3.js`（14〜19）、図は `figs.js`。書き方は `t1.js` の先頭にあります。
- 1つの単元を直したあとは、番号をつけずに `node gen.js` を動かすと、全単元のPDFもいっしょに新しくなります。文字の大きさは、A4におさまるように自動で決まります。
- `node check.js` で、4択テスト・年度別の類題・確認テキスト・演習テキストと文章が似ている問題をさがせます。
