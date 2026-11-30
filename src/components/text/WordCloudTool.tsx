import { useMemo, useState } from 'preact/hooks';

const STOP = new Set('the a an and or but of to in on at for with is are was were be been being this that these those it its as by from he she they we you i me my your our their his her them not no so if then than too very can will just have has had do does did of at'.split(' '));
const COLORS = ['#1d87f1', '#059669', '#ea580c', '#7c3aed', '#db2777', '#0891b2', '#ca8a04'];

export default function WordCloudTool() {
  const [text, setText] = useState('Paste any text here and this tool turns the most frequent words into a word cloud. Common filler words are removed so the words that really matter stand out. Longer text makes a richer cloud. Try pasting an article, an essay, reviews or notes.');

  const words = useMemo(() => {
    const freq = new Map<string, number>();
    for (const raw of text.toLowerCase().split(/[^a-z0-9']+/)) {
      const w = raw.replace(/^'+|'+$/g, '');
      if (w.length < 3 || STOP.has(w)) continue;
      freq.set(w, (freq.get(w) || 0) + 1);
    }
    const arr = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 45);
    const max = arr[0]?.[1] || 1;
    return arr.map(([word, count], i) => ({ word, count, size: 14 + Math.round((count / max) * 46), color: COLORS[i % COLORS.length] }));
  }, [text]);

  const download = () => {
    const pad = 24, gapX = 16, gapY = 10, W = 800;
    const cv = document.createElement('canvas');
    const ctx = cv.getContext('2d')!;
    // measure + layout greedily into rows
    const rows: { items: typeof words; w: number; h: number }[] = [];
    let cur: typeof words = [], curW = 0, curH = 0;
    for (const it of words) {
      ctx.font = `800 ${it.size}px sans-serif`;
      const m = ctx.measureText(it.word).width;
      if (curW + m + gapX > W - pad * 2 && cur.length) { rows.push({ items: cur, w: curW, h: curH }); cur = []; curW = 0; curH = 0; }
      cur.push(it); curW += m + gapX; curH = Math.max(curH, it.size);
    }
    if (cur.length) rows.push({ items: cur, w: curW, h: curH });
    const H = pad * 2 + rows.reduce((s, r) => s + r.h + gapY, 0);
    cv.width = W; cv.height = H;
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
    ctx.textBaseline = 'alphabetic';
    let y = pad;
    for (const r of rows) {
      let x = (W - r.w) / 2;
      for (const it of r.items) {
        ctx.font = `800 ${it.size}px sans-serif`;
        ctx.fillStyle = it.color;
        ctx.fillText(it.word, x, y + r.h);
        x += ctx.measureText(it.word).width + gapX;
      }
      y += r.h + gapY;
    }
    const a = document.createElement('a');
    a.href = cv.toDataURL('image/png'); a.download = 'word-cloud.png'; a.click();
  };

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
      <label class="block">
        <span class="text-sm font-medium text-slate-600">Your text</span>
        <textarea value={text} rows={5} onInput={(e) => setText((e.target as HTMLTextAreaElement).value)} class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-200" />
      </label>
      <div class="mt-4 flex min-h-[200px] flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-xl border border-slate-200 bg-white p-6">
        {words.length === 0 && <p class="text-sm text-slate-400">Paste some text above.</p>}
        {words.map((w) => (
          <span style={`font-size:${w.size}px;color:${w.color};font-weight:800;line-height:1.1`} title={`${w.count}×`}>{w.word}</span>
        ))}
      </div>
      <div class="mt-3 flex justify-end">
        <button type="button" onClick={download} disabled={!words.length} class="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:opacity-40">⬇ Download PNG</button>
      </div>
    </div>
  );
}
