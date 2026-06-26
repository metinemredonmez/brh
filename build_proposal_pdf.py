"""
Borhan Tekstil A.Ş. — E-Ticaret + AI Virtual Try-On
Geliştirici Teklif Belgesi (Vendor Proposal)
Stil: Borhan Holding kurumsal kimliği (lacivert + altın aksent)
"""

from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm, mm
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY, TA_RIGHT
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle,
    KeepTogether, Frame, PageTemplate, BaseDocTemplate, NextPageTemplate
)
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

# ─────── Türkçe karakter desteği için Arial TTF kaydı
ARIAL      = "/System/Library/Fonts/Supplemental/Arial.ttf"
ARIAL_B    = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
ARIAL_I    = "/System/Library/Fonts/Supplemental/Arial Italic.ttf"
ARIAL_BI   = "/System/Library/Fonts/Supplemental/Arial Bold Italic.ttf"
pdfmetrics.registerFont(TTFont("Helvetica",            ARIAL))
pdfmetrics.registerFont(TTFont("Helvetica-Bold",       ARIAL_B))
pdfmetrics.registerFont(TTFont("Helvetica-Oblique",    ARIAL_I))
pdfmetrics.registerFont(TTFont("Helvetica-BoldOblique",ARIAL_BI))
from reportlab.pdfbase.pdfmetrics import registerFontFamily
registerFontFamily("Helvetica", normal="Helvetica", bold="Helvetica-Bold",
                   italic="Helvetica-Oblique", boldItalic="Helvetica-BoldOblique")

# Borhan Holding renk paleti
NAVY      = colors.HexColor("#0E2138")
NAVY_DARK = colors.HexColor("#0A1828")
GOLD      = colors.HexColor("#D4A84A")
GOLD_LT   = colors.HexColor("#E6C87A")
CREAM     = colors.HexColor("#FAF7EE")
GRAY_LT   = colors.HexColor("#F4F4F4")
GRAY_MD   = colors.HexColor("#D8D8D8")
TEXT_DARK = colors.HexColor("#1F2937")
TEXT_GRAY = colors.HexColor("#475569")

OUTPUT = "/Users/emre/Desktop/borhan-holding/Borhan_Tekstil_E-Ticaret_AI_Teklif.pdf"

# ───────────────────────────── Stiller
styles = getSampleStyleSheet()

H1 = ParagraphStyle("H1", parent=styles["Heading1"], fontName="Helvetica-Bold",
                   fontSize=22, leading=26, textColor=NAVY, spaceBefore=0, spaceAfter=8)
H2 = ParagraphStyle("H2", parent=styles["Heading2"], fontName="Helvetica-Bold",
                   fontSize=14, leading=18, textColor=NAVY, spaceBefore=14, spaceAfter=6)
H3 = ParagraphStyle("H3", parent=styles["Heading3"], fontName="Helvetica-Bold",
                   fontSize=11, leading=15, textColor=NAVY, spaceBefore=8, spaceAfter=4)
BODY = ParagraphStyle("Body", parent=styles["Normal"], fontName="Helvetica",
                     fontSize=9.5, leading=14, textColor=TEXT_DARK, alignment=TA_JUSTIFY,
                     spaceAfter=6)
BODY_SM = ParagraphStyle("BodySM", parent=BODY, fontSize=8.5, leading=12)
BULLET = ParagraphStyle("Bullet", parent=BODY, leftIndent=14, bulletIndent=2,
                       spaceAfter=2)
COVER_TITLE = ParagraphStyle("CTitle", parent=styles["Title"], fontName="Helvetica-Bold",
                             fontSize=42, leading=46, textColor=colors.white, alignment=TA_LEFT)
COVER_TITLE_GOLD = ParagraphStyle("CTitleG", parent=COVER_TITLE, textColor=GOLD)
COVER_SUB = ParagraphStyle("CSub", parent=BODY, fontSize=12, leading=16,
                           textColor=colors.white, alignment=TA_LEFT)
COVER_QUOTE = ParagraphStyle("CQuote", parent=BODY, fontSize=10, leading=14,
                             textColor=GOLD_LT, alignment=TA_LEFT, fontName="Helvetica-Oblique")
NOTE_BOX = ParagraphStyle("Note", parent=BODY, fontSize=9, leading=13,
                         textColor=NAVY_DARK, leftIndent=8, rightIndent=8,
                         spaceBefore=4, spaceAfter=4)
TOC_NUM = ParagraphStyle("TocNum", parent=BODY, fontName="Helvetica-Bold",
                        fontSize=12, textColor=GOLD)
TOC_ITEM = ParagraphStyle("TocItem", parent=BODY, fontSize=11, leading=18, textColor=NAVY)
TOC_PAGE = ParagraphStyle("TocPage", parent=BODY, fontSize=11, leading=18, textColor=TEXT_GRAY,
                         alignment=TA_RIGHT)

# ───────────────────────────── Header / Footer / Cover

def draw_header_footer(canv, doc):
    canv.saveState()
    w, h = A4
    # Top header line (navy + gold)
    canv.setFillColor(NAVY)
    canv.rect(0, h - 1.4*cm, w, 1.4*cm, fill=1, stroke=0)
    canv.setFillColor(GOLD)
    canv.rect(0, h - 1.45*cm, w, 0.05*cm, fill=1, stroke=0)
    # Header text
    canv.setFillColor(colors.white)
    canv.setFont("Helvetica-Bold", 9)
    canv.drawString(2*cm, h - 0.95*cm, "BORHAN HOLDİNG")
    canv.setFont("Helvetica", 8.5)
    canv.setFillColor(GOLD_LT)
    canv.drawRightString(w - 2*cm, h - 0.95*cm,
                         "Borhan Tekstil — E-Ticaret & AI Virtual Try-On Teklifi  •  2026")
    # Footer
    canv.setFillColor(GRAY_MD)
    canv.setLineWidth(0.4)
    canv.line(2*cm, 1.3*cm, w - 2*cm, 1.3*cm)
    canv.setFont("Helvetica", 8)
    canv.setFillColor(TEXT_GRAY)
    canv.drawCentredString(w/2, 0.85*cm,
        f"Sayfa {doc.page}   |   Gizlilik: Şirket İçi Kullanım   |   Versiyon 1.0")
    canv.restoreState()


