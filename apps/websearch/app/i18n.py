#!/usr/bin/env python3
"""OpenAmer Search i18n - the search UI speaks the user's language.

Default language comes from the OpenAmer config (display.language), then from
Accept-Language, then 'de'. ?hl=<lang> overrides for the session.
"""
import os, re

KEYS = ("search", "ph", "lucky", "tab_all", "tab_images", "tab_news",
        "tab_videos", "tab_index", "tab_web", "ai", "sources", "liveweb",
        "nohits", "next")

LANGS = {}

LANGS["de"] = ("Suche", "Im Web und im eigenen Index suchen", "Auf gut Gl\u00fcck", "Alle", "Bilder", "News", "Videos", "Index", "Web", "KI-\u00dcbersicht", "Quellen", "Aus dem Live-Web", "Keine Treffer. Versuche weniger oder andere Begriffe.", "Weiter")
LANGS["en"] = ("Search", "Search the web and the own index", "I'm feeling lucky", "All", "Images", "News", "Videos", "Index", "Web", "AI overview", "Sources", "From the live web", "No results. Try fewer or other terms.", "Next")
LANGS["es"] = ("Buscar", "Buscar en la web y en el índice propio", "Voy a tener suerte", "Todo", "Imágenes", "Noticias", "Vídeos", "Índice", "Web", "Resumen de IA", "Fuentes", "De la web en vivo", "Sin resultados. Prueba otros términos.", "Siguiente")
LANGS["fr"] = ("Rechercher", "Rechercher sur le web et dans l'index local", "J'ai de la chance", "Tout", "Images", "Actualités", "Vidéos", "Index", "Web", "Aperçu IA", "Sources", "Du web en direct", "Aucun résultat. Essayez d'autres termes.", "Suivant")

LANGS["it"] = ("Cerca", "Cerca nel web e nell'indice locale", "Mi sento fortunato", "Tutti", "Immagini", "Notizie", "Video", "Indice", "Web", "Panoramica IA", "Fonti", "Dal web in tempo reale", "Nessun risultato. Prova altri termini.", "Avanti")
LANGS["pt"] = ("Pesquisar", "Pesquisar na web e no índice local", "Estou com sorte", "Tudo", "Imagens", "Notícias", "Vídeos", "Índice", "Web", "Resumo de IA", "Fontes", "Da web ao vivo", "Sem resultados. Tente outros termos.", "Próximo")
LANGS["nl"] = ("Zoeken", "Zoek op het web en in de eigen index", "Ik doe een gok", "Alles", "Afbeeldingen", "Nieuws", "Video's", "Index", "Web", "AI-overzicht", "Bronnen", "Van het live web", "Geen resultaten. Probeer andere termen.", "Volgende")
LANGS["pl"] = ("Szukaj", "Szukaj w sieci i we własnym indeksie", "Mam szczęście", "Wszystko", "Obrazy", "Wiadomości", "Wideo", "Indeks", "Sieć", "Przegląd AI", "Źródła", "Z bieżącej sieci", "Brak wyników. Spróbuj innych słów.", "Dalej")

LANGS["ru"] = ("Поиск", "Искать в интернете и в собственном индексе", "Мне повезёт", "Все", "Картинки", "Новости", "Видео", "Индекс", "Интернет", "ИИ-обзор", "Источники", "Из живого интернета", "Ничего не найдено. Попробуйте другие слова.", "Далее")
LANGS["tr"] = ("Ara", "Web'de ve kendi dizinimizde ara", "Kendimi şanslı hissediyorum", "Tümü", "Görseller", "Haberler", "Videolar", "Dizin", "Web", "Yapay zeka özeti", "Kaynaklar", "Canlı web'den", "Sonuç yok. Başka terimler deneyin.", "Sonraki")
LANGS["ar"] = ("بحث", "ابحث في الويب وفي الفهرس الخاص", "أنا محظوظ", "الكل", "الصور", "الأخبار", "الفيديو", "الفهرس", "الويب", "ملخص الذكاء الاصطناعي", "المصادر", "من الويب المباشر", "لا توجد نتائج. جرّب كلمات أخرى.", "التالي")

