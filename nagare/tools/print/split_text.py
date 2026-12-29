"""確認テキスト（pdf/kagaku-kakunin-text.pdf）を、単元ごとの nagare/print/text_uNN.pdf に分ける。
確認テキストを直したら、もう一度  python3 split_text.py  を動かす。必要：pip install pypdf"""
import re
from pathlib import Path
from pypdf import PdfReader, PdfWriter
root = Path(__file__).resolve().parents[3]
r = PdfReader(root / "pdf/kagaku-kakunin-text.pdf")
start = {}
for i, p in enumerate(r.pages):
    m = re.match(r"\s*SC-(\d+)", p.extract_text() or "")
    if m and i > 1:
        start.setdefault(int(m[1]), i)
assert sorted(start) == list(range(1, 20)), sorted(start)
out = root / "nagare/print"
out.mkdir(exist_ok=True)
for n in range(1, 20):
    end = start.get(n + 1, len(r.pages) - 1)  # 最後のページは奥付
    w = PdfWriter()
    for i in range(start[n], end):
        w.add_page(r.pages[i])
    w.add_metadata({"/Title": f"科学と人間生活 確認テキスト 単元{n}"})
    w.compress_identical_objects(remove_orphans=True)
    w.write(out / f"text_u{n:02}.pdf")
    print(f"単元{n}: {start[n]+1}〜{end}ページ")
