---
title: Languages
sidebar_label: Languages
description: >-
  Every language OpenAmer ships: 187 locales, measured from the locale data, not advertised.
---

# Languages

OpenAmer ships **187 locales**. Every one of them has a real
catalog in the repository — this page is generated from those files, so the
numbers below are measurements, not marketing.

| Measured fact | Value |
|---|---|
| Locales with a CLI/gateway catalog | 187 |
| Locales registered in the desktop app | 187 |
| Locales with a desktop catalog file | 187 |
| ISO 639-1 two-letter codes covered | 184 |
| Locales outside ISO 639-1 | `goranski`, `torbeski`, `zh-hant` |
| Right-to-left locales | `ar`, `dv`, `fa`, `he`, `ku`, `ps`, `sd`, `ug`, `ur`, `yi` |
| CLI catalogs at ≥90% translated | 185 of 187 |
| CLI catalogs at ≥50% translated | 185 of 187 |
| Desktop catalogs at ≥50% translated | 185 of 187 |

Translation share means: the fraction of values that differ from the English
catalog. A catalog that exists but was never translated counts as 0% here —
declared is not done.

## How a language is measured

1. `locales/_languages.json` declares the advertised set — one entry per locale.
2. `locales/<code>.yaml` is the CLI/gateway catalog, checked key by key against
   `locales/en.yaml` (the baseline).
3. `apps/desktop/src/i18n/<code>.ts` is the desktop catalog; it counts only if
   `languages.ts` registers the code as well.

Nothing on this page is typed by hand: `scripts/build_language_index.py` reads
the three sources and writes this file plus
[`api/languages.json`](/docs/api/languages.json) (`--check` fails when the page
is stale).

## Add or fix a language

```bash
python scripts/build_language_index.py      # regenerate this page + the JSON
python scripts/i18n_audit.py                 # per-catalog translation share
python scripts/i18n_gap_report.py            # what is still English
```

A new language is done when its catalog differs from English, the desktop
`languages.ts` registers the code, and the generated table above shows it.

## The full list

Generated 2026-12-29 from the repository. RTL = right-to-left script.

