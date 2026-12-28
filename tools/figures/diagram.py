"""文章示意圖的積木。圖是內嵌 SVG，樣式在 src/styles/global.css 的 .diagram，深淺色跟著網站切換。

一篇文章一支腳本（tools/figures/<slug>.py），最後呼叫 save()，每張圖存成
src/data/figures/<slug>/<第幾張>.html，並印出要貼進 Inkdrop 筆記（和草稿）的占位行。
改圖只要重跑腳本，筆記不用動：

    python3 tools/figures/<slug>.py

顏色有固定意思，同一篇裡同一個顏色只代表同一種東西：
    b 藍、c 青綠、v 紫：並列的三類　　a 黃：起點、判準、依據　　r 紅：出錯、漏掉、停住
    不給顏色：一般步驟
文字超出框會直接報錯，不要用縮小字級解決，改短文字或加寬框。
"""
import html
import math
import re
import sys
from pathlib import Path

W = 796  # 跟內文同寬，桌機上 1:1，字才不會被縮小
FIGURES = Path(__file__).resolve().parents[2] / 'src/data/figures'


def width(s, size):
    return sum(size if ord(c) > 0x2E7F or c in '「」，。：？' else size * 0.58 for c in s)


def text(x, y, s, cls='', size=15, mid=True, limit=None):
    """一行字。cls：顏色代號、s 小字說明、n 不加粗、h 大標"""
    if limit and width(s, size) > limit:
        sys.exit(f'文字超出框：{s}（約 {width(s, size):.0f}，只有 {limit}）')
    anchor = ' text-anchor="middle"' if mid else ''
    return f'<text x="{x:g}" y="{y:g}" class="{cls}"{anchor}>{html.escape(s)}</text>'


def box(x, y, w, h, title, sub='', cls='', title_cls=''):
    """框：一行標題，下面零到多行小字"""
    lines = [sub] if isinstance(sub, str) and sub else list(sub or [])
    top = y + h / 2 - len(lines) * 10 + 5.5
    out = f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="9" class="{cls}"/>'
    out += text(x + w / 2, top, title, title_cls or cls, 15, True, w - 10)
    return out + ''.join(text(x + w / 2, top + 21 + 20 * i, q, 's', 13, True, w - 10) for i, q in enumerate(lines))


def group(x, y, w, h):
    """虛線外框，把同一類的框圈起來"""
    return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="12" class="da" style="fill:none"/>'


def card(x, y, w, h, cls):
    """上緣有色條的大卡片"""
    return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="12"/><path d="M{x + 12:g} {y:g} H{x + w - 12:g}" class="ln {cls}" style="stroke-width:3.5"/>'


def arrow(points, cls='', dashed=False, head=True):
    """折線箭頭。dashed：間接、推測、沒走的路"""
    (x1, y1), (x2, y2) = points[-2:]
    length = math.hypot(x2 - x1, y2 - y1)
    dx, dy = (x2 - x1) / length, (y2 - y1) / length
    end = (x2 - dx * 7, y2 - dy * 7) if head else (x2, y2)
    d = 'M' + ' L'.join(f'{a:g} {b:g}' for a, b in [*points[:-1], end])
    out = f'<path d="{d}" class="ln {cls}{" da" if dashed else ""}"/>'
    if head:
        a, b = x2 - dx * 9, y2 - dy * 9
        out += f'<path d="M{x2:g} {y2:g} L{a - dy * 5:g} {b + dx * 5:g} L{a + dy * 5:g} {b - dx * 5:g} Z" class="hd {cls}"/>'
    return out


def figure(h, label, body, caption):
    """label：給看不到圖的人，講完整結論。caption：圖說，講怎麼讀、這張在證明什麼"""
    return (f'<figure class="diagram"><div><svg viewBox="0 0 {W} {h}" role="img" aria-label="{html.escape(label)}">{body}</svg></div>'
            f'<figcaption>{html.escape(caption)}</figcaption></figure>')


def save(script, figures):
    slug = Path(script).stem
    out = FIGURES / slug
    out.mkdir(parents=True, exist_ok=True)
    for n, svg in enumerate(figures, 1):
        (out / f'{n}.html').write_text(svg + '\n', encoding='utf8')
        caption = re.search(r'<figcaption>(.*?)</figcaption>', svg)[1]
        print(f'<figure class="diagram" data-figure="{slug}/{n}">{caption}</figure>')
