import { useState } from 'preact/hooks';
import { Range, ColorField, Output } from './shared';

export default function CssScrollbarTool() {
  const [width, setWidth] = useState(12);
  const [track, setTrack] = useState('#f1f5f9');
  const [thumb, setThumb] = useState('#94a3b8');
  const [radius, setRadius] = useState(8);

  const css = `/* Chrome, Edge, Safari */\n.scroll-area::-webkit-scrollbar { width: ${width}px; height: ${width}px; }\n.scroll-area::-webkit-scrollbar-track { background: ${track}; border-radius: ${radius}px; }\n.scroll-area::-webkit-scrollbar-thumb { background: ${thumb}; border-radius: ${radius}px; }\n.scroll-area::-webkit-scrollbar-thumb:hover { filter: brightness(0.9); }\n\n/* Firefox */\n.scroll-area { scrollbar-width: thin; scrollbar-color: ${thumb} ${track}; }`;

  const id = 'ltscroll';
  const preview = `#${id}::-webkit-scrollbar{width:${width}px}#${id}::-webkit-scrollbar-track{background:${track};border-radius:${radius}px}#${id}::-webkit-scrollbar-thumb{background:${thumb};border-radius:${radius}px}#${id}{scrollbar-width:thin;scrollbar-color:${thumb} ${track}}`;

  return (
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
      <div class="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div class="space-y-4">
          <Range label="Width" value={width} min={4} max={24} unit="px" onInput={setWidth} />
          <Range label="Radius" value={radius} min={0} max={12} unit="px" onInput={setRadius} />
          <ColorField label="Track colour" value={track} onInput={setTrack} />
          <ColorField label="Thumb colour" value={thumb} onInput={setThumb} />
        </div>
        <div class="rounded-xl border border-slate-200 bg-white p-4">
          <p class="mb-2 text-xs text-slate-400">Scroll the box ↓</p>
          <div id={id} class="h-44 overflow-auto rounded-lg border border-slate-200 p-3 text-sm text-slate-600">
            {Array.from({ length: 30 }).map((_, i) => <p class="py-1">Scrollable line {i + 1}</p>)}
          </div>
        </div>
      </div>
      <Output css={css} />
      <style dangerouslySetInnerHTML={{ __html: preview }} />
    </div>
  );
}