def draw_cover(canv, doc):
    canv.saveState()
    w, h = A4
    # Background full navy
    canv.setFillColor(NAVY_DARK)
    canv.rect(0, 0, w, h, fill=1, stroke=0)
    # Gold left accent
    canv.setFillColor(GOLD)
    canv.rect(2*cm, 4*cm, 0.18*cm, h - 7*cm, fill=1, stroke=0)
    # Top thin gold bar
    canv.setFillColor(GOLD)
    canv.rect(0, h - 0.25*cm, w, 0.25*cm, fill=1, stroke=0)
    # Bottom thin gold bar
    canv.rect(0, 0, w, 0.25*cm, fill=1, stroke=0)

    # Title block
    canv.setFillColor(colors.white)
    canv.setFont("Helvetica-Bold", 44)
    canv.drawString(2.6*cm, h - 6*cm, "BORHAN")
    canv.setFillColor(GOLD)
    canv.drawString(2.6*cm, h - 7.6*cm, "TEKSTİL")

    # Subtitle
    canv.setFillColor(colors.white)
    canv.setFont("Helvetica", 13)
    canv.drawString(2.6*cm, h - 9.4*cm, "E-Ticaret Sitesi + AI Virtual Try-On Modülü")
    canv.setFont("Helvetica-Oblique", 11)
    canv.setFillColor(GOLD_LT)
    canv.drawString(2.6*cm, h - 10.2*cm, "Geliştirici Teklif Belgesi  •  Vendor Proposal")

    # Divider
    canv.setStrokeColor(GOLD)
    canv.setLineWidth(0.6)
    canv.line(2.6*cm, h - 11*cm, 12*cm, h - 11*cm)

    # Quote
    canv.setFillColor(colors.white)
    canv.setFont("Helvetica-Oblique", 10)
    canv.drawString(2.6*cm, h - 11.7*cm,
        "“Tekstilden dijitale — Türkiye'nin AI destekli ilk markası olma fırsatı.”")

    # Footer info
    canv.setFillColor(GRAY_MD)
    canv.setFont("Helvetica", 9)
    canv.drawString(2.6*cm, 3.2*cm, "Hazırlanma Tarihi: Nisan 2026")
    canv.drawString(2.6*cm, 2.7*cm, "Versiyon: 1.0   |   Gizlilik: Şirket İçi")
    canv.drawRightString(w - 2.6*cm, 2.7*cm, "borhantekstil.com")
    canv.restoreState()


# ───────────────────────────── Yardımcı bileşenler

def section_title(num, title):
    """Numbered section title with gold accent line."""
    txt = f'<font color="#D4A84A" name="Helvetica-Bold">{num}.</font>  {title}'
    p = Paragraph(txt, H1)
    line = Table([[""]], colWidths=[4*cm], rowHeights=[2])
    line.setStyle(TableStyle([
        ("LINEBELOW", (0,0), (-1,-1), 1.5, GOLD),
    ]))
    return [p, Spacer(1, 2), line, Spacer(1, 8)]


def stat_box(rows):
    """Top metric boxes, e.g. [('2026','Hazırlık'), ...]."""
    cells = [[Paragraph(f'<para align="center"><font size="20" color="#0E2138"><b>{v}</b></font></para>', BODY)
              for v, _ in rows]]
    cells.append([Paragraph(f'<para align="center"><font size="8" color="#475569">{lbl}</font></para>', BODY_SM)
                 for _, lbl in rows])
    n = len(rows)
    col_w = (17*cm)/n
    t = Table(cells, colWidths=[col_w]*n, rowHeights=[1.4*cm, 0.65*cm])
    t.setStyle(TableStyle([
        ("BOX", (0,0), (-1,-1), 0.6, GRAY_MD),
        ("INNERGRID", (0,0), (-1,-1), 0.4, GRAY_MD),
        ("BACKGROUND", (0,0), (-1,0), CREAM),
        ("VALIGN", (0,0), (-1,-1), "MIDDLE"),
        ("LEFTPADDING", (0,0), (-1,-1), 4),
        ("RIGHTPADDING", (0,0), (-1,-1), 4),
    ]))
    return t


def section_banner(text):
    """Gold-on-navy banner used as sub-section heading."""
    t = Table([[Paragraph(f'<font color="white"><b>{text}</b></font>', BODY)]],
              colWidths=[17*cm], rowHeights=[0.7*cm])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0,0), (-1,-1), NAVY),
        ("LEFTPADDING", (0,0), (-1,-1), 10),
        ("VALIGN", (0,0), (-1,-1), "MIDDLE"),
        ("LINEBEFORE", (0,0), (0,-1), 3, GOLD),
    ]))
    return t


def callout_box(text, bg=CREAM, border=GOLD):
    p = Paragraph(text, NOTE_BOX)
    t = Table([[p]], colWidths=[17*cm])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0,0), (-1,-1), bg),
        ("LINEBEFORE", (0,0), (0,-1), 3, border),
        ("LEFTPADDING", (0,0), (-1,-1), 12),
        ("RIGHTPADDING", (0,0), (-1,-1), 10),
        ("TOPPADDING", (0,0), (-1,-1), 8),
        ("BOTTOMPADDING", (0,0), (-1,-1), 8),
    ]))
    return t


def data_table(header, rows, col_widths=None, header_bg=NAVY, zebra=True, font_size=9):
    """Standard data table with navy header + zebra rows."""
    body_style = ParagraphStyle("td", parent=BODY, fontSize=font_size, leading=font_size+3,
                                alignment=TA_LEFT, spaceAfter=0)
    head_style = ParagraphStyle("th", parent=body_style, fontName="Helvetica-Bold",
                                textColor=colors.white)
    data = [[Paragraph(c, head_style) for c in header]]
    for r in rows:
        data.append([Paragraph(str(c), body_style) for c in r])
    if col_widths is None:
        col_widths = [17*cm/len(header)] * len(header)
    t = Table(data, colWidths=col_widths, repeatRows=1)
    style = [
        ("BACKGROUND", (0,0), (-1,0), header_bg),
        ("LINEBELOW", (0,0), (-1,0), 1.5, GOLD),
        ("BOX", (0,0), (-1,-1), 0.4, GRAY_MD),
        ("INNERGRID", (0,0), (-1,-1), 0.3, GRAY_MD),
        ("VALIGN", (0,0), (-1,-1), "MIDDLE"),
        ("LEFTPADDING", (0,0), (-1,-1), 6),
        ("RIGHTPADDING", (0,0), (-1,-1), 6),
        ("TOPPADDING", (0,0), (-1,-1), 5),
        ("BOTTOMPADDING", (0,0), (-1,-1), 5),
    ]
    if zebra:
        for i in range(1, len(data)):
            if i % 2 == 0:
                style.append(("BACKGROUND", (0,i), (-1,i), GRAY_LT))
    t.setStyle(TableStyle(style))
    return t


