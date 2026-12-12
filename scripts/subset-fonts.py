"""마루부리 서브셋 생성.

페이지 문구를 바꾸면 다시 실행하세요. 원본 woff2 폴더를 인자로 받습니다.
  pip install fonttools brotli
  python scripts/subset-fonts.py <MaruBuri woff2 폴더>
원본은 https://www.npmjs.com/package/@kfonts/maruburi 또는 네이버 한글한글 아름답게에서 받을 수 있습니다.
"""
import pathlib
import sys

from fontTools import subset

root = pathlib.Path(__file__).resolve().parent.parent
src_dir = pathlib.Path(sys.argv[1])
text = set()
for path in list((root / "src").rglob("*.ts*")) + [root / "index.html"]:
    text |= set(path.read_text(encoding="utf-8"))
text |= set("0123456789 .,:;!?()~-–—'\"·월일년시분")
text = "".join(sorted(c for c in text if c.isprintable()))

out_dir = root / "public" / "fonts"
out_dir.mkdir(parents=True, exist_ok=True)
for weight in ("Light", "Regular", "SemiBold"):
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    font = subset.load_font(str(src_dir / f"MaruBuri-{weight}.woff2"), opts)
    sub = subset.Subsetter(opts)
    sub.populate(text=text)
    sub.subset(font)
    out = out_dir / f"MaruBuri-{weight}.subset.woff2"
    subset.save_font(font, str(out), opts)
    print(out.name, out.stat().st_size // 1024, "KB")
