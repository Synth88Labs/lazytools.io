import { useEffect, useRef, useState } from 'preact/hooks';

export default function MemeTool() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [top, setTop] = useState('WHEN THE CODE');
  const [bottom, setBottom] = useState('WORKS FIRST TRY');
  const [fontSize, setFontSize] = useState(44);
  const [hasImg, setHasImg] = useState(false);

  const draw = () => {
    const c = canvasRef.current!;
    const ctx = c.getContext('2d')!;
    const img = imgRef.current;
    const W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    if (img) ctx.drawImage(img, 0, 0, W, H);
    else { ctx.fillStyle = '#e2e8f0'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#94a3b8'; ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Upload an image to start', W / 2, H / 2); }

    ctx.textAlign = 'center';
    ctx.font = `900 ${fontSize}px Impact, 'Arial Black', sans-serif`;
    ctx.lineJoin = 'round';
    ctx.lineWidth = fontSize / 7;
    ctx.strokeStyle = '#000';
    ctx.fillStyle = '#fff';
    const drawLine = (text: string, y: number) => {
      const t = text.toUpperCase();
      ctx.strokeText(t, W / 2, y, W - 20);
      ctx.fillText(t, W / 2, y, W - 20);
    };
    if (top) drawLine(top, fontSize + 10);
    if (bottom) drawLine(bottom, H - 20);
  };

  useEffect(() => { draw(); }, [top, bottom, fontSize, hasImg]);

  const load = (file: File) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const c = canvasRef.current!;
      const maxW = 600;
      const scale = Math.min(1, maxW / img.naturalWidth);
      c.width = Math.round(img.naturalWidth * scale);
      c.height = Math.round(img.naturalHeight * scale);
      imgRef.current = img;
      setHasImg(true);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const download = () => {
    const a = document.createElement('a');
    a.href = canvasRef.current!.toDataURL('image/png');
    a.download = 'meme.png';
    a.click();
  };

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
      <div class="grid gap-6 lg:grid-cols-[1fr_auto]">
        <div class="space-y-3">
          <label class="block">
            <span class="text-sm font-medium text-slate-600">Image</span>
            <input type="file" accept="image/*" onChange={(e) => { const f = (e.target as HTMLInputElement).files?.[0]; if (f) load(f); }} class="mt-1 block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-700 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-brand-800" />
          </label>
          <label class="block"><span class="text-sm font-medium text-slate-600">Top text</span>
            <input type="text" value={top} onInput={(e) => setTop((e.target as HTMLInputElement).value)} class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-400" />
          </label>
          <label class="block"><span class="text-sm font-medium text-slate-600">Bottom text</span>
            <input type="text" value={bottom} onInput={(e) => setBottom((e.target as HTMLInputElement).value)} class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-400" />
          </label>
          <label class="block"><span class="flex justify-between text-sm font-medium text-slate-600"><span>Font size</span><span class="font-mono">{fontSize}px</span></span>
            <input type="range" min="20" max="80" value={fontSize} class="mt-1 w-full accent-brand-600" onInput={(e) => setFontSize(parseInt((e.target as HTMLInputElement).value))} />
          </label>
          <button type="button" onClick={download} disabled={!hasImg} class="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:opacity-40">⬇ Download meme</button>
        </div>
        <div class="flex items-start justify-center">
          <canvas ref={canvasRef} width={480} height={360} class="max-w-full rounded-lg border border-slate-200 bg-white" />
        </div>
      </div>
      <p class="mt-3 text-xs text-slate-500">🔒 Your image is processed in your browser and never uploaded.</p>
    </div>
  );
}