def feature_card(num, title, body):
    """Small numbered card (for the feature/scope grid)."""
    num_p = Paragraph(f'<para align="center"><font color="#D4A84A" size="20"><b>{num}</b></font></para>', BODY)
    t_title = Paragraph(f'<font color="#0E2138"><b>{title}</b></font>', BODY)
    t_body = Paragraph(f'<font color="#1F2937" size="8">{body}</font>', BODY_SM)
    inner = Table([[t_title], [t_body]], colWidths=[6.6*cm])
    inner.setStyle(TableStyle([
        ("LEFTPADDING", (0,0), (-1,-1), 4),
        ("RIGHTPADDING", (0,0), (-1,-1), 4),
        ("TOPPADDING", (0,0), (-1,-1), 2),
        ("BOTTOMPADDING", (0,0), (-1,-1), 2),
    ]))
    card = Table([[num_p, inner]], colWidths=[1.5*cm, 6.6*cm], rowHeights=[2.2*cm])
    card.setStyle(TableStyle([
        ("BACKGROUND", (0,0), (0,-1), CREAM),
        ("BACKGROUND", (1,0), (1,-1), colors.white),
        ("BOX", (0,0), (-1,-1), 0.4, GRAY_MD),
        ("LINEBEFORE", (1,0), (1,-1), 0.4, GRAY_MD),
        ("VALIGN", (0,0), (-1,-1), "MIDDLE"),
        ("LEFTPADDING", (0,0), (-1,-1), 4),
        ("RIGHTPADDING", (0,0), (-1,-1), 4),
    ]))
    return card


def feature_grid(items):
    """2-column grid of feature_cards."""
    rows = []
    for i in range(0, len(items), 2):
        left = feature_card(*items[i])
        right = feature_card(*items[i+1]) if i+1 < len(items) else ""
        rows.append([left, right])
    g = Table(rows, colWidths=[8.5*cm, 8.5*cm])
    g.setStyle(TableStyle([
        ("LEFTPADDING", (0,0), (-1,-1), 0),
        ("RIGHTPADDING", (0,0), (-1,-1), 0),
        ("TOPPADDING", (0,0), (-1,-1), 3),
        ("BOTTOMPADDING", (0,0), (-1,-1), 3),
        ("VALIGN", (0,0), (-1,-1), "TOP"),
    ]))
    return g


def toc_table(items):
    rows = []
    for num, title, page in items:
        rows.append([
            Paragraph(f"{num}.", TOC_NUM),
            Paragraph(title, TOC_ITEM),
            Paragraph(str(page), TOC_PAGE),
        ])
    t = Table(rows, colWidths=[1.2*cm, 13.8*cm, 2*cm])
    t.setStyle(TableStyle([
        ("LINEBELOW", (0,0), (-1,-1), 0.4, GRAY_MD),
        ("VALIGN", (0,0), (-1,-1), "MIDDLE"),
        ("BOTTOMPADDING", (0,0), (-1,-1), 6),
        ("TOPPADDING", (0,0), (-1,-1), 6),
    ]))
    return t


# ───────────────────────────── Belge

class CoverDocTemplate(BaseDocTemplate):
    def __init__(self, filename, **kw):
        super().__init__(filename, **kw)
        page_w, page_h = A4
        frame_cover = Frame(0, 0, page_w, page_h, leftPadding=0, rightPadding=0,
                            topPadding=0, bottomPadding=0, id="cover")
        frame_body = Frame(2*cm, 1.6*cm, page_w - 4*cm, page_h - 3.4*cm,
                           leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0,
                           id="body")
        self.addPageTemplates([
            PageTemplate(id="Cover", frames=[frame_cover], onPage=draw_cover),
            PageTemplate(id="Body",  frames=[frame_body],  onPage=draw_header_footer),
        ])


