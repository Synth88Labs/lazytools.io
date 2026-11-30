import { useState } from 'preact/hooks';

const FIRST = 'James Mary John Patricia Robert Jennifer Michael Linda David Elizabeth Maria Sofia Liam Olivia Noah Emma Aarav Priya Chen Yuki Omar Fatima Lucas Mia'.split(' ');
const LAST = 'Smith Johnson Williams Brown Jones Garcia Miller Davis Rodriguez Martinez Lee Kim Patel Khan Nguyen Silva Rossi Dubois Muller Kowalski'.split(' ');
const STREETS = 'Oak Maple Cedar Pine Elm Washington Lake Hill Park River Sunset Main Church Market'.split(' ');
const CITIES = 'Springfield Riverside Franklin Greenville Bristol Clinton Fairview Salem Madison Georgetown'.split(' ');
const DOMAINS = ['example.com', 'mail.test', 'inbox.example', 'demo.email'];

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const rint = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

function makePerson() {
  const first = pick(FIRST), last = pick(LAST);
  const user = `${first}.${last}`.toLowerCase() + rint(1, 99);
  return {
    Name: `${first} ${last}`,
    Email: `${user}@${pick(DOMAINS)}`,
    Username: user,
    Phone: `(${rint(200, 989)}) ${rint(200, 989)}-${String(rint(0, 9999)).padStart(4, '0')}`,
    Address: `${rint(10, 9999)} ${pick(STREETS)} St`,
    City: pick(CITIES),
    Zip: String(rint(10000, 99999)),
    Company: `${pick(LAST)} ${pick(['Labs', 'Group', 'Co', 'Systems', 'Works'])}`,
  };
}

export default function FakeDataTool() {
  const [p, setP] = useState(makePerson());
  const [copied, setCopied] = useState('');

  const copy = async (v: string) => { try { await navigator.clipboard.writeText(v); setCopied(v); setTimeout(() => setCopied(''), 1200); } catch {} };

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
      <div class="flex items-center justify-between">
        <p class="text-sm font-medium text-slate-600">Randomly generated test identity</p>
        <button type="button" onClick={() => setP(makePerson())} class="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-800">↻ Generate</button>
      </div>
      <dl class="mt-4 divide-y divide-slate-100 rounded-xl bg-white ring-1 ring-slate-200">
        {Object.entries(p).map(([k, v]) => (
          <div class="flex items-center justify-between gap-3 px-4 py-2.5">
            <dt class="text-sm text-slate-500">{k}</dt>
            <dd class="flex items-center gap-2">
              <span class="font-mono text-sm text-slate-900">{v}</span>
              <button type="button" onClick={() => copy(v)} class="rounded px-2 py-0.5 text-xs font-semibold text-brand-600 hover:bg-brand-50">{copied === v ? '✓' : 'Copy'}</button>
            </dd>
          </div>
        ))}
      </dl>
      <p class="mt-3 text-xs text-slate-500">🔒 Entirely fictional, for testing and mockups. Any resemblance to a real person is coincidental.</p>
    </div>
  );
}
