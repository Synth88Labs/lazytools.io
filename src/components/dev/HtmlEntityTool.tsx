import { useState } from 'preact/hooks';

const NAMED: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', copy: '©', reg: '®', trade: '™', hellip: '…', mdash: '—', ndash: '–', euro: '€', pound: '£', cent: '¢', deg: '°', times: '×', divide: '÷' };
const REV: Record<string, string> = { '&': 'amp', '<': 'lt', '>': 'gt', '"': 'quot', "'": 'apos' };

function encode(s: string, all: boolean): string {
  let out = '';
  for (const ch of s) {
    if (REV[ch]) out += `&${REV[ch]};`;
    else if (all && ch.codePointAt(0)! > 127) out += `&#${ch.codePointAt(0)};`;
    else out += ch;
  }
  return out;
}
function decode(s: string): string {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&([a-z]+);/gi, (m, name) => (NAMED[name] ?? NAMED[name.toLowerCase()] ?? m));
}

export default function HtmlEntityTool() {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [all, setAll] = useState(false);
  const [input, setInput] = useState('<p class="note">Café & co. — "quoted"</p>');
  const [copied, setCopied] = useState(false);

  const out = mode === 'encode' ? encode(input, all) : decode(input);
  const copy = async () => { try { await navigator.clipboard.writeText(out); setCopied(true); setTimeout(() => setCopied(false), 1400); } catch {} };

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
      <div class="flex flex-wrap items-center gap-3">
        <div class="flex gap-1.5">
          {([['encode', 'Encode'], ['decode', 'Decode']] as const).map(([v, l]) => (
            <button type="button" onClick={() => setMode(v)} class={`rounded-lg px-4 py-1.5 text-sm font-semibold transition ${mode === v ? 'bg-brand-700 text-white' : 'border border-slate-300 bg-white text-slate-600 hover:border-brand-400'}`}>{l}</button>
          ))}
        </div>
        {mode === 'encode' && (
          <label class="flex items-center gap-1.5 text-sm font-medium text-slate-600"><input type="checkbox" checked={all} class="accent-brand-600" onChange={(e) => setAll((e.target as HTMLInputElement).checked)} /> Encode all non-ASCII</label>
        )}
      </div>
      <div class="mt-4 grid gap-4 lg:grid-cols-2">
        <label class="block">
          <span class="text-sm font-medium text-slate-600">{mode === 'encode' ? 'Text / HTML' : 'Encoded text'}</span>
          <textarea value={input} rows={8} onInput={(e) => setInput((e.target as HTMLTextAreaElement).value)} class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-200" />
        </label>
        <div>
          <div class="flex items-center justify-between">
            <span class="text-sm font-medium text-slate-600">{mode === 'encode' ? 'Encoded' : 'Decoded'}</span>
            <button type="button" onClick={copy} class="rounded-lg bg-brand-700 px-3 py-1 text-xs font-semibold text-white transition hover:bg-brand-800">{copied ? '✓ Copied!' : 'Copy'}</button>
          </div>
          <pre class="mt-1 h-[198px] overflow-auto whitespace-pre-wrap break-words rounded-lg bg-slate-900 p-3 font-mono text-sm text-slate-100">{out}</pre>
        </div>
      </div>
    </div>
  );
}