| Code | Language | English | CLI | Desktop | Dir |
|---|---|---|---|---|---|
| `ab` | Аҧсуа | Abkhazian | 94% | 99% | LTR |
| `aa` | Afaraf | Afar | 95% | 90% | LTR |
| `af` | Afrikaans | Afrikaans | 95% | 90% | LTR |
| `ak` | Akan | Akan | 93% | 87% | LTR |
| `sq` | Shqip | Albanian | 93% | 94% | LTR |
| `am` | አማርኛ | Amharic | 94% | 100% | LTR |
| `ar` | العربية | Arabic | 96% | 100% | RTL |
| `an` | Aragonés | Aragonese | 91% | 87% | LTR |
| `hy` | Հայերեն | Armenian | 95% | 100% | LTR |
| `as` | অসমীয়া | Assamese | 95% | 80% | LTR |
| `av` | Авар | Avaric | 94% | 97% | LTR |
| `ae` | Avesta | Avestan | 94% | 9% | LTR |
| `ay` | Aymar aru | Aymara | 93% | 92% | LTR |
| `az` | Azərbaycan | Azerbaijani | 93% | 100% | LTR |
| `bm` | Bamanankan | Bambara | 95% | 83% | LTR |
| `ba` | Башҡортса | Bashkir | 94% | 99% | LTR |
| `eu` | Euskara | Basque | 93% | 100% | LTR |
| `be` | Беларуская | Belarusian | 94% | 86% | LTR |
| `bn` | বাংলা | Bengali | 94% | 100% | LTR |
| `bh` | भोजपुरी | Bihari | 94% | 99% | LTR |
| `bi` | Bislama | Bislama | 91% | 100% | LTR |
| `bs` | Bosanski | Bosnian | 93% | 99% | LTR |
| `br` | Brezhoneg | Breton | 94% | 89% | LTR |
| `bg` | Български | Bulgarian | 94% | 99% | LTR |
| `my` | မြန်မာ | Burmese | 95% | 100% | LTR |
| `ca` | Català | Catalan | 91% | 77% | LTR |
| `ch` | Chamoru | Chamorro | 93% | 91% | LTR |
| `ce` | Нохчийн | Chechen | 94% | 99% | LTR |
| `ny` | Chichewa | Chichewa | 95% | 89% | LTR |
| `cu` | Словѣньскъ | Church Slavic | 94% | 100% | LTR |
| `cv` | Чӑвашла | Chuvash | 94% | 77% | LTR |
| `kw` | Cornish | Cornish | 92% | 86% | LTR |
| `co` | Corsu | Corsican | 94% | 89% | LTR |
| `cr` | Cree | Cree | 90% | 85% | LTR |
| `hr` | Hrvatski | Croatian | 93% | 99% | LTR |
| `cs` | Čeština | Czech | 93% | 99% | LTR |
| `da` | Dansk | Danish | 92% | 83% | LTR |
| `dv` | ދިވެހި | Divehi | 94% | 100% | RTL |
| `nl` | Nederlands | Dutch | 91% | 91% | LTR |
| `dz` | རྫོང་ཁ | Dzongkha | 95% | 100% | LTR |
| `en` | English | English | 0% | 0% | LTR |
| `eo` | Esperanto | Esperanto | 95% | 100% | LTR |
| `et` | Eesti | Estonian | 94% | 92% | LTR |
| `ee` | Eʋegbe | Ewe | 95% | 100% | LTR |
| `fo` | Føroyskt | Faroese | 94% | 99% | LTR |
| `fj` | Na Vosa Vakaviti | Fijian | 95% | 85% | LTR |
| `fi` | Suomi | Finnish | 95% | 100% | LTR |
| `fr` | Français | French | 96% | 95% | LTR |
| `ff` | Fulfulde | Fulah | 94% | 95% | LTR |
| `gl` | Galego | Galician | 93% | 100% | LTR |
| `lg` | Luganda | Ganda | 95% | 88% | LTR |
| `ka` | ქართული | Georgian | 95% | 100% | LTR |
| `de` | Deutsch | German | 95% | 99% | LTR |
| `goranski` | Goranski | Goranski | 0% | 99% | LTR |
| `el` | Ελληνικά | Greek | 95% | 93% | LTR |
| `gn` | Avañe\'ẽ | Guarani | 94% | 87% | LTR |
| `gu` | ગુજરાતી | Gujarati | 95% | 100% | LTR |
| `ht` | Kreyòl ayisyen | Haitian Creole | 93% | 85% | LTR |
| `ha` | Hausa | Hausa | 93% | 96% | LTR |
| `he` | עברית | Hebrew | 94% | 75% | RTL |
| `hz` | Otjiherero | Herero | 93% | 96% | LTR |
| `hi` | हिन्दी | Hindi | 95% | 100% | LTR |
| `ho` | Hiri Motu | Hiri Motu | 91% | 98% | LTR |
| `hu` | Magyar | Hungarian | 95% | 100% | LTR |
| `is` | Íslenska | Icelandic | 94% | 100% | LTR |
| `io` | Ido | Ido | 95% | 93% | LTR |
| `ig` | Igbo | Igbo | 95% | 91% | LTR |
| `id` | Bahasa Indonesia | Indonesian | 92% | 99% | LTR |
| `ia` | Interlingua | Interlingua | 93% | 94% | LTR |
| `ie` | Interlingue | Interlingue | 92% | 86% | LTR |
| `iu` | ᐃᓄᒃᑎᑐᑦ | Inuktitut | 90% | 100% | LTR |
| `ik` | Inupiaq | Inupiaq | 92% | 93% | LTR |
| `ga` | Gaeilge | Irish | 95% | 94% | LTR |
| `it` | Italiano | Italian | 92% | 92% | LTR |
| `ja` | 日本語 | Japanese | 96% | 100% | LTR |
| `jv` | Basa Jawa | Javanese | 92% | 99% | LTR |
| `kl` | Kalaallisut | Kalaallisut | 94% | 90% | LTR |
| `kn` | ಕನ್ನಡ | Kannada | 95% | 99% | LTR |
| `kr` | Kanuri | Kanuri | 92% | 92% | LTR |
| `ks` | کٲشُر | Kashmiri | 95% | 100% | LTR |
| `kk` | Қазақша | Kazakh | 94% | 100% | LTR |
| `km` | ខ្មែរ | Khmer | 91% | 100% | LTR |
| `ki` | Gĩkũyũ | Kikuyu | 93% | 86% | LTR |
| `rw` | Ikinyarwanda | Kinyarwanda | 95% | 88% | LTR |
| `rn` | Ikirundi | Kirundi | 94% | 84% | LTR |
| `kv` | Komi | Komi | 92% | 72% | LTR |
| `kg` | Kikongo | Kongo | 95% | 99% | LTR |
| `ko` | 한국어 | Korean | 94% | 100% | LTR |
| `kj` | Kuanyama | Kuanyama | 93% | 100% | LTR |
| `ku` | Kurdî | Kurdish | 94% | 91% | RTL |
| `ky` | Кыргызча | Kyrgyz | 95% | 90% | LTR |
| `lo` | ລາວ | Lao | 94% | 100% | LTR |
| `la` | Latina | Latin | 95% | 100% | LTR |
| `lv` | Latviešu | Latvian | 94% | 100% | LTR |
| `li` | Limburgish | Limburgish | 92% | 83% | LTR |
| `ln` | Lingála | Lingala | 96% | 82% | LTR |
| `lt` | Lietuvių | Lithuanian | 94% | 92% | LTR |
| `lu` | Tshiluba | Luba-Katanga | 96% | 89% | LTR |
| `lb` | Lëtzebuergesch | Luxembourgish | 93% | 93% | LTR |
| `mk` | Македонски | Macedonian | 96% | 100% | LTR |
| `mg` | Malagasy | Malagasy | 94% | 87% | LTR |
| `ms` | Bahasa Melayu | Malay | 92% | 99% | LTR |
| `ml` | മലയാളം | Malayalam | 96% | 100% | LTR |
| `mt` | Malti | Maltese | 95% | 89% | LTR |
| `gv` | Manx | Manx | 93% | 82% | LTR |
| `mi` | Te Reo Māori | Maori | 95% | 100% | LTR |
| `mr` | मराठी | Marathi | 94% | 100% | LTR |
| `mh` | Kajin M̧ajeļ | Marshallese | 95% | 99% | LTR |
| `mn` | Монгол | Mongolian | 95% | 100% | LTR |
| `na` | Dorerin Naoero | Nauru | 93% | 84% | LTR |
| `nv` | Diné bizaad | Navajo | 96% | 91% | LTR |
| `ng` | Ndonga | Ndonga | 94% | 77% | LTR |
| `ne` | नेपाली | Nepali | 94% | 100% | LTR |
| `nd` | isiNdebele | North Ndebele | 96% | 100% | LTR |
| `se` | Davvisámegiella | Northern Sami | 94% | 99% | LTR |
| `no` | Norsk | Norwegian | 95% | 99% | LTR |
| `nb` | Norwegian Bokmal | Norwegian Bokmal | 94% | 99% | LTR |
| `nn` | Norwegian Nynorsk | Norwegian Nynorsk | 93% | 99% | LTR |
| `oc` | Occitan | Occitan | 94% | 90% | LTR |
| `oj` | Anishinaabemowin | Ojibwa | 91% | 88% | LTR |
| `or` | ଓଡ଼ିଆ | Oriya | 94% | 97% | LTR |
| `om` | Afaan Oromoo | Oromo | 94% | 88% | LTR |
| `os` | Ирон | Ossetian | 95% | 99% | LTR |
| `pi` | पालि | Pali | 94% | 90% | LTR |
| `ps` | پښتو | Pashto | 94% | 100% | RTL |
| `fa` | فارسی | Persian | 95% | 100% | RTL |
| `pl` | Polski | Polish | 93% | 99% | LTR |
| `pt` | Português | Portuguese | 95% | 100% | LTR |
| `pa` | ਪੰਜਾਬੀ | Punjabi | 91% | 88% | LTR |
| `qu` | Runa Simi | Quechua | 95% | 87% | LTR |
| `ro` | Română | Romanian | 92% | 99% | LTR |
| `rm` | Rumantsch | Romansh | 92% | 82% | LTR |
| `ru` | Русский | Russian | 95% | 100% | LTR |
| `sm` | Gagana Samoa | Samoan | 94% | 89% | LTR |
| `sg` | Sängö | Sango | 95% | 96% | LTR |
| `sa` | संस्कृतम् | Sanskrit | 95% | 100% | LTR |
| `sc` | Sardu | Sardinian | 95% | 92% | LTR |
| `gd` | Gàidhlig | Scottish Gaelic | 92% | 83% | LTR |
| `sr` | Српски | Serbian | 95% | 99% | LTR |
| `sn` | chiShona | Shona | 92% | 99% | LTR |
| `ii` | Sichuan Yi | Sichuan Yi | 94% | 99% | LTR |
| `zh` | 简体中文 | Simplified Chinese | 96% | 100% | LTR |
| `sd` | سنڌي | Sindhi | 91% | 100% | RTL |
| `si` | සිංහල | Sinhala | 95% | 100% | LTR |
| `sk` | Slovenčina | Slovak | 93% | 99% | LTR |
| `sl` | Slovenščina | Slovenian | 95% | 99% | LTR |
| `so` | Soomaali | Somali | 92% | 87% | LTR |
| `nr` | isiNdebele | South Ndebele | 94% | 99% | LTR |
| `st` | Sesotho | Southern Sotho | 94% | 75% | LTR |
| `es` | Español | Spanish | 94% | 99% | LTR |
| `su` | Basa Sunda | Sundanese | 93% | 99% | LTR |
| `sw` | Kiswahili | Swahili | 94% | 83% | LTR |
| `ss` | siSwati | Swati | 94% | 99% | LTR |
| `sv` | Svenska | Swedish | 94% | 99% | LTR |
| `tl` | Tagalog | Tagalog | 91% | 91% | LTR |
| `ty` | Reo Tahiti | Tahitian | 96% | 93% | LTR |
| `tg` | Тоҷикӣ | Tajik | 94% | 100% | LTR |
| `ta` | தமிழ் | Tamil | 94% | 100% | LTR |
| `tt` | Татарча | Tatar | 95% | 100% | LTR |
| `te` | తెలుగు | Telugu | 95% | 100% | LTR |
| `th` | ไทย | Thai | 95% | 100% | LTR |
| `bo` | བོད་སྐད | Tibetan | 94% | 100% | LTR |
| `ti` | ትግርኛ | Tigrinya | 95% | 100% | LTR |
| `to` | Lea faka-Tonga | Tonga | 94% | 90% | LTR |
| `torbeski` | Torbeški | Torbeški | 95% | 88% | LTR |
| `zh-hant` | 繁體中文 | Traditional Chinese | 96% | 100% | LTR |
| `ts` | Xitsonga | Tsonga | 93% | 89% | LTR |
| `tn` | Setswana | Tswana | 92% | 100% | LTR |
| `tr` | Türkçe | Turkish | 93% | 77% | LTR |
| `tk` | Türkmençe | Turkmen | 94% | 100% | LTR |
| `tw` | Twi | Twi | 96% | 83% | LTR |
| `uk` | Українська | Ukrainian | 95% | 89% | LTR |
| `ur` | اردو | Urdu | 94% | 100% | RTL |
| `ug` | ئۇيغۇرچە | Uyghur | 96% | 100% | RTL |
| `uz` | Oʻzbekcha | Uzbek | 95% | 92% | LTR |
| `ve` | Tshivenḓa | Venda | 96% | 89% | LTR |
| `vi` | Tiếng Việt | Vietnamese | 95% | 100% | LTR |
| `vo` | Volapük | Volapuk | 96% | 99% | LTR |
| `wa` | Walon | Walloon | 96% | 90% | LTR |
| `cy` | Cymraeg | Welsh | 93% | 89% | LTR |
| `fy` | Frysk | Western Frisian | 93% | 82% | LTR |
| `wo` | Wolof | Wolof | 96% | 85% | LTR |
| `xh` | isiXhosa | Xhosa | 95% | 100% | LTR |
| `yi` | ייִדיש | Yiddish | 96% | 86% | RTL |
| `yo` | Yorùbá | Yoruba | 96% | 86% | LTR |
| `za` | Vahcuengh | Zhuang | 96% | 86% | LTR |
| `zu` | isiZulu | Zulu | 95% | 100% | LTR |
