#!/usr/bin/env python3
"""Write a private Remotion entry for one clip (out/entry-NN.tsx, git-ignored), so clips can be rendered while being
built in parallel without touching src/Root.tsx:

    python3 scripts/clip_entry.py 07      → ENTRY=out/entry-07.tsx scripts/render_clip.sh 07 meet-the-agents

The clip file must export `ClipNN` and `CLIPNN_FRAMES` (src/clips/ClipNN.tsx).
"""
import os, sys

n = sys.argv[1].zfill(2)
here = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'out')
os.makedirs(here, exist_ok=True)
path = os.path.join(here, f'entry-{n}.tsx')
open(path, 'w').write(f"""import {{ Composition, registerRoot }} from 'remotion';
import {{ Clip{n}, CLIP{n}_FRAMES }} from '../src/clips/Clip{n}';

const Root = () => <Composition id="Clip{n}Fa" component={{Clip{n}}} defaultProps={{{{ showBit: true }}}} durationInFrames={{CLIP{n}_FRAMES}} fps={{30}} width={{1080}} height={{1080}} />;
registerRoot(Root);
""")
print(os.path.relpath(path, os.path.join(here, '..')))
