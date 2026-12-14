"""
홈페이지 Latest News → 인스타그램용 뉴스카드(1080×1080 PNG, 영어·한국어 2장) + 캡션(.txt) 생성

사용법 (e-mecha 폴더에서):
    python tools/news_cards.py          # 최신 소식 1건
    python tools/news_cards.py 3        # 최신 소식 3건
    python tools/news_cards.py --all    # 전체

결과는 Homepage/instagram-cards/ 에 저장됩니다 (홈페이지 저장소 밖이라 사이트에는 올라가지 않음).
필요: Pillow, Node.js (content.js 를 읽기 위해), 맑은 고딕 글꼴(Windows 기본)
"""
import json
import os
import subprocess
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(os.path.dirname(ROOT), "instagram-cards")
SITE = "https://emecha.scnu.ac.kr/"
FONT = r"C:\Windows\Fonts\malgun.ttf"
FONT_B = r"C:\Windows\Fonts\malgunbd.ttf"

# 홈페이지 style.css 색상
ACCENT, ACCENT_INK, INK, SURFACE, MUTED = "#b3121b", "#8e1016", "#1b1b19", "#faf8f4", "#6b6b66"
TYPE = {
    "ko": {"publication": "논문 · 발표", "award": "수상", "people": "구성원", "grant": "연구과제",
           "patent": "특허", "teaching": "교육"},
    "en": {"publication": "Publication", "award": "Award", "people": "People", "grant": "Grant",
           "patent": "Patent", "teaching": "Teaching"},
}
HEAD = {
    "ko": ("에너지메카트로닉스연구실", "Energy Mechatronics Lab. · 국립순천대학교 전기공학과"),
    "en": ("Energy Mechatronics Lab.", "Dept. of Electrical Engineering, Sunchon National University"),
}
TAGS = {"publication": "#논문 #학술대회", "award": "#수상", "people": "#연구실소식", "grant": "#연구과제",
        "patent": "#특허 #기술이전", "teaching": "#비교과 #교육"}
S = 1080


def load_news():
    js = ("global.window={};require(process.argv[1]);"
          "process.stdout.write(JSON.stringify(window.LAB.news))")
    out = subprocess.run(["node", "-e", js, os.path.join(ROOT, "assets", "js", "content.js")],
                         capture_output=True, check=True)
    return json.loads(out.stdout.decode("utf-8"))


def wrap(draw, text, font, width):
    """띄어쓰기 단위로 줄바꿈, 한 단어가 너무 길면 글자 단위로 자름"""
    lines, cur = [], ""
    for word in text.split(" "):
        test = f"{cur} {word}".strip()
        if draw.textlength(test, font=font) <= width:
            cur = test
            continue
        if cur:
            lines.append(cur)
        cur = ""
        for ch in word:
            if draw.textlength(cur + ch, font=font) > width:
                lines.append(cur)
                cur = ""
            cur += ch
    if cur:
        lines.append(cur)
    return lines


def txt(item, lang):
    t = item["text"]
    return t.get(lang) or t["ko"] if isinstance(t, dict) else t


def card(item, path, lang):
    im = Image.new("RGB", (S, S), SURFACE)
    d = ImageDraw.Draw(im)
    f = lambda size, bold=True: ImageFont.truetype(FONT_B if bold else FONT, size)

    # 머리: 교표 + 연구실 이름
    logo = Image.open(os.path.join(ROOT, "assets", "img", "emblem.png")).convert("RGBA")
    logo = logo.resize((int(logo.width * 96 / logo.height), 96))
    im.paste(logo, (80, 70), logo)
    x = 80 + logo.width + 26
    d.text((x, 74), HEAD[lang][0], font=f(40), fill=INK)
    d.text((x, 128), HEAD[lang][1], font=f(24, False), fill=MUTED)
    d.rectangle((80, 200, S - 80, 206), fill=ACCENT)

    # 분류 배지 + 날짜
    label = TYPE[lang].get(item.get("type"), "News")
    lf = f(30)
    w = d.textlength(label, font=lf)
    d.rounded_rectangle((80, 250, 80 + w + 56, 306), radius=28, fill=ACCENT)
    d.text((108, 278), label, font=lf, fill="white", anchor="lm")
    d.text((S - 80, 278), item.get("date", ""), font=f(32), fill=ACCENT_INK, anchor="rm")

    # 본문: 상자(80~1000 × 350~900)에 들어가도록 글자 크기를 줄여 가며 맞춤
    text = txt(item, lang)
    for size in range(60, 27, -2):
        bf = f(size)
        lines = wrap(d, text, bf, S - 160)
        lh = int(size * 1.45)
        if len(lines) * lh <= 540:
            break
    y = 350
    for line in lines:
        d.text((80, y), line, font=bf, fill=INK)
        y += lh

    # 바닥 띠
    d.rectangle((0, S - 120, S, S), fill=ACCENT)
    d.text((80, S - 60), "Latest News", font=f(30), fill="white", anchor="lm")
    d.text((S - 80, S - 60), SITE.split("//")[1].rstrip("/"), font=f(30, False), fill="white", anchor="rm")
    im.save(path)


def caption(item):
    link = item.get("link") or ""
    link = link if link.startswith("http") else SITE + link
    return (f"{txt(item, 'en')}\n\n{txt(item, 'ko')}\n\nMore · 자세히 보기: {link}\n\n"
            f"#SunchonNationalUniversity #ElectricalEngineering #EnergyMechatronicsLab #국립순천대학교 #순천대 #전기공학과 #에너지메카트로닉스연구실 {TAGS.get(item.get('type'), '')}\n")


def main():
    news = load_news()
    arg = sys.argv[1] if len(sys.argv) > 1 else "1"
    items = news if arg == "--all" else news[:int(arg)]
    os.makedirs(OUT, exist_ok=True)
    for i, it in enumerate(items, 1):
        base = os.path.join(OUT, f"{i:02d}_{it.get('date', '').replace('.', '')}_{it.get('type', 'news')}")
        for n, lang in ((1, "en"), (2, "ko")):  # 인스타그램 슬라이드 순서: 영어 → 한국어
            card(it, f"{base}_{n}{lang}.png", lang)
        with open(base + ".txt", "w", encoding="utf-8") as fh:
            fh.write(caption(it))
        print(base)


if __name__ == "__main__":
    main()
