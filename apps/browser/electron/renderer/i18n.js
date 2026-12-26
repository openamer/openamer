/* =============================================================
   OpenAmer Browser — i18n Internationalization
   =============================================================
   
   Usage:
     __("key")             → translated string
     __("key", {a:1})      → translated + template {a} → 1
   HTML: <span data-i18n="ready"></span>
   ============================================================= */

const SUPPORTED_LOCALES = {
  'en': 'English', 'de': 'Deutsch', 'fr': 'Français', 'es': 'Español',
  'it': 'Italiano', 'pt': 'Português', 'nl': 'Nederlands', 'pl': 'Polski',
  'ru': 'Русский', 'uk': 'Українська', 'tr': 'Türkçe',
  'zh': '中文(简体)', 'ja': '日本語', 'ko': '한국어', 'ar': 'العربية', 'hi': 'हिन्दी',
};

let _locale = 'en';
let _strings = {};

function detectLanguage() {
  // Get browser language (navigator.language: "en-US", "de-DE", etc.)
  const lang = (navigator.language || 'en').split('-')[0].toLowerCase();
  if (SUPPORTED_LOCALES[lang]) return lang;
  // Fallback: try first part before hyphen
  const short = (navigator.language || 'en').split(/[-_]/)[0].toLowerCase();
  if (SUPPORTED_LOCALES[short]) return short;
  return 'en';
}

async function loadLocale(locale) {
  _locale = locale;
  try {
    const resp = await fetch(`locales/${locale}.json`);
    if (resp.ok) {
      _strings = await resp.json();
    } else {
      throw new Error('HTTP ' + resp.status);
    }
  } catch (e) {
    // Fallback to English
    console.warn(`Failed to load locale '${locale}', falling back to English:`, e);
    if (locale !== 'en') {
      try {
        const resp = await fetch('locales/en.json');
        _strings = await resp.json();
        _locale = 'en';
      } catch { /* empty strings */ }
    }
  }
}

function __(key, params) {
  let text = _strings[key] || key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(new RegExp('\\{' + k + '\\}', 'g'), v);
    }
  }
  return text;
}

function applyTranslations() {
  // Translate all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translated = __(key);
    if (translated !== key) {
      // Set appropriate property based on element type
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        if (el.type === 'text' || el.type === 'search') {
          el.placeholder = translated;
        } else {
          el.value = translated;
        }
      } else if (el.tagName === 'BUTTON' && el.getAttribute('data-i18n-value') === 'true') {
        el.value = translated;
      } else if (el.querySelector('svg')) {
        // Skip: element has SVG icon children, don't overwrite them
      } else {
        el.textContent = translated;
      }
    }
  });
  
  // Update title
  const titleKey = document.querySelector('title')?.getAttribute('data-i18n');
  if (titleKey) {
    document.title = __(titleKey) + ' — ' + __('appName');
  }
}

async function init_i18n() {
  const detected = detectLanguage();
  await loadLocale(detected);
  applyTranslations();
  return _locale;
}

// Expose for other scripts
window.__ = __;
window.i18n = {
  locale: () => _locale,
  strings: () => ({..._strings}),
  supportedLocales: SUPPORTED_LOCALES,
  applyTranslations,
};