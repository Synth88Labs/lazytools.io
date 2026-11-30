import { useEffect, useRef, useState } from 'preact/hooks';

export default function SignatureTool() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [color, setColor] = useState('#0f172a');
  const [width, setWidth] = useState(3);
  const [empty, setEmpty] = useState(true);

  useEffect(() => {
    const c = canvasRef.current!;
    const ratio = window.devicePixelRatio || 1;
    const rect = c.getBoundingClientRect();
    c.width = rect.width * ratio;
    c.height = rect.height * ratio;
    const ctx = c.getContext('2d')!;
    ctx.scale(ratio, ratio);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const pos = (e: PointerEvent) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };
  const down = (e: PointerEvent) => { drawing.current = true; last.current = pos(e); (e.target as HTMLElement).setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => {
    if (!drawing.current) return;
    const ctx = canvasRef.current!.getContext('2d')!;
    const p = pos(e);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(last.current!.x, last.current!.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
    if (empty) setEmpty(false);
  };
  const up = () => { drawing.current = false; last.current = null; };

  const clear = () => {
    const c = canvasRef.current!;
    c.getContext('2d')!.clearRect(0, 0, c.width, c.height);
    setEmpty(true);
  };
  const download = () => {
    const url = canvasRef.current!.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url; a.download = 'signature.png'; a.click();
  };

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
      <div class="mb-3 flex flex-wrap items-center gap-4">
        <label class="flex items-center gap-2 text-sm font-medium text-slate-600">Pen <input type="color" value={color} class="h-8 w-12 cursor-pointer rounded border border-slate-300" onInput={(e) => setColor((e.target as HTMLInputElement).value)} /></label>
        <label class="flex items-center gap-2 text-sm font-medium text-slate-600">Thickness <input type="range" min="1" max="10" value={width} class="accent-brand-600" onInput={(e) => setWidth(parseInt((e.target as HTMLInputElement).value))} /></label>
      </div>
      <canvas
        ref={canvasRef}
        class="h-56 w-full touch-none rounded-xl border-2 border-dashed border-slate-300 bg-white"
        style="cursor:crosshair"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      />
      <div class="mt-3 flex items-center justify-between">
        <p class="text-xs text-slate-500">{empty ? 'Draw your signature above with a mouse, trackpad or finger.' : 'Nice. Download it as a transparent PNG.'}</p>
        <div class="flex gap-2">
          <button type="button" onClick={clear} class="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-red-400 hover:text-red-600">Clear</button>
          <button type="button" onClick={download} disabled={empty} class="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:opacity-40">⬇ Download PNG</button>
        </div>
      </div>
    </div>
  );
}
