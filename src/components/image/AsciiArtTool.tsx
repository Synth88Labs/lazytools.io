import { useRef, useState } from 'preact/hooks';

const RAMP = ['@%#*+=-:. ', ' .:-=+*#%@'];

export default function AsciiArtTool() {
  const [cols, setCols] = useState(80);
  const [invert, setInvert] = useState(false);
  const [art, setArt] = useState('');
  const [copied, setCopied] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const render = (c = cols, inv = invert) => {
    const img = imgRef.current;
    if (!img) return;
    const ramp = inv ? RAMP[1] : RAMP[0];
    const aspect = img.naturalHeight / img.naturalWidth;
    const rows = Math.max(1, Math.round(c * aspect * 0.5)); // chars are ~2x tall
    const cv = document.createElement('canvas');
    cv.width = c; cv.height = rows;
    const ctx = cv.getContext('2d')!;
    ctx.drawImage(img, 0, 0, c, rows);
    const data = ctx.getImageData(0, 0, c, rows).data;
    let out = '';
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < c; x++) {
        const i = (y * c + x) * 4;
        const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
        out += ramp[Math.min(ramp.length - 1, Math.floor(lum * ramp.length))];
      }
      out += '\n';
    }
    setArt(out);
  };

  const load = (file: File) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { imgRef.current = img; render(); URL.revokeObjectURL(url); };
    img.src = url;
  };

  const copy = async () => { try { await navigator.clipboard.writeText(art); setCopied(true); setTimeout(() => setCopied(false), 1400); } catch {} };
  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([art], { type: 'text/plain' }));
    a.download = 'ascii-art.txt'; a.click();
  };

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
      <div class="flex flex-wrap items-center gap-4">
        <label class="block text-sm">
          <input type="file" accept="image/*" onChange={(e) => { const f = (e.target as HTMLInputElement).files?.[0]; if (f) load(f); }} class="text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-700 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-brand-800" />
        </label>
        <label class="flex items-center gap-2 text-sm font-medium text-slate-600">Width <input type="range" min="40" max="160" value={cols} class="accent-brand-600" onInput={(e) => { const v = parseInt((e.target as HTMLInputElement).value); setCols(v); render(v, invert); }} /> <span class="font-mono">{cols}</span></label>
        <label class="flex items-center gap-1.5 text-sm font-medium text-slate-600"><input type="checkbox" checked={invert} class="accent-brand-600" onChange={(e) => { const v = (e.target as HTMLInputElement).checked; setInvert(v); render(cols, v); }} /> Invert</label>
      </div>
      {art ? (
        <>
          <div class="mt-3 flex items-center justify-end gap-2">
            <button type="button" onClick={copy} class="rounded-lg bg-brand-700 px-3 py-1 text-xs font-semibold text-white transition hover:bg-brand-800">{copied ? '✓ Copied!' : 'Copy'}</button>
            <button type="button" onClick={download} class="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-600 hover:border-brand-400">Download .txt</button>
          </div>
          <pre class="mt-1 overflow-auto rounded-lg bg-slate-900 p-3 text-[6px] leading-[6px] text-emerald-300 sm:text-[8px] sm:leading-[8px]"><code>{art}</code></pre>
        </>
      ) : (
        <p class="mt-6 text-center text-sm text-slate-500">Upload an image to turn it into text art. Everything runs in your browser.</p>
      )}
    </div>
  );
}
