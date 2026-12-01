// Render still frames of a composition, bundling once (for checklists).
//   node scripts/stills.cjs Clip07Fa out/stills/07 120 300 455        (scale: SCALE=2; ENTRY=out/entry-07.tsx)
// Writes <outDir>/<id>-<frame>.png. Frames are composition frames (intro included).
const path = require('path');
const V = path.join(__dirname, '..');
const { bundle } = require(path.join(V, 'node_modules/@remotion/bundler'));
const { renderStill, selectComposition } = require(path.join(V, 'node_modules/@remotion/renderer'));
(async () => {
  const [id, out, ...frames] = process.argv.slice(2);
  const be = process.env.BROWSER || '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
  const serveUrl = await bundle({ entryPoint: path.join(V, process.env.ENTRY || 'src/index.ts') });
  const composition = await selectComposition({ serveUrl, id, browserExecutable: be });
  require('fs').mkdirSync(out, { recursive: true });
  for (const f of frames) {
    try {
      await renderStill({ composition, serveUrl, frame: Number(f), output: path.join(out, `${id}-${String(f).padStart(4, '0')}.png`), browserExecutable: be, scale: Number(process.env.SCALE || 1) });
      process.stdout.write(f + ' ');
    } catch (e) {
      console.log('\nFRAME', f, String(e.message).slice(0, 400));
    }
  }
  console.log('done');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
