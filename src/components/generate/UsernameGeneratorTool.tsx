import { useState } from 'preact/hooks';

const ADJ = 'swift silent cosmic lunar solar rapid brave clever quiet golden crimson azure shadow frost neon turbo mighty royal wild epic hidden noble prime vivid stellar'.split(' ');
const NOUN = 'falcon tiger otter raven phoenix comet pixel ninja wizard panther dragon viper eagle wolf fox lynx hawk cobra bison rhino bear puma orca hydra golem'.split(' ');

type Style = 'words' | 'wordsNum' | 'gamer';
function make(style: Style): string {
  const a = ADJ[Math.floor(Math.random() * ADJ.length)];
  const n = NOUN[Math.floor(Math.random() * NOUN.length)];
  const num = Math.floor(Math.random() * 900 + 100);
  const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1);
  if (style === 'words') return `${cap(a)}${cap(n)}`;
  if (style === 'wordsNum') return `${cap(a)}${cap(n)}${num}`;
  const sep = Math.random() < 0.5 ? '_' : 'x';
  return `${a}${sep}${n}${num}`;
}

export default function UsernameGeneratorTool() {
  const [style, setStyle] = useState<Style>('wordsNum');
  const [list, setList] = useState<string[]>(() => Array.from({ length: 10 }, () => make('wordsNum')));
  const [copied, setCopied] = useState('');

  const regen = (s: Style = style) => setList(Array.from({ length: 10 }, () => make(s)));
  const copy = async (u: string) => { try { await navigator.clipboard.writeText(u); setCopied(u); setTimeout(() => setCopied(''), 1200); } catch {} };

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap gap-1.5">
          {([['words', 'Two words'], ['wordsNum', 'Words + number'], ['gamer', 'Gamer tag']] as const).map(([v, l]) => (
            <button type="button" onClick={() => { setStyle(v); regen(v); }} class={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${style === v ? 'bg-brand-700 text-white' : 'border border-slate-300 bg-white text-slate-600 hover:border-brand-400'}`}>{l}</button>
          ))}
        </div>
        <button type="button" onClick={() => regen()} class="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-800">↻ Generate</button>
      </div>
      <ul class="mt-4 grid gap-2 sm:grid-cols-2">
        {list.map((u) => (
          <li>
            <button type="button" onClick={() => copy(u)} class="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-left font-mono text-sm text-slate-800 transition hover:border-brand-400">
              <span>{u}</span>
              <span class="text-xs font-sans font-semibold text-brand-600">{copied === u ? '✓ Copied' : 'Copy'}</span>
            </button>
          </li>
        ))}
      </ul>
      <p class="mt-3 text-xs text-slate-500">Availability varies by platform, check before you register.</p>
    </div>
  );
}
