#!/usr/bin/env python3
"""Read one clip's narration from the scenarios, exactly as written (no normalisation).

    python3 scripts/clip_text.py 7            # JSON: lines, outro text, outro rows, star line
    python3 scripts/clip_text.py 7 --body     # the body text for the voice engine (one paragraph per line)
    python3 scripts/clip_text.py 7 --outro    # the outro sentence

The scenarios are docs/content-v3/clips/scenarios-02-10.md and scenarios-11-20.md.
"""
import json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
DOCS = os.path.join(ROOT, 'docs', 'content-v3', 'clips')
FA = '۰۱۲۳۴۵۶۷۸۹'


def fa2(n):
    return ''.join(FA[int(d)] for d in f'{n:02d}')


def clip(n):
    path = os.path.join(DOCS, 'scenarios-02-10.md' if n <= 10 else 'scenarios-11-20.md')
    text = open(path, encoding='utf-8').read()
    heads = [m for m in re.finditer(r'^## کلیپ (\S+) · (.+)$', text, re.M)]
    for i, m in enumerate(heads):
        if m.group(1) == fa2(n):
            end = heads[i + 1].start() if i + 1 < len(heads) else len(text)
            sec = text[m.start():end]
            break
    else:
        sys.exit(f'clip {n} not found in {path}')
    om = re.search(r'\*\*اوترو:\*\* «(.+?)» · ردیف‌ها: «(.+?)» / «(.+?)»', sec)
    lines, star = [], None
    for row in re.finditer(r'^\| (L\d+)( ★)? \| (.+?) \| ', sec, re.M):
        lines.append({'id': row.group(1), 'text': row.group(3)})
        if row.group(2):
            star = row.group(1)
    return {
        'clip': n,
        'title': m.group(2).strip(),
        'heading': m.group(0),
        'file': os.path.relpath(path, ROOT),
        'lines': lines,
        'star': star,
        'outro': om.group(1),
        'rows': [om.group(2), om.group(3)],
    }


if __name__ == '__main__':
    c = clip(int(sys.argv[1]))
    if '--body' in sys.argv:
        print('\n\n'.join(l['text'] for l in c['lines']))
    elif '--outro' in sys.argv:
        print(c['outro'])
    else:
        print(json.dumps(c, ensure_ascii=False, indent=2))
