import { useState } from 'preact/hooks';

// Deterministic, order-independent pseudo-score from the two names. Just for fun.
function score(a: string, b: string): number {
  const s = [a.trim().toLowerCase(), b.trim().toLowerCase()].sort().join('❤');
  if (!a.trim() || !b.trim()) return 0;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h) % 101;
}
function message(p: number): string {
  if (p >= 90) return 'A perfect match, soulmates! 💞';
  if (p >= 75) return 'Strong connection, this one has real spark. 💕';
  if (p >= 55) return 'Great potential, worth exploring. 💗';
  if (p >= 40) return 'A promising start with room to grow. 💓';
  if (p >= 20) return 'It could work with effort and honesty. 💛';
  return 'Opposites attract, who knows? 🤔';
}

export default function LoveCalculatorTool() {
  const [a, setA] = useState('Alex');
  const [b, setB] = useState('Jordan');
  const [result, setResult] = useState<number | null>(null);

  const calc = () => setResult(score(a, b));
  const p = result ?? 0;

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm text-center">
      <div class="mx-auto grid max-w-md gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <label class="block text-left"><span class="text-sm font-medium text-slate-600">Your name</span>
          <input type="text" value={a} onInput={(e) => setA((e.target as HTMLInputElement).value)} class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-brand-400" />
        </label>
        <span class="pb-2 text-2xl">❤️</span>
        <label class="block text-left"><span class="text-sm font-medium text-slate-600">Their name</span>
          <input type="text" value={b} onInput={(e) => setB((e.target as HTMLInputElement).value)} class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-brand-400" />
        </label>
      </div>
      <button type="button" onClick={calc} class="mt-5 rounded-xl bg-rose-500 px-8 py-3 text-base font-semibold text-white transition hover:bg-rose-600">Calculate love 💘</button>

      {result !== null && (
        <div class="mx-auto mt-6 max-w-md">
          <p class="text-6xl font-extrabold text-rose-500">{p}%</p>
          <div class="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-200">
            <div class="h-full rounded-full bg-gradient-to-r from-rose-400 to-rose-600 transition-all duration-700" style={`width:${p}%`} />
          </div>
          <p class="mt-3 text-lg font-medium text-slate-700">{message(p)}</p>
          <p class="mt-2 text-xs text-slate-400">Just for fun, the same names always give the same result.</p>
        </div>
      )}
    </div>
  );
}
