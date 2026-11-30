import { useState } from 'preact/hooks';

interface Row { day: string; start: string; end: string; brk: string }
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function hours(r: Row): number {
  if (!r.start || !r.end) return 0;
  const [sh, sm] = r.start.split(':').map(Number);
  const [eh, em] = r.end.split(':').map(Number);
  let mins = eh * 60 + em - (sh * 60 + sm);
  if (mins < 0) mins += 24 * 60; // overnight
  mins -= parseInt(r.brk || '0') || 0;
  return Math.max(0, mins) / 60;
}
const fmtH = (h: number) => `${Math.floor(h)}h ${Math.round((h % 1) * 60)}m`;

export default function TimesheetTool() {
  const [rows, setRows] = useState<Row[]>(DAYS.slice(0, 5).map((d) => ({ day: d, start: '09:00', end: '17:00', brk: '30' })));
  const [rate, setRate] = useState('');

  const set = (i: number, k: keyof Row, v: string) => setRows((r) => r.map((row, j) => (j === i ? { ...row, [k]: v } : row)));
  const add = () => setRows((r) => [...r, { day: '', start: '', end: '', brk: '0' }]);
  const del = (i: number) => setRows((r) => r.filter((_, j) => j !== i));

  const total = rows.reduce((s, r) => s + hours(r), 0);
  const pay = rate ? total * (parseFloat(rate) || 0) : null;

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead><tr class="text-left text-slate-500">
            <th class="py-1 font-medium">Day</th><th class="py-1 font-medium">Start</th><th class="py-1 font-medium">End</th><th class="py-1 font-medium">Break (min)</th><th class="py-1 text-right font-medium">Hours</th><th></th>
          </tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr class="border-t border-slate-100">
                <td class="py-1.5 pr-2"><input type="text" value={r.day} onInput={(e) => set(i, 'day', (e.target as HTMLInputElement).value)} class="w-16 rounded border border-slate-300 bg-white px-2 py-1" /></td>
                <td class="py-1.5 pr-2"><input type="time" value={r.start} onInput={(e) => set(i, 'start', (e.target as HTMLInputElement).value)} class="rounded border border-slate-300 bg-white px-2 py-1" /></td>
                <td class="py-1.5 pr-2"><input type="time" value={r.end} onInput={(e) => set(i, 'end', (e.target as HTMLInputElement).value)} class="rounded border border-slate-300 bg-white px-2 py-1" /></td>
                <td class="py-1.5 pr-2"><input type="number" value={r.brk} min="0" onInput={(e) => set(i, 'brk', (e.target as HTMLInputElement).value)} class="w-16 rounded border border-slate-300 bg-white px-2 py-1" /></td>
                <td class="py-1.5 text-right font-mono font-semibold text-slate-900">{fmtH(hours(r))}</td>
                <td class="py-1.5 text-right"><button type="button" onClick={() => del(i)} class="px-2 text-slate-300 hover:text-red-500">✕</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div class="mt-3 flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={add} class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-brand-400">+ Add row</button>
        <label class="flex items-center gap-2 text-sm text-slate-600">Hourly rate
          <input type="number" value={rate} placeholder="optional" onInput={(e) => setRate((e.target as HTMLInputElement).value)} class="w-24 rounded border border-slate-300 bg-white px-2 py-1" />
        </label>
      </div>
      <div class="mt-4 rounded-xl bg-brand-50 p-4 text-center ring-1 ring-brand-100">
        <p class="text-xs font-semibold uppercase tracking-wide text-brand-700">Total</p>
        <p class="mt-1 text-3xl font-extrabold text-brand-800">{total.toFixed(2)} hours <span class="text-lg font-bold text-slate-500">({fmtH(total)})</span></p>
        {pay !== null && <p class="mt-1 text-lg font-semibold text-slate-700">Pay: {pay.toLocaleString(undefined, { style: 'currency', currency: 'USD' })}</p>}
      </div>
    </div>
  );
}