LANGS["zh"] = ("搜索", "搜索网页和自有索引", "手气不错", "全部", "图片", "新闻", "视频", "索引", "网页", "AI 摘要", "来源", "来自实时网页", "没有结果。试试其他关键词。", "下一页")
LANGS["ja"] = ("検索", "ウェブと独自インデックスを検索", "I'm Feeling Lucky", "すべて", "画像", "ニュース", "動画", "インデックス", "ウェブ", "AI 概要", "出典", "ライブウェブから", "結果がありません。別の語句をお試しください。", "次へ")
LANGS["hi"] = ("खोजें", "वेब और अपने इंडेक्स में खोजें", "मैं भाग्यशाली हूँ", "सभी", "चित्र", "समाचार", "वीडियो", "इंडेक्स", "वेब", "AI सारांश", "स्रोत", "लाइव वेब से", "कोई परिणाम नहीं। दूसरे शब्द आज़माएँ।", "अगला")


RTL = {"ar", "he", "fa", "ur"}

def _base(lang):
    b = (lang or "").split("-")[0].split("_")[0].lower()
    return b if b in LANGS else "en"

def t(lang, key):
    b = _base(lang)
    return LANGS[b][KEYS.index(key)]

def detect(accept="", config_lang=""):
    for cand in (config_lang, (accept or "").replace(" ", "").split(",")[0].split(";")[0]):
        b = (cand or "").strip().lower().split("-")[0].split("_")[0]
        if b in LANGS:
            return b
    return "de"

def config_language():
    """Read display.language from config.yaml (best effort, never raises)."""
    home = os.environ.get("OPENAMER_HOME") or os.path.join(
        os.path.expanduser("~"), "AppData", "Local", "openamer-laptop")
    fp = os.path.join(home, "config.yaml")
    try:
        txt = open(fp, encoding="utf-8", errors="replace").read()
        m = re.search(r"^display:\s*$", txt, re.M)
        if not m:
            return ""
        block = txt[m.end():m.end() + 2000]
        m2 = re.search(r"^\s+language:\s*['\"]?([a-zA-Z-]+)", block, re.M)
        return m2.group(1) if m2 else ""
    except Exception:
        return ""

NAMES = {"de": "Deutsch", "en": "English", "es": "Espa\u00f1ol", "fr": "Fran\u00e7ais",
         "it": "Italiano", "pt": "Portugu\u00eas", "nl": "Nederlands", "pl": "Polski",
         "ru": "\u0420\u0443\u0441\u0441\u043a\u0438\u0439", "tr": "T\u00fcrk\u00e7e",
         "ar": "\u0627\u0644\u0639\u0631\u0628\u064a\u0629", "zh": "\u4e2d\u6587",
         "ja": "\u65e5\u672c\u8a9e", "hi": "\u0939\u093f\u0928\u094d\u0926\u0940"}
_CFG = None

def choices():
    global _CFG
    if _CFG is None:
        _CFG = config_language()
    return [(code, NAMES.get(code, code.upper())) for code in sorted(LANGS)]


RESULTS = {"de": "Ergebnisse im Index", "en": "results in the index", "es": "resultados en el índice",
 "fr": "résultats dans l'index", "it": "risultati nell'indice", "pt": "resultados no índice",
 "nl": "resultaten in de index", "pl": "wyników w indeksie", "ru": "результатов в индексе",
 "tr": "dizinde sonuç", "ar": "نتيجة في الفهرس", "zh": "条索引结果", "ja": "件のインデックス結果",
 "hi": "इंडेक्स परिणाम"}

def results(lang):
    return RESULTS.get(_base(lang), RESULTS["en"])
