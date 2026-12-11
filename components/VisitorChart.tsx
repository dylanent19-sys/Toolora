
'use client';

import { useMemo, useState } from 'react';

type Visit = {
  viewed_at: string;
};

export default function VisitorChart({ visits }: { visits: Visit[] }) {
  const [range, setRange] = useState(7);

  const chartData = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return Array.from({ length: range }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (range - 1 - index));

      const count = visits.filter((visit) => {
        const visitDate = new Date(visit.viewed_at);
        return visitDate.toDateString() === date.toDateString();
      }).length;

      return {
        date,
        count,
        label:
          range === 7
            ? date.toLocaleDateString('en', { weekday: 'short' })
            : date.toLocaleDateString('en', {
                day: 'numeric',
                month: 'short',
              }),
      };
    });
  }, [visits, range]);

  const maxViews = Math.max(...chartData.map((day) => day.count), 1);
  const total = chartData.reduce((sum, day) => sum + day.count, 0);

  const width = 700;
  const height = 220;
  const padding = 25;

  const points = chartData.map((day, index) => {
    const x =
      padding +
      (index / Math.max(chartData.length - 1, 1)) *
        (width - padding * 2);

    const y =
      height -
      padding -
      (day.count / maxViews) * (height - padding * 2);

    return { x, y };
  });

  const linePath = points
    .map((point, index) =>
      `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
    )
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${
    height - padding
  } L ${points[0].x} ${height - padding} Z`;

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">
            Visitor traffic
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {total} page views in the selected period
          </p>
        </div>

        <div className="flex gap-2">
          {[7, 30, 90].map((days) => (
            <button
              key={days}
              onClick={() => setRange(days)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                range === days
                  ? 'bg-cyan-400 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {days}D
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full"
          role="img"
          aria-label="Daily visitor traffic line chart"
        >
          {[0, 1, 2, 3].map((line) => {
            const y =
              padding +
              (line / 3) * (height - padding * 2);

            return (
              <line
                key={line}
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="#334155"
                strokeDasharray="4 5"
              />
            );
          })}

          <path
            d={areaPath}
            fill="#22d3ee"
            opacity="0.12"
          />

          <path
            d={linePath}
            fill="none"
            stroke="#22d3ee"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((point, index) => (
            <g key={chartData[index].date.toISOString()}>
              <circle
                cx={point.x}
                cy={point.y}
                r="4"
                fill="#22d3ee"
              />
              <title>
                {chartData[index].label}: {chartData[index].count} views
              </title>
            </g>
          ))}
        </svg>

        <div className="mt-3 flex justify-between gap-1 text-xs text-slate-500">
          <span>{chartData[0]?.label}</span>
          {range !== 7 && (
            <span>{chartData[Math.floor(range / 2)]?.label}</span>
          )}
          <span>{chartData[chartData.length - 1]?.label}</span>
        </div>
      </div>
    </section>
  );
}
