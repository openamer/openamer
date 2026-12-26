# OpenAmer Browser

Electron browser (tabs, bookmarks, history, downloads, 16 UI locales).
Start page and default search engine: local OpenAmer Search (http://127.0.0.1:8090/),
started automatically when the browser launches and the port is closed.

    openamer browser            # start it
    openamer browser --status   # install path + node_modules present

Source: apps/browser/electron. Build: npm install && npm run build:win
