
'use client';

import { useMemo, useState } from 'react';

type Click = {
  clicked_at: string;
};

export default function AnalyticsChart({ clicks }: { clicks: Click[] }) {
  const [range, setRange] = useState(7);

  const chartData = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const days = Array.from({ length: range }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (range - 1 - index));

      const count = clicks.filter((click) => {
        const clickDate = new Date(click.clicked_at);
        return clickDate.toDateString() === date.toDateString();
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

    return days;
  }, [clicks, range]);

  const maxClicks = Math.max(...chartData.map((day) => day.count), 1);

  const total = chartData.reduce((sum, day) => sum + day.count, 0);

  const filters = [7, 30, 90];

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">
            Daily affiliate clicks
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {total} clicks in the selected period
          </p>
        </div>

        <div className="flex gap-2">
          {filters.map((days) => (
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

      <div className="mt-8 flex h-56 items-end gap-1 sm:gap-2">
        {chartData.map((day) => (
          <div
            key={day.date.toISOString()}
            className="flex h-full min-w-0 flex-1 flex-col items-center justify-end"
          >
            <span className="mb-2 text-xs text-slate-400">
              {day.count > 0 ? day.count : ''}
            </span>

            <div className="flex h-full w-full items-end">
              <div
                title={`${day.label}: ${day.count} clicks`}
                className="w-full rounded-t-md bg-cyan-400 transition-all duration-300 hover:bg-cyan-300"
                style={{
                  height: `${day.count === 0 ? 2 : (day.count / maxClicks) * 100}%`,
                  minHeight: '3px',
                }}
              />
            </div>

            <span className="mt-3 text-[10px] text-slate-500 sm:text-xs">
              {day.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
