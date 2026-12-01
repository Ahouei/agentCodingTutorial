#!/usr/bin/env python3
"""Put a clip's «فرق‌ها» (differences) section under its own scenario, safely while other agents do the same.

    python3 scripts/add_differences.py 07 out/diff-07.md

The text file holds the section body (Markdown, Persian). It is placed at the end of the clip's section, under the heading
«### فرق‌ها با سناریو (کلیپ NN)», replacing an earlier one. The scenario file is locked while it is rewritten.
"""
import fcntl, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from clip_text import clip, fa2, ROOT  # noqa: E402

n = int(sys.argv[1])
body = open(sys.argv[2], encoding='utf-8').read().strip()
c = clip(n)
path = os.path.join(ROOT, c['file'])
title = f'### فرق‌ها با سناریو (کلیپ {fa2(n)})'
with open(path, 'r+', encoding='utf-8') as fh:
    fcntl.flock(fh, fcntl.LOCK_EX)
    text = fh.read()
    start = text.index(c['heading'])
    nxt = re.search(r'^## کلیپ ', text[start + len(c['heading']):], re.M)
    end = start + len(c['heading']) + nxt.start() if nxt else len(text)
    sec = text[start:end]
    sec = re.sub(r'\n### فرق‌ها با سناریو \(کلیپ [^)]*\)\n.*?(?=\n---\n|\Z)', '', sec, flags=re.S)
    tail = '\n---\n' if sec.rstrip().endswith('---') else ''
    core = sec.rstrip()
    if core.endswith('---'):
        core = core[: -3].rstrip()
    new = f'{core}\n\n{title}\n\n{body}\n\n' + ('---\n\n' if tail or nxt else '')
    text = text[:start] + new + text[end:].lstrip('\n')
    fh.seek(0)
    fh.write(text)
    fh.truncate()
print('added to', c['file'])