def build():
    doc = CoverDocTemplate(OUTPUT, pagesize=A4,
                           title="Borhan Tekstil — E-Ticaret + AI Try-On Teklifi",
                           author="Vendor", subject="Ticari Teklif")
    story = []

    # ── COVER (boş içerik, çizim onPage'de yapılıyor)
    story.append(Spacer(1, 1))
    story.append(NextPageTemplate("Body"))
    story.append(PageBreak())

    # ── İÇİNDEKİLER (sayfa 2)
    story += section_title("", "İÇİNDEKİLER")
    story.append(Spacer(1, 4))
    toc_items = [
        ("1",  "Yönetici Özeti",                                  3),
        ("2",  "Proje Kapsamı — E-Ticaret Çekirdek",              4),
        ("3",  "AI Virtual Try-On Modülü",                        6),
        ("4",  "Teknik Mimari & Entegrasyonlar",                  7),
        ("5",  "Pazar Analizi — Türkiye Tekstil & Try-On",        8),
        ("6",  "Faz 1 + Faz 2 — Paket Seçenekleri & Fiyat",       9),
        ("7",  "Proje Takvimi (Web + Mobil Paralel, 3-4 ay)",   13),
        ("8",  "Ekip & Sorumluluklar",                           14),
        ("9",  "Kabul Kriterleri & SLA",                         15),
        ("10", "Hukuki Çerçeve & KVKK Uyumu",                    16),
        ("11", "Sonraki Adımlar & İletişim",                     17),
    ]
    story.append(toc_table(toc_items))
    story.append(PageBreak())

    # ── 1. YÖNETİCİ ÖZETİ
    story += section_title(1, "Yönetici Özeti")
    story.append(Paragraph(
        "Bu belge, <b>Borhan Tekstil A.Ş.</b> için kurumsal düzeyde bir e-ticaret sitesi ile "
        "AI destekli <b>Virtual Try-On (Sanal Deneme Kabini)</b> modülünün uçtan uca tasarımı, "
        "geliştirilmesi, entegrasyonu ve canlıya alınmasına yönelik teklifi içerir.",
        BODY))
    story.append(Paragraph(
        "Çözüm; mevcut Borhan Holding kurumsal kimliğiyle uyumlu modern bir online mağaza, "
        "B2C/B2B sipariş akışları, yerel ödeme ve kargo entegrasyonları, KVKK uyumlu altyapı "
        "ve Türkiye pazarında <b>henüz yaygınlaşmamış</b> AI Virtual Try-On özelliğini bir araya getirir.",
        BODY))
    story.append(Spacer(1, 6))
    story.append(stat_box([
        ("2 Faz",    "Web + Mobil"),
        ("3-4 Ay",   "Web+Mobil Teslim"),
        ("+%35",     "Hedef Dönüşüm"),
        ("1.2M TL",  "Toplam (Tek Sefer)"),
    ]))
    story.append(Spacer(1, 10))
    story.append(section_banner("STRATEJİK FIRSAT"))
    story.append(callout_box(
        "Türkiye'de markaya özel AI Try-On entegrasyonu yapan tekstil markası sayısı tek hanenin "
        "altındadır. Borhan Tekstil bu özelliği lansmanla birlikte sunarsa, hem hazır giyim "
        "kategorisinde <b>ilk hareket eden marka avantajı</b> kazanır, hem de PR/sosyal medya "
        "viral değeriyle ek müşteri edinim maliyetini düşürür."
    ))

    story.append(Spacer(1, 10))
    story.append(Paragraph(
        "<b>Teklifte yer alan ana çıktılar:</b>", H3))
    bullets = [
        "<b>Faz 1:</b> Custom mimaride <b>e-ticaret sitesi</b> (web + responsive PWA).",
        "<b>Faz 1:</b> Borhan Tekstil markasına özel kurumsal tasarım (Borhan Holding kimliğine uyumlu).",
        "<b>Faz 1:</b> <b>AI Virtual Try-On widget'ı</b> — ürün sayfasına entegre, web + mobil uyumlu.",
        "<b>Faz 1:</b> Yerel <b>ödeme</b> (iyzico/PayTR), <b>kargo</b> (Yurtiçi/Aras/MNG) ve <b>fatura/e-arşiv</b> entegrasyonu.",
        "<b>Faz 1:</b> B2B müşteri portalı, özel fiyat listesi ve teklif talep akışı.",
        "<b>Faz 2:</b> <b>iOS + Android native mobil uygulama</b> (React Native), AI Try-On dahil.",
        "<b>Faz 2:</b> Push notification, biyometrik giriş, App Store + Google Play yayını.",
        "KVKK uyumlu altyapı, biyometrik veri rıza yönetimi, denetlenebilir log.",
        "12 ay garanti, sürekli aylık bakım & destek hizmeti.",
    ]
    for b in bullets:
        story.append(Paragraph(f"• {b}", BULLET))

    story.append(PageBreak())

    # ── 2. PROJE KAPSAMI — E-Ticaret Çekirdek
    story += section_title(2, "Proje Kapsamı — E-Ticaret Çekirdek")
    story.append(Paragraph(
        "Aşağıda, lansman sürümünde teslim edilecek e-ticaret çekirdek modülleri yer almaktadır. "
        "Tüm modüller mobil-first tasarım, hız (Core Web Vitals: yeşil) ve SEO uyumu prensipleriyle inşa edilir.",
        BODY))
    story.append(Spacer(1, 4))

    grid_items = [
        ("01", "Frontend",          "Next.js 14 / React, SSR, mobil-first, çoklu dil (TR/EN/AR)."),
        ("02", "Backend & API",     "Node.js (NestJS) veya Laravel; REST + GraphQL."),
        ("03", "Ürün Kataloğu",     "Sınırsız ürün, varyant (renk/beden/desen), toplu CSV/Excel."),
        ("04", "Sepet & Checkout",  "Misafir alışveriş, hızlı ödeme, kargo + kupon."),
        ("05", "Ödeme",             "iyzico / PayTR / Param + 3D Secure + taksit."),
        ("06", "Kargo",             "Yurtiçi, Aras, MNG, UPS API; otomatik etiket + takip."),
        ("07", "B2B Portal",        "Toptan müşteri, özel fiyat listesi, MOQ, teklif talebi."),
        ("08", "Stok Yönetimi",     "Çoklu depo; ERP (Logo/Netsis) entegrasyonu opsiyonu."),
        ("09", "CRM & Pazarlama",   "Segment, kupon, abandoned cart, push notification."),
        ("10", "SEO & Analitik",    "Schema.org, sitemap, GA4, Meta Pixel, dahili rapor."),
        ("11", "KVKK & Yasal",      "Çerez, mesafeli satış, iade, KVKK aydınlatma metinleri."),
        ("12", "Admin Panel",       "Ürün, sipariş, müşteri, içerik (CMS), raporlama."),
    ]
    story.append(feature_grid(grid_items))

    story.append(PageBreak())
    story.append(Paragraph(
        "<b>Çekirdek e-ticaret modülleri detay tablosu:</b>", H3))
    rows = [
        ["Üyelik & Kimlik",   "E-mail + telefon doğrulama, Google/Apple sosyal giriş, KVKK rıza yönetimi."],
        ["Ürün Sayfası",      "Galeri, varyant seçici, beden çizelgesi, AI Try-On butonu, ilgili ürünler."],
        ["Arama & Filtreleme","Elasticsearch tabanlı; renk, beden, fiyat, marka, kumaş tipi."],
        ["Yorumlar",          "Doğrulanmış müşteri yorumu, fotoğraf yükleme, moderasyon."],
        ["İade Yönetimi",     "Self-servis iade talebi, kargo etiketi, statü takibi."],
        ["E-Posta Otomasyon", "Sipariş/kargo/iade bildirimleri, abandoned cart, win-back kampanyalar."],
        ["Hosting & DevOps",  "AWS veya Azure, CDN (Cloudflare), SSL, otomatik backup, monitoring."],
        ["Performans",        "TTFB < 400 ms, LCP < 2.5 sn, Core Web Vitals yeşil."],
    ]
    story.append(data_table(["Modül", "Açıklama"], rows, col_widths=[4.5*cm, 12.5*cm]))

    story.append(Spacer(1, 8))
    story.append(callout_box(
        "<b>Kapsam Dışı:</b> Fiziksel mağaza POS entegrasyonu, fiziksel barkod sistemleri, video reklam "
        "prodüksiyonu ve ürün fotoğrafçılığı bu teklifin kapsamı dışındadır. Ek talep halinde ayrı teklif sunulur.",
        bg=colors.HexColor("#FBEEEA"), border=colors.HexColor("#C75C3F")))

    story.append(PageBreak())

    # ── 3. AI VIRTUAL TRY-ON MODÜLÜ
    story += section_title(3, "AI Virtual Try-On Modülü")
    story.append(Paragraph(
        "Borhan Tekstil koleksiyonlarında müşterinin satın alma öncesi ürünü kendi fotoğrafı ya da "
        "hazır avatar üzerinde sanal olarak deneyebilmesini sağlayan AI tabanlı bir modüldür. "
        "Lansmanın <b>en kritik farklılaştırıcı</b> özelliğidir.",
        BODY))
    story.append(Spacer(1, 4))
    story.append(section_banner("NASIL ÇALIŞIR?"))
    flow = [
        ["1. Tetikleme",   "Ürün sayfasında “Üzerimde Dene” butonu kullanıcı tarafından tıklanır."],
        ["2. Görüntü",     "Müşteri fotoğraf yükler veya hazır avatar seçer; mobilde anlık kamera mümkündür."],
        ["3. Vücut Analizi","MediaPipe + AI ile vücut segmentasyonu ve beden tahmini yapılır."],
        ["4. Giysi Haritalama","Diffusion tabanlı AI motoru ürünü 3D olarak vücut üzerine yerleştirir (5-15 sn)."],
        ["5. Etkileşim",   "Renk/beden/desen varyasyonu tek tıkla değiştirilir."],
        ["6. Aksiyon",     "Beğenilen kombinasyon sepete eklenir veya WhatsApp/Instagram ile paylaşılır."],
    ]
    story.append(data_table(["Adım", "Açıklama"], flow, col_widths=[3.5*cm, 13.5*cm]))

    story.append(Spacer(1, 8))
    story.append(Paragraph("<b>Beklenen iş etkisi (12 ay projeksiyonu):</b>", H3))
    impact = [
        ["Satış Dönüşümü",      "+%25 — +%35", "Deneme imkânı sunan sayfada sepet tamamlama oranı belirgin artar."],
        ["İade Oranı",          "-%15 — -%25", "Beden/renk uyumsuzluğu kaynaklı iadelerde anlamlı düşüş."],
        ["Ortalama Sepet Tutarı","+%10 — +%18","Cross-sell/upsell ve kombin önerileriyle artan ortalama sepet."],
        ["Müşteri Edinimi",     "Viral etki",  "Sosyal medya paylaşımıyla ücretsiz müşteri kazanımı."],
    ]
    story.append(data_table(["Metrik", "Hedef Etki", "Açıklama"], impact,
                           col_widths=[4*cm, 3.5*cm, 9.5*cm]))

    story.append(Spacer(1, 8))
    story.append(callout_box(
        "<b>Mimari Tercihi — Şeffaf Açıklama:</b> Maliyet/zaman dengesi gözetilerek <b>kanıtlanmış 3rd party "
        "AI motoru</b> (fal.ai / Replicate / Kolors-VTON benzeri) lisanslı şekilde entegre edilecektir. "
        "Sıfırdan diffusion modeli eğitmek 6-12 ay ve milyonlarca TL GPU maliyeti gerektirdiğinden, lansman "
        "MVP'sinde tercih edilmemiştir. Faz-3'te kendi modeli eğitme yol haritası ayrı projeyle sunulur."))

    story.append(PageBreak())

    # ── 4. TEKNİK MİMARİ
    story += section_title(4, "Teknik Mimari & Entegrasyonlar")
    rows = [
        ["Frontend",        "Next.js 14 + React + Tailwind", "SSR/ISR, mobil-first, Core Web Vitals yeşil"],
        ["Backend",         "Node.js (NestJS) / Laravel",    "REST + GraphQL, OAuth 2.0"],
        ["Veritabanı",      "PostgreSQL + Redis cache",      "Yedekli, şifreli, otomatik snapshot"],
        ["AI Motoru",       "Diffusion (3rd party API)",     "fal.ai / Replicate / Kolors VTON"],
        ["Vücut Analizi",   "MediaPipe + Custom Model",      "Landmark tespiti + beden tahmini"],
        ["Bulut",           "AWS veya Azure",                 "Auto-scaling, %99.9 uptime SLA"],
        ["CDN",             "Cloudflare",                    "TR + AB pop'ları, görsel optimizasyon"],
        ["Ödeme",           "iyzico / PayTR / Param",        "3D Secure, taksit, BKM Express"],
        ["Kargo",           "Yurtiçi / Aras / MNG / UPS API","Otomatik etiket, takip API"],
        ["E-Fatura",        "Logo / Mikro / Foriba",         "GİB uyumlu e-arşiv"],
        ["ERP",             "Logo / Netsis (opsiyonel)",     "Stok ve sipariş senkronizasyonu"],
        ["Veri Güvenliği",  "KVKK / GDPR uyumlu",            "Biyometrik veri için açık rıza + auto-delete"],
    ]
    story.append(data_table(["Bileşen", "Teknoloji", "Detay"], rows,
                           col_widths=[3.5*cm, 5.5*cm, 8*cm]))

    story.append(Spacer(1, 8))
    story.append(section_banner("UYGULAMA KANALLARI"))
    chan = Table([[
        Paragraph('<para align="center"><font color="#0E2138"><b>WEB<br/>(borhantekstil.com)</b></font></para>', BODY),
        Paragraph('<para align="center"><font color="#0E2138"><b>MOBİL<br/>(PWA)</b></font></para>', BODY),
        Paragraph('<para align="center"><font color="#0E2138"><b>MAĞAZA<br/>(Kiosk)</b></font></para>', BODY),
        Paragraph('<para align="center"><font color="#0E2138"><b>WHATSAPP<br/>(Bot)</b></font></para>', BODY),
    ]], colWidths=[4.25*cm]*4, rowHeights=[1.3*cm])
    chan.setStyle(TableStyle([
        ("BACKGROUND", (0,0), (-1,-1), CREAM),
        ("BOX", (0,0), (-1,-1), 0.4, GRAY_MD),
        ("INNERGRID", (0,0), (-1,-1), 0.4, GRAY_MD),
        ("VALIGN", (0,0), (-1,-1), "MIDDLE"),
    ]))
    story.append(chan)
    story.append(Spacer(1, 4))
    story.append(Paragraph("<i>Not: Lansman MVP'sinde Web + Mobil PWA yer alır. Kiosk ve WhatsApp Bot, Faz-2 olarak ayrı kapsamda sunulur.</i>", BODY_SM))

    story.append(PageBreak())

    # ── 5. PAZAR ANALİZİ
    story += section_title(5, "Pazar Analizi — Türkiye Tekstil & Try-On")
    story.append(Paragraph(
        "Türkiye hazır giyim pazarı 2026 yılı itibarıyla yaklaşık <b>40 milyar dolar</b> büyüklüğündedir. "
        "Online satışın payı son 3 yılda iki katına çıkarak %18'i aşmıştır. "
        "Ancak <b>marka düzeyinde AI Try-On entegrasyonu</b> sunan oyuncu sayısı oldukça sınırlıdır.", BODY))
    story.append(Spacer(1, 4))
    story.append(stat_box([
        ("$2.6 Mr", "2024 AI Tekstil"),
        ("$43.7 Mr","2034 Tahmin"),
        ("%32",     "Yıllık Büyüme"),
        ("<5",      "TR'de Marka Sayısı"),
    ]))
    story.append(Spacer(1, 10))
    story.append(Paragraph("<b>Rekabet manzarası (Türkiye):</b>", H3))
    rows = [
        ["Trendyol",     "Platform geneli try-on pilotu",      "Markaya özel değil"],
        ["Hepsiburada",  "Sınırlı try-on testi",                "Aktif değil"],
        ["LCW",          "Pilot test (2024)",                  "Yaygın değil"],
        ["Koton/DeFacto","Site içinde aktif modül yok",        "Boşluk"],
        ["Borhan Tekstil","Bu projeyle markaya özel entegre",  "İlk hareket avantajı"],
    ]
    story.append(data_table(["Marka / Platform", "Mevcut Durum", "Borhan İçin Anlamı"], rows,
                           col_widths=[5*cm, 7*cm, 5*cm]))

    story.append(Spacer(1, 8))
    story.append(callout_box(
        "<b>Saha Notu:</b> Mevcut try-on AI modelleri tişört, gömlek, elbise gibi <b>standart silüetli giysilerde</b> "
        "yüksek başarı sağlar. Kumaş, dantel, transparan veya çok katmanlı parçalarda görsel kalite "
        "düşebilir. Lansman ürün setinde bu özellik dikkate alınarak ilk 200 ürün seçilecektir."
    ))

    story.append(PageBreak())

    # ── 6. PAKET & FİYAT
    story += section_title(6, "Proje Kapsamı & Fiyatlandırma")
    story.append(Paragraph(
        "Web e-ticaret sitesi + AI Virtual Try-On ile iOS + Android native mobil uygulama "
        "<b>paralel</b> geliştirilir ve proje sonunda <b>eşzamanlı</b> canlıya alınır. "
        "Aşağıdaki tek seferlik fiyat web + mobil + her şeyi kapsar.", BODY))
    story.append(Spacer(1, 8))
    story.append(section_banner("FAZ 1 — WEB E-TİCARET + AI VIRTUAL TRY-ON"))
    story.append(Spacer(1, 4))

    rows = [
        ["Aylık Aktif Kullanıcı",   "10.000"],
        ["Ürün Kataloğu Limiti",     "5.000 ürün"],
        ["Kanallar",                 "Web + Mobil PWA"],
        ["AI Try-On",                "Web + Mobil + Avatar seçenekleri"],
        ["B2B Modülü",               "Standart B2B portal dahil"],
        ["ERP Entegrasyonu",         "Opsiyonel (Logo/Netsis)"],
        ["Analitik",                 "Gelişmiş — GA4 + dahili dashboard"],
        ["SLA",                      "%99.9 uptime"],
        ["Kurulum Süresi",           "3-4 ay (web+mobil paralel)"],
        ["Destek",                   "7/24 Chat + e-posta"],
        ["Garanti",                  "12 ay kapsam içi hata garantisi"],
    ]
    story.append(data_table(["Özellik", "Detay"], rows, col_widths=[5.5*cm, 11.5*cm]))

    story.append(Spacer(1, 10))
    story.append(section_banner("FAZ 1 FİYAT (KDV HARİÇ)"))
    f1_price = [
        ["Tek Seferlik Geliştirme Bedeli",         "700.000 TL"],
        ["Aylık Bakım — kod geliştirme + bug-fix & iyileştirme", "70.000 TL/ay"],
        ["AI Try-On API Kullanımı (10K/ay tahmini)","~ 20.000 TL/ay (transfer)"],
    ]
    story.append(data_table(["Kalem", "Tutar"], f1_price, col_widths=[11*cm, 6*cm]))

    story.append(Spacer(1, 8))
    story.append(callout_box(
        "<b>Faz 1 Ödeme Planı (700.000 TL net):</b><br/>"
        "• %40 sözleşme imzası – proje başlangıç (280.000 TL)<br/>"
        "• %30 Demo kabulü (210.000 TL)<br/>"
        "• %20 Lansman: Canlı yayın günü (140.000 TL)<br/>"
        "• %10 Lansman + 30 gün sonra (70.000 TL)"))

    story.append(PageBreak())

    # ── FAZ 2: NATIVE MOBİL UYGULAMA
    story.append(section_banner("FAZ 2 — NATIVE MOBİL UYGULAMA (iOS + ANDROID)"))
    story.append(Spacer(1, 6))
    story.append(Paragraph(
        "Faz 1 lansmanından sonra başlatılan native mobil uygulama geliştirme fazıdır. "
        "<b>React Native</b> teknolojisi kullanılarak iOS ve Android uygulamaları aynı kod "
        "tabanından paralel olarak geliştirilir; App Store ve Google Play yayın süreçleri dahildir.", BODY))

    story.append(Spacer(1, 6))
    story.append(Paragraph("<b>Faz 2 kapsamı:</b>", H3))
    rows = [
        ["Platform",         "iOS (Swift bridge) + Android (Kotlin bridge); React Native ortak kod"],
        ["Tasarım",          "Native UX standartlarına uyumlu yeni tasarım (iOS + Material Design)"],
        ["Çekirdek Akış",    "Üyelik, ürün, sepet, checkout, sipariş takibi, iade — tam fonksiyon"],
        ["AI Try-On",        "Native kamera + foto galeri + AR overlay (web sürümünden hızlı)"],
        ["Push Bildirim",    "Sipariş, kargo, kampanya bildirimleri (Firebase Cloud Messaging)"],
        ["Biyometrik Giriş", "Face ID / Touch ID / parmak izi"],
        ["Offline Destek",   "Sepet ve favoriler offline'da görüntülenebilir"],
        ["Analitik",         "Firebase Analytics + Crashlytics + custom event"],
        ["Yayın",            "App Store + Google Play hesap kurulum, başvuru, onay süreci"],
        ["Lokalizasyon",     "TR (varsayılan) + EN; AR opsiyonel"],
    ]
    story.append(data_table(["Bileşen", "Detay"], rows, col_widths=[4.5*cm, 12.5*cm]))

    story.append(Spacer(1, 8))
    story.append(Paragraph("<b>Faz 2 fiyatlandırma:</b>", H3))
    f2_rows = [
        ["iOS + Android Geliştirme (React Native, paralel)",  "380.000 TL"],
        ["AI Try-On Native SDK Entegrasyonu",                  "90.000 TL"],
        ["App Store + Google Play Yayın Süreci",               "30.000 TL"],
        ["Faz 2 Tek Seferlik Toplam",                          "500.000 TL"],
        ["Aylık Bakım Eki (Faz 1 üzerine)",                    "Faz 1 bakımına dahil"],
    ]
    story.append(data_table(["Kalem", "Tutar (KDV Hariç)"], f2_rows, col_widths=[11*cm, 6*cm]))

    story.append(Spacer(1, 8))
    story.append(callout_box(
        "<b>Faz 2 Ödeme Planı (500.000 TL net):</b><br/>"
        "• %40 proje başlangıç (200.000 TL)<br/>"
        "• %30 Beta: TestFlight + Internal Test Track (150.000 TL)<br/>"
        "• %20 App Store + Google Play onayı (100.000 TL)<br/>"
        "• %10 Lansman + 30 gün sonra (50.000 TL)"))

    story.append(Spacer(1, 8))
    story.append(Paragraph("<b>Süre:</b> Mobil uygulama, web ile <b>paralel</b> geliştirilir; "
                          "proje sonunda web ile <b>eşzamanlı</b> App Store + Google Play'de yayında olur "
                          "(tüm proje 3-4 ay).", BODY))

    story.append(PageBreak())

    # ── TOPLAM YATIRIM
    story.append(section_banner("TOPLAM YATIRIM (FAZ 1 + FAZ 2)"))
    story.append(Spacer(1, 6))
    total_rows = [
        ["Faz 1 — Web E-Ticaret + AI Virtual Try-On",    "700.000 TL",  "paralel"],
        ["Faz 2 — Native Mobil Uygulama (iOS+Android)",  "500.000 TL",    "paralel"],
        ["Tek Seferlik Toplam (web + mobil, her şey dahil)", "1.200.000 TL",  "3-4 ay"],
        ["Aylık Bakım — kod geliştirme + bug-fix (opsiyonel)", "70.000 TL/ay", "—"],
        ["AI Try-On API (gerçek tüketim, transfer)",     "~ 20.000 TL/ay","—"],
    ]
    story.append(data_table(["Kalem", "Tutar", "Süre"], total_rows,
                           col_widths=[8.5*cm, 4.5*cm, 4*cm]))

    story.append(Spacer(1, 10))
    story.append(callout_box(
        "<b>Strateji Notu:</b> Web ve native mobil <b>paralel</b> geliştirildiği için tek lansmanla "
        "her iki kanal aynı anda devreye girer; pazara çıkış 3-4 aya iner."))

    story.append(PageBreak())

    # ── 7. PROJE TAKVİMİ
    story += section_title(7, "Proje Takvimi (Web + Mobil Paralel)")
    story.append(Paragraph(
        "Aşağıdaki yol haritası, <b>web ve native mobil uygulamanın paralel</b> geliştirilmesiyle "
        "toplam <b>~14 haftalık (3-4 ay)</b> projeyi gösterir.", BODY))

    timeline = [
        ["Hafta 1-2",   "Keşif & Tasarım",        "Hedef, marka, ürün portföyü; web+mobil ortak UX/UI ve mimari."],
        ["Hafta 3-8",   "Web Geliştirme",         "E-ticaret çekirdeği: ürün, sepet, checkout, üyelik, B2B."],
        ["Hafta 3-9",   "Mobil Geliştirme",       "React Native iOS + Android — web ile eşzamanlı (paralel)."],
        ["Hafta 5-10",  "AI Virtual Try-On",      "Try-On entegrasyonu (web + native), vücut analizi, KVKK."],
        ["Hafta 8-11",  "Entegrasyonlar",         "Ödeme, kargo, e-fatura, push, biyometrik giriş."],
        ["Hafta 11-13", "Test & QA + Onay",       "Yük/güvenlik/KVKK testi + App Store / Google Play onayı."],
        ["Hafta 14",    "Eşzamanlı Lansman",      "Web + iOS + Android aynı anda canlı yayın, pazarlama desteği."],
        ["Sonraki",     "İyileştirme (ops.)",     "Veriye dayalı conversion + AI başarı + SEO (aylık bakım)."],
    ]
    story.append(data_table(["Dönem", "Aşama", "Çıktı / İçerik"], timeline,
                           col_widths=[2.5*cm, 3.5*cm, 11*cm]))

    story.append(Spacer(1, 8))
    story.append(callout_box(
        "<b>Toplam süre:</b> Web ve native mobil uygulama <b>paralel</b> geliştirilir; "
        "tüm proje <b>~14 hafta (3-4 ay)</b> içinde web + mobil <b>eşzamanlı</b> canlıya alınır."))

    story.append(PageBreak())

    # ── 8. EKİP & SORUMLULUKLAR
    story += section_title(8, "Ekip & Sorumluluklar")
    rows = [
        ["Proje Yöneticisi",       "1",   "Süreç + iletişim + risk + raporlama"],
        ["UX/UI Tasarımcı",        "1",   "Wireframe, prototip, Figma sistemi"],
        ["Frontend Geliştirici",   "2",   "Next.js + React + responsive"],
        ["Backend Geliştirici",    "2",   "NestJS + DB + entegrasyonlar"],
        ["AI / ML Mühendisi",      "1",   "Try-On entegrasyonu, prompt mühendisliği, kalite"],
        ["DevOps",                 "1",   "Bulut, CI/CD, izleme, güvenlik"],
        ["QA Test Mühendisi",      "1",   "Manuel + otomatik test, KVKK testi"],
        ["İçerik & SEO",           "1",   "Metin, schema, sitemap, GA4"],
    ]
    story.append(data_table(["Rol", "Kişi", "Sorumluluk Alanı"], rows,
                           col_widths=[5*cm, 1.5*cm, 10.5*cm]))
    story.append(Spacer(1, 8))
    story.append(Paragraph("<b>Borhan Tekstil tarafının yükümlülükleri:</b>", H3))
    cust_resp = [
        "Tek kararvermesi yetkili proje sahibi (Single Point of Contact) atanması.",
        "Marka rehberi, logo, tipografi, mevcut kurumsal görseller.",
        "İlk 200 ürünün fotoğraf + teknik bilgileri (kumaş, beden çizelgesi).",
        "Ödeme altyapısı için ticari sözleşmelerin imzalanması (iyzico/PayTR).",
        "Kargo firması anlaşmaları ve API erişim bilgileri.",
        "KVKK aydınlatma metni hukuk birimi onayı.",
        "Hafta 6 demo kabul ve hafta 11 soft launch onayları için karar mercii.",
    ]
    for c in cust_resp:
        story.append(Paragraph(f"• {c}", BULLET))

    story.append(PageBreak())

    # ── 9. KABUL KRİTERLERİ & SLA
    story += section_title(9, "Kabul Kriterleri & SLA")
    rows = [
        ["Site Performansı",   "TTFB < 400 ms; LCP < 2.5 sn (mobil 4G); Lighthouse > 85"],
        ["Try-On Başarısı",    "Standart silüetli ürünlerde ≥ %92 işlem başarı oranı"],
        ["Try-On Süresi",      "Ortalama < 12 sn (görüntü yükleme + işleme)"],
        ["Hata Oranı",         "Çekirdek akışlarda 1000 işlemde < 5 hata"],
        ["Mobil Uyum",         "iOS Safari + Android Chrome son 2 sürüm desteği"],
        ["Erişilebilirlik",    "WCAG 2.1 AA temel kriterleri"],
        ["Güvenlik Testi",     "OWASP Top 10 + KVKK biyometrik veri denetimi"],
        ["Yedekleme",          "Günlük otomatik snapshot, 30 gün saklama"],
        ["Uptime SLA",         "%99.9 (Paket B) — 720 sn/ay tolerans"],
        ["Destek SLA",         "Kritik: 1 sa  /  Yüksek: 4 sa  /  Normal: 1 iş günü"],
    ]
    story.append(data_table(["Kriter", "Hedef / Açıklama"], rows,
                           col_widths=[5*cm, 12*cm]))

    story.append(Spacer(1, 8))
    story.append(callout_box(
        "<b>Garanti:</b> Lansmandan itibaren 12 ay boyunca kapsam içi hata düzeltmeleri ücretsizdir. "
        "Kapsam dışı geliştirme talepleri ek teklif ile yapılır. Aylık bakım sözleşmesi opsiyoneldir; "
        "sürekli iyileştirme önerilir."))

    story.append(PageBreak())

    # ── 10. KVKK & HUKUKİ
    story += section_title(10, "Hukuki Çerçeve & KVKK Uyumu")
    story.append(Paragraph(
        "Virtual Try-On modülünde işlenen <b>vücut görüntüleri biyometrik veri</b> kategorisindedir. "
        "KVKK Madde 6 kapsamında özel nitelikli kişisel veri sayılır ve daha sıkı korumaya tabidir. "
        "Aşağıdaki çerçeve uygulanacaktır:", BODY))
    items = [
        "<b>Açık Rıza:</b> Try-On özelliği ilk açıldığında belirgin onay ekranı; tek tıkla geri çekme.",
        "<b>Saklama:</b> Görüntüler işlendikten sonra <b>en geç 24 saat içinde otomatik silinir</b>.",
        "<b>Şifreleme:</b> Görüntüler beklerken AES-256, transfer sırasında TLS 1.3 ile şifrelenir.",
        "<b>Erişim Kontrolü:</b> Yalnızca yetkili AI servisine, IP/sertifika kısıtlı erişim.",
        "<b>VERBİS Kayıt:</b> Borhan Tekstil veri sorumlusu olarak modül tescilini günceller (vendor desteği dahildir).",
        "<b>Aydınlatma Metni:</b> Site içi KVKK aydınlatma + ayrı biyometrik veri ek metni.",
        "<b>Veri İhlali Bildirimi:</b> 72 saat içinde Kurul ve veri sahibine bildirim prosedürü.",
        "<b>Çocuk Verisi:</b> 18 yaş altı kullanıcılar için Try-On varsayılan kapalıdır; veli onayı zorunlu.",
        "<b>Yurt Dışı Aktarım:</b> AI işleme bulut Türkiye/AB bölgesinde tutulur (yurt dışı aktarım yok).",
        "<b>Denetim Logu:</b> Her erişim/işleme/silme zaman damgalı log olarak 1 yıl saklanır.",
    ]
    for it in items:
        story.append(Paragraph(f"• {it}", BULLET))

    story.append(Spacer(1, 6))
    story.append(callout_box(
        "<b>Sorumluluk Sınırları:</b> Vendor, KVKK uyum altyapısını teknik olarak kurar ve dokümante eder. "
        "Veri sorumlusu sıfatı Borhan Tekstil'dedir; KVKK Kurulu nezdindeki hukuki sorumluluk müşteriye aittir. "
        "Vendor azami koruma standartlarına uyar ve teknik destek sağlar."))

    story.append(PageBreak())

    # ── 11. SONRAKI ADIMLAR
    story += section_title(11, "Sonraki Adımlar & İletişim")
    story.append(Paragraph(
        "Bu teklifin değerlendirilmesi sonrası önerilen sıradaki adımlar:", BODY))
    next_steps = [
        ["1", "Teklif Geri Bildirimi", "Kapsam, paket, bütçe üzerinde geri bildirim — 5 iş günü"],
        ["2", "Komisyon Toplantısı",   "1 saatlik kapsam onay toplantısı, taraflar"],
        ["3", "Sözleşme Müzakeresi",   "Hukuk birimleriyle KVKK ek protokol dahil — 1 hafta"],
        ["4", "Sözleşme İmzası",       "Başlangıç ödemesi (%40), proje resmi açılış"],
        ["5", "Hafta 1 Kick-off",      "Proje başlangıç toplantısı, ekip tanışma, sprint planı"],
    ]
    story.append(data_table(["#", "Aşama", "Açıklama"], next_steps,
                           col_widths=[1*cm, 4.5*cm, 11.5*cm]))

    story.append(Spacer(1, 14))
    story.append(section_banner("İLETİŞİM & İMZA"))
    contact_rows = [
        ["Şirket",   ""],
        ["Yetkili",  ""],
        ["Ünvan",    ""],
        ["E-posta",  ""],
        ["Telefon",  ""],
        ["Web",      ""],
        ["Tarih",    ""],
        ["İmza & Kaşe", ""],
    ]
    # Custom contact table with bigger empty cells
    body_style = ParagraphStyle("td2", parent=BODY, fontSize=10, leading=14,
                                alignment=TA_LEFT, spaceAfter=0)
    head_style = ParagraphStyle("th2", parent=body_style, fontName="Helvetica-Bold",
                                textColor=colors.white)
    cdata = [[Paragraph("Alan", head_style), Paragraph("Bilgi", head_style)]]
    for k, v in contact_rows:
        label = Paragraph(f"<b>{k}</b>", body_style)
        cdata.append([label, Paragraph(v or "&nbsp;", body_style)])
    ct_style = [
        ("BACKGROUND", (0,0), (-1,0), NAVY),
        ("LINEBELOW", (0,0), (-1,0), 1.5, GOLD),
        ("BOX", (0,0), (-1,-1), 0.4, GRAY_MD),
        ("INNERGRID", (0,0), (-1,-1), 0.3, GRAY_MD),
        ("VALIGN", (0,0), (-1,-1), "MIDDLE"),
        ("LEFTPADDING", (0,0), (-1,-1), 8),
        ("RIGHTPADDING", (0,0), (-1,-1), 8),
        ("BACKGROUND", (0,1), (0,-1), GRAY_LT),
    ]
    # 1 başlık + 7 normal alan + 1 imza alanı (büyük) = 9 satır
    ct = Table(cdata, colWidths=[3.5*cm, 13.5*cm],
               rowHeights=[0.7*cm] + [1.0*cm]*7 + [3.0*cm], repeatRows=1)
    ct.setStyle(TableStyle(ct_style))
    story.append(ct)

    story.append(Spacer(1, 10))
    story.append(callout_box(
        "Bu teklif belgesi Borhan Holding ve Borhan Tekstil A.Ş. değerlendirmesi için hazırlanmıştır. "
        "İçerik, üçüncü şahıslarla yazılı izin olmaksızın paylaşılamaz. © 2026 — Tüm Hakları Saklıdır."))

    doc.build(story)
    print(f"✓ PDF oluşturuldu: {OUTPUT}")


if __name__ == "__main__":
    build()
