import { useState } from 'preact/hooks';

interface Row { from: string; to: string }

export default function HtaccessRedirectTool() {
  const [rows, setRows] = useState<Row[]>([{ from: '/old-page', to: '/new-page' }]);
  const [code, setCode] = useState<'301' | '302'>('301');
  const [https, setHttps] = useState(true);
  const [www, setWww] = useState<'none' | 'www' | 'nonwww'>('none');
  const [copied, setCopied] = useState(false);

  const set = (i: number, k: keyof Row, v: string) => setRows((r) => r.map((row, j) => (j === i ? { ...row, [k]: v } : row)));
  const add = () => setRows((r) => [...r, { from: '', to: '' }]);
  const del = (i: number) => setRows((r) => r.filter((_, j) => j !== i));

  const lines: string[] = ['RewriteEngine On'];
  if (https) { lines.push('', '# Force HTTPS', 'RewriteCond %{HTTPS} off', 'RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]'); }
  if (www === 'www') { lines.push('', '# Force www', 'RewriteCond %{HTTP_HOST} !^www\\. [NC]', 'RewriteRule ^(.*)$ https://www.%{HTTP_HOST}%{REQUEST_URI} [L,R=301]'); }
  if (www === 'nonwww') { lines.push('', '# Force non-www', 'RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]', 'RewriteRule ^(.*)$ https://%1%{REQUEST_URI} [L,R=301]'); }
  const valid = rows.filter((r) => r.from.trim() && r.to.trim());
  if (valid.length) {
    lines.push('', '# Redirects');
    valid.forEach((r) => {
      const from = r.from.trim().replace(/^\//, '').replace(/[.?]/g, '\\$&');
      lines.push(`RewriteRule ^${from}/?$ ${r.to.trim()} [L,R=${code}]`);
    });
  }
  const out = lines.join('\n');
  const copy = async () => { try { await navigator.clipboard.writeText(out); setCopied(true); setTimeout(() => setCopied(false), 1400); } catch {} };

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
      <div class="grid gap-5 lg:grid-cols-2">
        <div class="space-y-4">
          <div class="flex flex-wrap items-center gap-4">
            <label class="text-sm font-medium text-slate-600">Type
              <select value={code} onChange={(e) => setCode((e.target as HTMLSelectElement).value as '301' | '302')} class="ml-2 rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm">
                <option value="301">301 (permanent)</option>
                <option value="302">302 (temporary)</option>
              </select>
            </label>
            <label class="flex items-center gap-1.5 text-sm font-medium text-slate-600"><input type="checkbox" checked={https} class="accent-brand-600" onChange={(e) => setHttps((e.target as HTMLInputElement).checked)} /> Force HTTPS</label>
          </div>
          <div class="flex flex-wrap gap-1.5">
            {([['none', 'No www rule'], ['www', 'Force www'], ['nonwww', 'Force non-www']] as const).map(([v, l]) => (
              <button type="button" onClick={() => setWww(v)} class={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${www === v ? 'bg-brand-700 text-white' : 'border border-slate-300 bg-white text-slate-600 hover:border-brand-400'}`}>{l}</button>
            ))}
          </div>
          <div class="space-y-2">
            <span class="text-sm font-medium text-slate-600">Redirects (old path → new URL)</span>
            {rows.map((r, i) => (
              <div class="flex items-center gap-2">
                <input type="text" value={r.from} placeholder="/old-page" onInput={(e) => set(i, 'from', (e.target as HTMLInputElement).value)} class="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-sm outline-none focus:border-brand-400" />
                <span class="text-slate-400">→</span>
                <input type="text" value={r.to} placeholder="/new-page" onInput={(e) => set(i, 'to', (e.target as HTMLInputElement).value)} class="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-sm outline-none focus:border-brand-400" />
                <button type="button" onClick={() => del(i)} class="shrink-0 rounded px-2 py-1 text-slate-400 hover:text-red-600">✕</button>
              </div>
            ))}
            <button type="button" onClick={add} class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-brand-400">+ Add redirect</button>
          </div>
        </div>
        <div>
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold uppercase tracking-wide text-slate-400">.htaccess</span>
            <button type="button" onClick={copy} class="rounded-lg bg-brand-700 px-3 py-1 text-xs font-semibold text-white transition hover:bg-brand-800">{copied ? '✓ Copied!' : 'Copy'}</button>
          </div>
          <pre class="mt-1 min-h-[220px] overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs leading-relaxed text-slate-100"><code>{out}</code></pre>
        </div>
      </div>
    </div>
  );
}
