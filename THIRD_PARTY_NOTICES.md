# Third-party notices

OpenAmer is an independently developed agent project, built and maintained by
OpenAmer. Two bodies of code carry an MIT attribution: the Python modules listed
below, and the desktop component layer described further down. Each derived file
names the upstream commit it derives from. Nothing outside those files is
taken from another project.

The upstream work is by Nous Research
(https://github.com/NousResearch/hermes-agent), MIT-licensed, and reproduced
in full at the end of this file.

  - openamer_cli/_early_recovery.py
      dependency-recovery and runtime-diagnosis patterns
  - tools/desktop_ui.py
      the blocking requester shape
  - tools/drive_preview_tool.py
      the ref/inventory idea and the "re-inventory after acting" shape
  - apps/desktop/src/lib/preview-act/act-in-page.ts
      the ref/inventory idea and the "re-inventory after acting" shape
  - agent/interrupt_compat.py
      the inspect-based keyword-acceptance probe
  - openamer_cli/archive_safe.py
      the safe tar.gz path-normalization primitives
  - openamer_cli/kanban_db_graph.py
      the task-graph initialization and atomic decomposition persistence
  - openamer_cli/kanban_swarm.py
      the kanban swarm topology helpers

The attribution in each of those files names the upstream commit the work was
derived from. Everything else in this product is OpenAmer's own work. The
derived portions above are distributed under the MIT License reproduced below.

--------------------------------------------------------------------------------
Desktop component library (163 files)

The desktop app's React component library, the store slices and the pure
helper modules are derived from upstream. Each of these 163 files carries a
machine-readable provenance marker naming the exact upstream path and commit
it derives from:

    // Upstream-Derived: apps/desktop/src/lib/json-format.ts @ 0c190083c (MIT)

The markers live in the file headers. The full list, with the upstream commit
for every file, is in:

    reports/upstream-independence-audit-desktop.json

These files are the layers with no product-specific behavior to differentiate
from upstream: a React component library, a Zustand-style store and pure
helpers. The rest of the desktop app (621 files, 88.09% of the upstream
desktop tree) carries OpenAmer's own implementation.

The upstream commits are MIT-licensed, as reproduced above.

MIT License

Copyright (c) 2025 Nous Research

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
