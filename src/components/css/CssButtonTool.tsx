import { useState } from 'preact/hooks';
import { Range, ColorField, Output } from './shared';

export default function CssButtonTool() {
  const [label, setLabel] = useState('Click me');
  const [bg, setBg] = useState('#1d87f1');
  const [fg, setFg] = useState('#ffffff');
  const [padX, setPadX] = useState(24);
  const [padY, setPadY] = useState(12);
  const [radius, setRadius] = useState(10);
  const [size, setSize] = useState(16);
  const [shadow, setShadow] = useState(true);

  const sh = shadow ? '\n  box-shadow: 0 4px 14px rgba(0,0,0,0.15);' : '';
  const css = `.button {\n  background: ${bg};\n  color: ${fg};\n  padding: ${padY}px ${padX}px;\n  border: none;\n  border-radius: ${radius}px;\n  font-size: ${size}px;\n  font-weight: 600;\n  cursor: pointer;${sh}\n  transition: filter 0.15s ease, transform 0.05s ease;\n}\n.button:hover { filter: brightness(1.08); }\n.button:active { transform: translateY(1px); }`;
  const style = `background:${bg};color:${fg};padding:${padY}px ${padX}px;border:none;border-radius:${radius}px;font-size:${size}px;font-weight:600;cursor:pointer;${shadow ? 'box-shadow:0 4px 14px rgba(0,0,0,0.15);' : ''}`;

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
      <div class="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div class="space-y-4">
          <label class="block"><span class="text-sm font-medium text-slate-600">Label</span>
            <input type="text" value={label} onInput={(e) => setLabel((e.target as HTMLInputElement).value)} class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-400" />
          </label>
          <ColorField label="Background" value={bg} onInput={setBg} />
          <ColorField label="Text colour" value={fg} onInput={setFg} />
          <Range label="Padding X" value={padX} min={4} max={60} unit="px" onInput={setPadX} />
          <Range label="Padding Y" value={padY} min={2} max={40} unit="px" onInput={setPadY} />
          <Range label="Radius" value={radius} min={0} max={40} unit="px" onInput={setRadius} />
          <Range label="Font size" value={size} min={10} max={28} unit="px" onInput={setSize} />
          <label class="flex items-center gap-2 text-sm font-medium text-slate-600"><input type="checkbox" checked={shadow} class="accent-brand-600" onChange={(e) => setShadow((e.target as HTMLInputElement).checked)} /> Shadow</label>
        </div>
        <div class="flex min-h-[200px] items-center justify-center rounded-xl border border-slate-200 bg-white p-6">
          <button type="button" style={style}>{label || 'Button'}</button>
        </div>
      </div>
      <Output css={css} />
    </div>
  );
}
