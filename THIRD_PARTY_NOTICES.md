# Third-party notices

OpenAmer is an independently developed agent project, built and maintained by
OpenAmer. The files listed below carry an MIT attribution for a specific idea or
code shape taken from earlier work. Where the code itself derives from upstream,
the file header names the upstream commit it derives from; nothing outside those
files is taken from another project.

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
derived from, where the code itself derives. Everything else in this product is
OpenAmer's own work. The portions above are distributed under the MIT License
reproduced below.

--------------------------------------------------------------------------------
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
