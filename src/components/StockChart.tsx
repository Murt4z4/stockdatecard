import React, { useCallback, useEffect, useMemo, useState, useRef } from 'react';
import type { PricePoint } from '../lib/mockData';
export interface DateRange {
  startIndex: number;
  endIndex: number;
  startDate: string;
  endDate: string;
  startPrice: number;
  endPrice: number;
}
interface Props {
  data: PricePoint[];
  color?: string;
  selection: DateRange | null;
  onSelectionChange: (range: DateRange | null) => void;
}
const PADDING = {
  top: 24,
  right: 16,
  bottom: 32,
  left: 56
};
export function StockChart({
  data,
  color = 'var(--chart-1)',
  selection,
  onSelectionChange
}: Props) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [size, setSize] = useState({
    w: 800,
    h: 360
  });
  const [drag, setDrag] = useState<{
    start: number;
    current: number;
  } | null>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  // Responsive sizing
  useEffect(() => {
    const el = svgRef.current?.parentElement;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setSize({
        w: Math.max(320, rect.width),
        h: Math.max(280, Math.min(440, rect.width * 0.45))
      });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const { w, h } = size;
  const innerW = w - PADDING.left - PADDING.right;
  const innerH = h - PADDING.top - PADDING.bottom;
  const { minP, maxP } = useMemo(() => {
    if (!data.length)
    return {
      minP: 0,
      maxP: 1
    };
    let mn = Infinity;
    let mx = -Infinity;
    for (const p of data) {
      if (p.price < mn) mn = p.price;
      if (p.price > mx) mx = p.price;
    }
    const pad = (mx - mn) * 0.08 || 1;
    return {
      minP: mn - pad,
      maxP: mx + pad
    };
  }, [data]);
  const xFor = useCallback(
    (i: number) => PADDING.left + i / Math.max(1, data.length - 1) * innerW,
    [data.length, innerW]
  );
  const yFor = useCallback(
    (price: number) =>
    PADDING.top + innerH - (price - minP) / (maxP - minP) * innerH,
    [innerH, minP, maxP]
  );
  const linePath = useMemo(() => {
    if (!data.length) return '';
    return data.
    map(
      (p, i) =>
      `${i === 0 ? 'M' : 'L'}${xFor(i).toFixed(2)},${yFor(p.price).toFixed(2)}`
    ).
    join(' ');
  }, [data, xFor, yFor]);
  const areaPath = useMemo(() => {
    if (!data.length) return '';
    const top = data.
    map(
      (p, i) =>
      `${i === 0 ? 'M' : 'L'}${xFor(i).toFixed(2)},${yFor(p.price).toFixed(2)}`
    ).
    join(' ');
    return `${top} L${xFor(data.length - 1).toFixed(2)},${(PADDING.top + innerH).toFixed(2)} L${xFor(0).toFixed(2)},${(PADDING.top + innerH).toFixed(2)} Z`;
  }, [data, xFor, yFor, innerH]);
  const indexFromX = useCallback(
    (clientX: number) => {
      const rect = svgRef.current?.getBoundingClientRect();
      if (!rect) return 0;
      const localX = clientX - rect.left - PADDING.left;
      const ratio = Math.max(0, Math.min(1, localX / innerW));
      return Math.round(ratio * (data.length - 1));
    },
    [data.length, innerW]
  );
  const commitSelection = (a: number, b: number) => {
    const startIndex = Math.min(a, b);
    const endIndex = Math.max(a, b);
    if (endIndex - startIndex < 2) {
      onSelectionChange(null);
      return;
    }
    const s = data[startIndex];
    const e = data[endIndex];
    onSelectionChange({
      startIndex,
      endIndex,
      startDate: s.date,
      endDate: e.date,
      startPrice: s.price,
      endPrice: e.price
    });
  };
  const onPointerDown = (e: React.PointerEvent) => {
    ;(e.target as Element).setPointerCapture?.(e.pointerId);
    const i = indexFromX(e.clientX);
    setDrag({
      start: i,
      current: i
    });
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const i = indexFromX(e.clientX);
    setHoverIdx(i);
    if (drag)
    setDrag({
      ...drag,
      current: i
    });
  };
  const onPointerUp = () => {
    if (drag) {
      commitSelection(drag.start, drag.current);
      setDrag(null);
    }
  };
  const onPointerLeave = () => {
    setHoverIdx(null);
    if (drag) {
      commitSelection(drag.start, drag.current);
      setDrag(null);
    }
  };
  const liveSel = drag ?
  {
    a: Math.min(drag.start, drag.current),
    b: Math.max(drag.start, drag.current)
  } :
  selection ?
  {
    a: selection.startIndex,
    b: selection.endIndex
  } :
  null;
  // Y-axis ticks
  const yTicks = useMemo(() => {
    const n = 5;
    return Array.from(
      {
        length: n
      },
      (_, i) => minP + (maxP - minP) * i / (n - 1)
    );
  }, [minP, maxP]);
  // X-axis ticks (~6 evenly spaced)
  const xTicks = useMemo(() => {
    if (!data.length) return [];
    const n = 6;
    return Array.from(
      {
        length: n
      },
      (_, i) => Math.round(i / (n - 1) * (data.length - 1))
    );
  }, [data]);
  const hoverPoint = hoverIdx != null && data[hoverIdx] ? data[hoverIdx] : null;
  return (
    <div className="relative w-full select-none">
      <svg
        ref={svgRef}
        width={w}
        height={h}
        role="img"
        aria-label="Interactive price chart. Click and drag to select a date range."
        className="block touch-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerLeave}
        style={{
          cursor: drag ? 'crosshair' : 'crosshair'
        }}>
        
        <defs>
          <linearGradient id="area-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.18" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid + Y-axis labels */}
        {yTicks.map((tick, i) =>
        <g key={i}>
            <line
            x1={PADDING.left}
            x2={PADDING.left + innerW}
            y1={yFor(tick)}
            y2={yFor(tick)}
            stroke="var(--border)"
            strokeDasharray="3 3"
            strokeWidth={1} />
          
            <text
            x={PADDING.left - 8}
            y={yFor(tick)}
            textAnchor="end"
            dominantBaseline="middle"
            className="fill-muted-foreground"
            style={{
              fontSize: 11,
              fontFamily: 'Geist Mono, monospace'
            }}>
            
              ${tick.toFixed(0)}
            </text>
          </g>
        )}

        {/* X-axis labels */}
        {xTicks.map((idx, i) => {
          const p = data[idx];
          if (!p) return null;
          const d = new Date(p.timestamp);
          const label = d.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
          });
          return (
            <text
              key={i}
              x={xFor(idx)}
              y={h - 10}
              textAnchor="middle"
              className="fill-muted-foreground"
              style={{
                fontSize: 11,
                fontFamily: 'Geist Mono, monospace'
              }}>
              
              {label}
            </text>);

        })}

        {/* Selection highlight */}
        {liveSel && liveSel.b - liveSel.a >= 1 &&
        <rect
          x={xFor(liveSel.a)}
          y={PADDING.top}
          width={Math.max(1, xFor(liveSel.b) - xFor(liveSel.a))}
          height={innerH}
          fill="var(--foreground)"
          fillOpacity={0.08}
          stroke="var(--foreground)"
          strokeOpacity={0.25}
          strokeDasharray="4 3" />

        }

        {/* Area + line */}
        <path d={areaPath} fill="url(#area-grad)" />
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round" />
        

        {/* Hover marker */}
        {hoverPoint && hoverIdx != null &&
        <g>
            <line
            x1={xFor(hoverIdx)}
            x2={xFor(hoverIdx)}
            y1={PADDING.top}
            y2={PADDING.top + innerH}
            stroke="var(--foreground)"
            strokeOpacity={0.3}
            strokeWidth={1} />
          
            <circle
            cx={xFor(hoverIdx)}
            cy={yFor(hoverPoint.price)}
            r={4}
            fill={color}
            stroke="var(--background)"
            strokeWidth={2} />
          
          </g>
        }
      </svg>

      {/* Hover tooltip */}
      {hoverPoint && hoverIdx != null && !drag &&
      <div
        className="pointer-events-none absolute rounded-md border border-border bg-popover px-2.5 py-1.5 text-xs shadow-sm"
        style={{
          left: Math.min(w - 140, Math.max(8, xFor(hoverIdx) + 12)),
          top: 8,
          fontFamily: 'Geist Mono, monospace'
        }}>
        
          <div className="text-muted-foreground">
            {new Date(hoverPoint.timestamp).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          })}
          </div>
          <div className="font-semibold text-foreground">
            ${hoverPoint.price.toFixed(2)}
          </div>
        </div>
      }
    </div>);

}