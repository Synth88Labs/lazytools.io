import { useState } from 'preact/hooks';

export default function RobotsTxtTool() {
  const [mode, setMode] = useState<'all' | 'none' | 'custom'>('custom');
  const [disallow, setDisallow] = useState('/admin/\n/cart/\n/*.json$');
  const [sitemap, setSitemap] = useState('https://example.com/sitemap.xml');
  const [delay, setDelay] = useState('');
  const [copied, setCopied] = useState(false);

  const lines: string[] = ['User-agent: *'];
  if (mode === 'all') lines.push('Disallow:');
  else if (mode === 'none') lines.push('Disallow: /');
  else {
    const paths = disallow.split('\n').map((s) => s.trim()).filter(Boolean);
    if (paths.length === 0) lines.push('Disallow:');
    else paths.forEach((p) => lines.push(`Disallow: ${p}`));
  }
  if (delay.trim()) lines.push(`Crawl-delay: ${delay.trim()}`);
  if (sitemap.trim()) { lines.push(''); lines.push(`Sitemap: ${sitemap.trim()}`); }
  const out = lines.join('\n');

  const copy = async () => { try { await navigator.clipboard.writeText(out); setCopied(true); setTimeout(() => setCopied(false), 1400); } catch {} };

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
      <div class="grid gap-5 lg:grid-cols-2">
        <div class="space-y-4">
          <div>
            <span class="text-sm font-medium text-slate-600">Crawling</span>
            <div class="mt-1 flex flex-wrap gap-1.5">
              {([['custom', 'Custom'], ['all', 'Allow all'], ['none', 'Block all']] as const).map(([v, l]) => (
                <button type="button" onClick={() => setMode(v)} class={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${mode === v ? 'bg-brand-700 text-white' : 'border border-slate-300 bg-white text-slate-600 hover:border-brand-400'}`}>{l}</button>
              ))}
            </div>
          </div>
          {mode === 'custom' && (
            <label class="block">
              <span class="text-sm font-medium text-slate-600">Disallow paths (one per line)</span>
              <textarea value={disallow} rows={5} onInput={(e) => setDisallow((e.target as HTMLTextAreaElement).value)} class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-200" />
            </label>
          )}
          <label class="block">
            <span class="text-sm font-medium text-slate-600">Sitemap URL</span>
            <input type="text" value={sitemap} onInput={(e) => setSitemap((e.target as HTMLInputElement).value)} class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-200" />
          </label>
          <label class="block">
            <span class="text-sm font-medium text-slate-600">Crawl-delay (optional, seconds)</span>
            <input type="number" value={delay} placeholder="none" onInput={(e) => setDelay((e.target as HTMLInputElement).value)} class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-200" />
          </label>
        </div>
        <div>
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold uppercase tracking-wide text-slate-400">robots.txt</span>
            <button type="button" onClick={copy} class="rounded-lg bg-brand-700 px-3 py-1 text-xs font-semibold text-white transition hover:bg-brand-800">{copied ? '✓ Copied!' : 'Copy'}</button>
          </div>
          <pre class="mt-1 min-h-[200px] overflow-x-auto rounded-lg bg-slate-900 p-3 text-sm leading-relaxed text-slate-100"><code>{out}</code></pre>
          <p class="mt-2 text-xs text-slate-500">Save as <code class="font-mono">robots.txt</code> at your site root (example.com/robots.txt).</p>
        </div>
      </div>
    </div>
  );
}
