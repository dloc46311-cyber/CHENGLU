import React from 'react';
import { FighterJet } from '../data/fighters';

interface RadarChartProps {
  fighters: FighterJet[];
}

const SERIES_STYLES = [
  { stroke: '#1d4ed8', fill: 'rgba(29, 78, 216, 0.14)', dash: undefined },
  { stroke: '#b45309', fill: 'rgba(180, 83, 9, 0.12)', dash: '5 3' },
  { stroke: '#047857', fill: 'rgba(4, 120, 87, 0.12)', dash: '2 3' },
];

const AXES: Array<{ key: keyof FighterJet['radarScores']; label: string }> = [
  { key: 'speed', label: 'Tốc độ' },
  { key: 'agility', label: 'Cơ động' },
  { key: 'stealth', label: 'Tàng hình' },
  { key: 'avionics', label: 'Điện tử' },
  { key: 'range', label: 'Tầm bay' },
  { key: 'payload', label: 'Tải trọng' },
];

export const RadarChart: React.FC<RadarChartProps> = ({ fighters }) => {
  const size = 320;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 104;
  const levels = [25, 50, 75, 100];

  const getPoint = (axisIndex: number, value: number) => {
    const angle = (Math.PI * 2 * axisIndex) / AXES.length - Math.PI / 2;
    const r = (value / 100) * radius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const getPolygonPoints = (values: number[]) =>
    values
      .map((v, i) => {
        const pt = getPoint(i, v);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[320px] h-auto overflow-visible"
        role="img"
        aria-label="Biểu đồ đa trục so sánh 6 năng lực tác chiến của các máy bay chiến đấu"
      >
        {/* Concentric reference hexagons */}
        {levels.map((level) => {
          const pts = AXES.map((_, idx) => getPoint(idx, level))
            .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
            .join(' ');
          return (
            <polygon
              key={level}
              points={pts}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth={level === 100 ? '1.25' : '0.8'}
              strokeDasharray={level === 100 ? undefined : '2 2'}
            />
          );
        })}

        {/* Radial axis spokes and labels */}
        {AXES.map((axis, idx) => {
          const end = getPoint(idx, 100);
          const labelPt = getPoint(idx, 122);
          return (
            <g key={axis.key}>
              <line x1={cx} y1={cy} x2={end.x} y2={end.y} stroke="#cbd5e1" strokeWidth="0.9" />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-slate-700 text-[11px] font-medium"
              >
                {axis.label}
              </text>
            </g>
          );
        })}

        {/* Scale numbers along vertical axis */}
        {[50, 100].map((val) => {
          const pt = getPoint(0, val);
          return (
            <text
              key={val}
              x={pt.x + 6}
              y={pt.y + 3}
              className="fill-slate-400 text-[9px] font-mono tabular-nums"
            >
              {val}
            </text>
          );
        })}

        {/* Data polygons */}
        {fighters.map((jet, idx) => {
          const style = SERIES_STYLES[idx % SERIES_STYLES.length];
          const values = AXES.map((axis) => jet.radarScores[axis.key]);
          const points = getPolygonPoints(values);
          return (
            <g key={jet.id}>
              <polygon
                points={points}
                fill={style.fill}
                stroke={style.stroke}
                strokeWidth="2"
                strokeDasharray={style.dash}
                strokeLinejoin="round"
              />
              {values.map((val, axisIdx) => {
                const pt = getPoint(axisIdx, val);
                return (
                  <circle
                    key={`${jet.id}-${axisIdx}`}
                    cx={pt.x}
                    cy={pt.y}
                    r="3"
                    fill="#ffffff"
                    stroke={style.stroke}
                    strokeWidth="2"
                  />
                );
              })}
            </g>
          );
        })}
      </svg>

      {/* Non-hue-only Legend using explicit line styles + names */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-slate-200 pt-4 w-full">
        {fighters.map((jet, idx) => {
          const style = SERIES_STYLES[idx % SERIES_STYLES.length];
          return (
            <div key={jet.id} className="flex items-center gap-2 text-xs text-slate-700">
              <svg width="22" height="10" aria-hidden="true">
                <line
                  x1="1"
                  y1="5"
                  x2="21"
                  y2="5"
                  stroke={style.stroke}
                  strokeWidth="2.5"
                  strokeDasharray={style.dash}
                />
              </svg>
              <span className="font-semibold text-slate-900">{jet.name}</span>
              <span className="text-slate-500">({jet.country})</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
