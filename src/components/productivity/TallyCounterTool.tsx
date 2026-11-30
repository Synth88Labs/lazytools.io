import { useEffect, useState } from 'preact/hooks';

interface Counter { id: number; label: string; count: number; step: number }
const KEY = 'lt-tally';

export default function TallyCounterTool() {
  const [counters, setCounters] = useState<Counter[]>([{ id: 1, label: 'Counter 1', count: 0, step: 1 }]);

  useEffect(() => {
    try { const s = localStorage.getItem(KEY); if (s) setCounters(JSON.parse(s)); } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(counters)); } catch {} }, [counters]);

  const upd = (id: number, fn: (c: Counter) => Counter) => setCounters((cs) => cs.map((c) => (c.id === id ? fn(c) : c)));
  const add = () => setCounters((cs) => [...cs, { id: Date.now(), label: `Counter ${cs.length + 1}`, count: 0, step: 1 }]);
  const del = (id: number) => setCounters((cs) => (cs.length > 1 ? cs.filter((c) => c.id !== id) : cs));

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
      <div class="grid gap-4 sm:grid-cols-2">
        {counters.map((c) => (
          <div class="rounded-2xl border border-slate-200 bg-white p-5 text-center">
            <div class="flex items-center justify-between gap-2">
              <input type="text" value={c.label} onInput={(e) => upd(c.id, (x) => ({ ...x, label: (e.target as HTMLInputElement).value }))} class="w-full rounded border-0 bg-transparent px-1 text-sm font-semibold text-slate-700 outline-none focus:bg-slate-50" />
              <button type="button" onClick={() => del(c.id)} class="shrink-0 text-slate-300 hover:text-red-500">✕</button>
            </div>
            <p class="my-3 font-mono text-6xl font-extrabold tabular-nums text-slate-900">{c.count}</p>
            <div class="flex items-center justify-center gap-3">
              <button type="button" onClick={() => upd(c.id, (x) => ({ ...x, count: x.count - x.step }))} class="h-12 w-12 rounded-full bg-slate-200 text-2xl font-bold text-slate-700 transition hover:bg-slate-300">−</button>
              <button type="button" onClick={() => upd(c.id, (x) => ({ ...x, count: x.count + x.step }))} class="h-16 w-16 rounded-full bg-brand-700 text-3xl font-bold text-white transition hover:bg-brand-800 active:scale-95">+</button>
              <button type="button" onClick={() => upd(c.id, (x) => ({ ...x, count: 0 }))} class="h-12 w-12 rounded-full border border-slate-300 bg-white text-sm font-semibold text-slate-600 transition hover:border-brand-400">↺</button>
            </div>
            <label class="mt-3 inline-flex items-center gap-2 text-xs text-slate-500">Step
              <input type="number" value={c.step} min="1" onInput={(e) => upd(c.id, (x) => ({ ...x, step: Math.max(1, parseInt((e.target as HTMLInputElement).value) || 1) }))} class="w-16 rounded border border-slate-300 bg-white px-2 py-1 text-center" />
            </label>
          </div>
        ))}
      </div>
      <button type="button" onClick={add} class="mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand-400">+ Add counter</button>
      <p class="mt-3 text-xs text-slate-500">🔒 Counts are saved in your browser's local storage, never uploaded.</p>
    </div>
  );
}
