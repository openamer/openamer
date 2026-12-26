# OpenAmer Search

A self-hosted web search engine: own crawler, own inverted index (SQLite FTS5),
own ranking, plus a live-web layer. Google-style UI, own brand mark.

    http://127.0.0.1:8090/

## What it is (honest scope)

* **Own index** - the crawler (`app/indexer.py`) fetches pages, extracts title,
  description, body and outbound links, stores them in `data/search.db`
  (FTS5 full-text + link graph). Ranking is BM25 from FTS5 weighted by
  title/description match, PageRank over the crawled link graph, and click
  feedback (`clicks` table, learns which results get opened).
* **Live web** - no self-hosted index covers the whole web, so every query also
  fans out to sources that publish stable results with real URLs on purpose:
  Bing RSS, Wikipedia API (de/en), Hacker News Algolia, Google News RSS.
  Bot-poisoned result sets (Bing HTML on this IP) are rejected by a relevance
  sanity check. Each result is labelled with its provider.
* It does **not** have Google's index, Google's scale, or Google's
  infrastructure. It is a working search engine over what it crawled, with a
  live-web fallback.

## Layout

    app/indexer.py    crawler, page extractor, FTS5 schema, PageRank, wiki API ingest
    app/server.py     HTTP server, ranking, snippet/highlight, HTML rendering
    app/websearch.py  live-web layer (meta search, per-provider)
    app/static/       CSS (Google-style, own logo)
    data/search.db    the index (SQLite)
    data/crawl.log    crawl log

## Usage

    python app/indexer.py wikicrawl --n 400 --lang de      # encyclopedic seed
    python app/indexer.py crawl --max-pages 500 --depth 2 # spider from data/seeds.txt
    python app/indexer.py pagerank
    python app/indexer.py status

    python app/server.py                                   # 127.0.0.1:8090

Endpoints: `/` `/search?q=&src=all|index|web` `/api/search?q=` `/suggest?q=`
`/goto?id=` `/stats` `/lucky?q=`

## Crawling rules

* `robots.txt` is respected per host (`urllib.robotparser`, cached per domain).
* Wikipedia's robots.txt blocks generic crawlers, so Wikipedia content enters
  through the official API (`explaintext`, allowed for this use) instead of
  HTML fetching - no rule bending.
* One fixed descriptive User-Agent, same-host link following only.
