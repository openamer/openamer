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
| Desktop catalogs at ≥50% translated | 186 of 187 |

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

Generated 2026-12-25 from the repository. RTL = right-to-left script.

| Code | Language | English | CLI | Desktop | Dir |
|---|---|---|---|---|---|
| `ab` | Аҧсуа | Abkhazian | 94% | 97% | LTR |
| `aa` | Afaraf | Afar | 95% | 85% | LTR |
| `af` | Afrikaans | Afrikaans | 95% | 82% | LTR |
| `ak` | Akan | Akan | 93% | 83% | LTR |
| `sq` | Shqip | Albanian | 93% | 84% | LTR |
| `am` | አማርኛ | Amharic | 94% | 97% | LTR |
| `ar` | العربية | Arabic | 96% | 99% | RTL |
| `an` | Aragonés | Aragonese | 91% | 89% | LTR |
| `hy` | Հայերեն | Armenian | 95% | 97% | LTR |
| `as` | অসমীয়া | Assamese | 95% | 76% | LTR |
| `av` | Авар | Avaric | 94% | 90% | LTR |
| `ae` | Avesta | Avestan | 94% | 65% | LTR |
| `ay` | Aymar aru | Aymara | 93% | 87% | LTR |
| `az` | Azərbaycan | Azerbaijani | 93% | 97% | LTR |
| `bm` | Bamanankan | Bambara | 95% | 80% | LTR |
| `ba` | Башҡортса | Bashkir | 94% | 97% | LTR |
| `eu` | Euskara | Basque | 93% | 97% | LTR |
| `be` | Беларуская | Belarusian | 94% | 87% | LTR |
| `bn` | বাংলা | Bengali | 94% | 97% | LTR |
| `bh` | भोजपुरी | Bihari | 94% | 97% | LTR |
| `bi` | Bislama | Bislama | 91% | 97% | LTR |
| `bs` | Bosanski | Bosnian | 93% | 98% | LTR |
| `br` | Brezhoneg | Breton | 94% | 85% | LTR |
| `bg` | Български | Bulgarian | 94% | 98% | LTR |
| `my` | မြန်မာ | Burmese | 95% | 97% | LTR |
| `ca` | Català | Catalan | 91% | 87% | LTR |
| `ch` | Chamoru | Chamorro | 93% | 85% | LTR |
| `ce` | Нохчийн | Chechen | 94% | 97% | LTR |
| `ny` | Chichewa | Chichewa | 95% | 83% | LTR |
| `cu` | Словѣньскъ | Church Slavic | 94% | 97% | LTR |
| `cv` | Чӑвашла | Chuvash | 94% | 65% | LTR |
| `kw` | Cornish | Cornish | 92% | 80% | LTR |
| `co` | Corsu | Corsican | 94% | 79% | LTR |
| `cr` | Cree | Cree | 90% | 72% | LTR |
| `hr` | Hrvatski | Croatian | 93% | 98% | LTR |
| `cs` | Čeština | Czech | 93% | 98% | LTR |
| `da` | Dansk | Danish | 92% | 76% | LTR |
| `dv` | ދިވެހި | Divehi | 94% | 97% | RTL |
| `nl` | Nederlands | Dutch | 91% | 86% | LTR |
| `dz` | རྫོང་ཁ | Dzongkha | 95% | 97% | LTR |
| `en` | English | English | 0% | 0% | LTR |
| `eo` | Esperanto | Esperanto | 95% | 99% | LTR |
| `et` | Eesti | Estonian | 94% | 86% | LTR |
| `ee` | Eʋegbe | Ewe | 95% | 97% | LTR |
| `fo` | Føroyskt | Faroese | 94% | 97% | LTR |
| `fj` | Na Vosa Vakaviti | Fijian | 95% | 77% | LTR |
| `fi` | Suomi | Finnish | 95% | 99% | LTR |
| `fr` | Français | French | 96% | 79% | LTR |
| `ff` | Fulfulde | Fulah | 94% | 93% | LTR |
| `gl` | Galego | Galician | 93% | 97% | LTR |
| `lg` | Luganda | Ganda | 95% | 82% | LTR |
| `ka` | ქართული | Georgian | 95% | 97% | LTR |
| `de` | Deutsch | German | 95% | 97% | LTR |
| `goranski` | Goranski | Goranski | 0% | 96% | LTR |
| `el` | Ελληνικά | Greek | 95% | 92% | LTR |
| `gn` | Avañe\'ẽ | Guarani | 94% | 87% | LTR |
| `gu` | ગુજરાતી | Gujarati | 95% | 97% | LTR |
| `ht` | Kreyòl ayisyen | Haitian Creole | 93% | 76% | LTR |
| `ha` | Hausa | Hausa | 93% | 85% | LTR |
| `he` | עברית | Hebrew | 94% | 74% | RTL |
| `hz` | Otjiherero | Herero | 93% | 89% | LTR |
| `hi` | हिन्दी | Hindi | 95% | 99% | LTR |
| `ho` | Hiri Motu | Hiri Motu | 91% | 90% | LTR |
| `hu` | Magyar | Hungarian | 95% | 99% | LTR |
| `is` | Íslenska | Icelandic | 94% | 97% | LTR |
| `io` | Ido | Ido | 95% | 90% | LTR |
| `ig` | Igbo | Igbo | 95% | 85% | LTR |
| `id` | Bahasa Indonesia | Indonesian | 92% | 98% | LTR |
| `ia` | Interlingua | Interlingua | 93% | 75% | LTR |
| `ie` | Interlingue | Interlingue | 92% | 74% | LTR |
| `iu` | ᐃᓄᒃᑎᑐᑦ | Inuktitut | 90% | 97% | LTR |
| `ik` | Inupiaq | Inupiaq | 92% | 83% | LTR |
| `ga` | Gaeilge | Irish | 95% | 89% | LTR |
| `it` | Italiano | Italian | 92% | 75% | LTR |
| `ja` | 日本語 | Japanese | 96% | 99% | LTR |
| `jv` | Basa Jawa | Javanese | 92% | 97% | LTR |
| `kl` | Kalaallisut | Kalaallisut | 94% | 77% | LTR |
| `kn` | ಕನ್ನಡ | Kannada | 95% | 97% | LTR |
| `kr` | Kanuri | Kanuri | 92% | 86% | LTR |
| `ks` | کٲشُر | Kashmiri | 95% | 97% | LTR |
| `kk` | Қазақша | Kazakh | 94% | 97% | LTR |
| `km` | ខ្មែរ | Khmer | 91% | 97% | LTR |
| `ki` | Gĩkũyũ | Kikuyu | 93% | 74% | LTR |
| `rw` | Ikinyarwanda | Kinyarwanda | 95% | 82% | LTR |
| `rn` | Ikirundi | Kirundi | 94% | 83% | LTR |
| `kv` | Komi | Komi | 92% | 61% | LTR |
| `kg` | Kikongo | Kongo | 95% | 77% | LTR |
| `ko` | 한국어 | Korean | 94% | 99% | LTR |
| `kj` | Kuanyama | Kuanyama | 93% | 97% | LTR |
| `ku` | Kurdî | Kurdish | 94% | 88% | RTL |
| `ky` | Кыргызча | Kyrgyz | 95% | 91% | LTR |
| `lo` | ລາວ | Lao | 94% | 97% | LTR |
| `la` | Latina | Latin | 95% | 97% | LTR |
| `lv` | Latviešu | Latvian | 94% | 99% | LTR |
| `li` | Limburgish | Limburgish | 92% | 84% | LTR |
| `ln` | Lingála | Lingala | 96% | 73% | LTR |
| `lt` | Lietuvių | Lithuanian | 94% | 90% | LTR |
| `lu` | Tshiluba | Luba-Katanga | 96% | 77% | LTR |
| `lb` | Lëtzebuergesch | Luxembourgish | 93% | 83% | LTR |
| `mk` | Македонски | Macedonian | 96% | 97% | LTR |
| `mg` | Malagasy | Malagasy | 94% | 85% | LTR |
| `ms` | Bahasa Melayu | Malay | 92% | 96% | LTR |
| `ml` | മലയാളം | Malayalam | 96% | 97% | LTR |
| `mt` | Malti | Maltese | 95% | 81% | LTR |
| `gv` | Manx | Manx | 93% | 87% | LTR |
| `mi` | Te Reo Māori | Maori | 95% | 97% | LTR |
| `mr` | मराठी | Marathi | 94% | 97% | LTR |
| `mh` | Kajin M̧ajeļ | Marshallese | 95% | 97% | LTR |
| `mn` | Монгол | Mongolian | 95% | 97% | LTR |
| `na` | Dorerin Naoero | Nauru | 93% | 80% | LTR |
| `nv` | Diné bizaad | Navajo | 96% | 91% | LTR |
| `ng` | Ndonga | Ndonga | 94% | 78% | LTR |
| `ne` | नेपाली | Nepali | 94% | 97% | LTR |
| `nd` | isiNdebele | North Ndebele | 96% | 97% | LTR |
| `se` | Davvisámegiella | Northern Sami | 94% | 97% | LTR |
| `no` | Norsk | Norwegian | 95% | 98% | LTR |
| `nb` | Norwegian Bokmal | Norwegian Bokmal | 94% | 97% | LTR |
| `nn` | Norwegian Nynorsk | Norwegian Nynorsk | 93% | 97% | LTR |
| `oc` | Occitan | Occitan | 94% | 84% | LTR |
| `oj` | Anishinaabemowin | Ojibwa | 91% | 84% | LTR |
| `or` | ଓଡ଼ିଆ | Oriya | 94% | 87% | LTR |
| `om` | Afaan Oromoo | Oromo | 94% | 81% | LTR |
| `os` | Ирон | Ossetian | 95% | 97% | LTR |
| `pi` | पालि | Pali | 94% | 81% | LTR |
| `ps` | پښتو | Pashto | 94% | 97% | RTL |
| `fa` | فارسی | Persian | 95% | 99% | RTL |
| `pl` | Polski | Polish | 93% | 98% | LTR |
| `pt` | Português | Portuguese | 95% | 98% | LTR |
| `pa` | ਪੰਜਾਬੀ | Punjabi | 91% | 79% | LTR |
| `qu` | Runa Simi | Quechua | 95% | 82% | LTR |
| `ro` | Română | Romanian | 92% | 98% | LTR |
| `rm` | Rumantsch | Romansh | 92% | 84% | LTR |
| `ru` | Русский | Russian | 95% | 99% | LTR |
| `sm` | Gagana Samoa | Samoan | 94% | 87% | LTR |
| `sg` | Sängö | Sango | 95% | 93% | LTR |
| `sa` | संस्कृतम् | Sanskrit | 95% | 97% | LTR |
| `sc` | Sardu | Sardinian | 95% | 84% | LTR |
| `gd` | Gàidhlig | Scottish Gaelic | 92% | 81% | LTR |
| `sr` | Српски | Serbian | 95% | 97% | LTR |
| `sn` | chiShona | Shona | 92% | 97% | LTR |
| `ii` | Sichuan Yi | Sichuan Yi | 94% | 97% | LTR |
| `zh` | 简体中文 | Simplified Chinese | 96% | 99% | LTR |
| `sd` | سنڌي | Sindhi | 91% | 97% | RTL |
| `si` | සිංහල | Sinhala | 95% | 97% | LTR |
| `sk` | Slovenčina | Slovak | 93% | 98% | LTR |
| `sl` | Slovenščina | Slovenian | 95% | 98% | LTR |
| `so` | Soomaali | Somali | 92% | 78% | LTR |
| `nr` | isiNdebele | South Ndebele | 94% | 97% | LTR |
| `st` | Sesotho | Southern Sotho | 94% | 71% | LTR |
| `es` | Español | Spanish | 94% | 98% | LTR |
| `su` | Basa Sunda | Sundanese | 93% | 97% | LTR |
| `sw` | Kiswahili | Swahili | 94% | 71% | LTR |
| `ss` | siSwati | Swati | 94% | 97% | LTR |
| `sv` | Svenska | Swedish | 94% | 98% | LTR |
| `tl` | Tagalog | Tagalog | 91% | 84% | LTR |
| `ty` | Reo Tahiti | Tahitian | 96% | 92% | LTR |
| `tg` | Тоҷикӣ | Tajik | 94% | 97% | LTR |
| `ta` | தமிழ் | Tamil | 94% | 97% | LTR |
| `tt` | Татарча | Tatar | 95% | 97% | LTR |
| `te` | తెలుగు | Telugu | 95% | 97% | LTR |
| `th` | ไทย | Thai | 95% | 99% | LTR |
| `bo` | བོད་སྐད | Tibetan | 94% | 97% | LTR |
| `ti` | ትግርኛ | Tigrinya | 95% | 96% | LTR |
| `to` | Lea faka-Tonga | Tonga | 94% | 90% | LTR |
| `torbeski` | Torbeški | Torbeški | 95% | 96% | LTR |
| `zh-hant` | 繁體中文 | Traditional Chinese | 96% | 99% | LTR |
| `ts` | Xitsonga | Tsonga | 93% | 77% | LTR |
| `tn` | Setswana | Tswana | 92% | 97% | LTR |
| `tr` | Türkçe | Turkish | 93% | 77% | LTR |
| `tk` | Türkmençe | Turkmen | 94% | 77% | LTR |
| `tw` | Twi | Twi | 96% | 92% | LTR |
| `uk` | Українська | Ukrainian | 95% | 89% | LTR |
| `ur` | اردو | Urdu | 94% | 97% | RTL |
| `ug` | ئۇيغۇرچە | Uyghur | 96% | 97% | RTL |
| `uz` | Oʻzbekcha | Uzbek | 95% | 88% | LTR |
| `ve` | Tshivenḓa | Venda | 96% | 76% | LTR |
| `vi` | Tiếng Việt | Vietnamese | 95% | 99% | LTR |
| `vo` | Volapük | Volapuk | 96% | 97% | LTR |
| `wa` | Walon | Walloon | 96% | 87% | LTR |
| `cy` | Cymraeg | Welsh | 93% | 84% | LTR |
| `fy` | Frysk | Western Frisian | 93% | 75% | LTR |
| `wo` | Wolof | Wolof | 96% | 79% | LTR |
| `xh` | isiXhosa | Xhosa | 95% | 97% | LTR |
| `yi` | ייִדיש | Yiddish | 96% | 74% | RTL |
| `yo` | Yorùbá | Yoruba | 96% | 80% | LTR |
| `za` | Vahcuengh | Zhuang | 96% | 76% | LTR |
| `zu` | isiZulu | Zulu | 95% | 97% | LTR |
