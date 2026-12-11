
'use client';

import { useMemo, useState } from 'react';

type Visit = {
  viewed_at: string;
  country: string | null;
  page_path: string;
};

type Click = {
  clicked_at: string;
  country: string | null;
  tool_slug: string;
};

type DailyRow = {
  date: string;
  label: string;
  total: number;
  leader: string;
};

function downloadCSV(
  filename: string,
  headers: string[],
  rows: (string | number)[][]
) {
  const escapeCSV = (value: string | number) =>
    `"${String(value).replace(/"/g, '""')}"`;

  const csv = [
    headers.map(escapeCSV).join(','),
    ...rows.map((row) => row.map(escapeCSV).join(',')),
  ].join('\n');

  const blob = new Blob(['\uFEFF' + csv], {
    type: 'text/csv;charset=utf-8;',
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}


export default function AnalyticsTables({
  visits,
  clicks,
}: {
  visits: Visit[];
  clicks: Click[];
}) {
  const [range, setRange] = useState(7);

  const visitorRows = useMemo(() => {
    const days: DailyRow[] = [];

    for (let i = range - 1; i >= 0; i--) {
      const date = new Date();
      date.setHours(0, 0, 0, 0);
      date.setDate(date.getDate() - i);

      const dayVisits = visits.filter((visit) => {
        const visitDate = new Date(visit.viewed_at);
        return visitDate.toDateString() === date.toDateString();
      });

      const countries = dayVisits.reduce<Record<string, number>>(
        (counts, visit) => {
          const country = visit.country || 'Unknown';
          counts[country] = (counts[country] || 0) + 1;
          return counts;
        },
        {}
      );

      const topCountry = Object.entries(countries).sort(
        (a, b) => b[1] - a[1]
      )[0];

      days.push({
        date: date.toISOString(),
        label: date.toLocaleDateString('en', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        total: dayVisits.length,
        leader: topCountry
          ? `${topCountry[0]} (${topCountry[1]})`
          : '—',
      });
    }

    return days;
  }, [visits, range]);

  const affiliateRows = useMemo(() => {
    const days: DailyRow[] = [];

    for (let i = range - 1; i >= 0; i--) {
      const date = new Date();
      date.setHours(0, 0, 0, 0);
      date.setDate(date.getDate() - i);

      const dayClicks = clicks.filter((click) => {
        const clickDate = new Date(click.clicked_at);
        return clickDate.toDateString() === date.toDateString();
      });

      const tools = dayClicks.reduce<Record<string, number>>(
        (counts, click) => {
          counts[click.tool_slug] = (counts[click.tool_slug] || 0) + 1;
          return counts;
        },
        {}
      );

      const topTool = Object.entries(tools).sort(
        (a, b) => b[1] - a[1]
      )[0];

      days.push({
        date: date.toISOString(),
        label: date.toLocaleDateString('en', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        total: dayClicks.length,
        leader: topTool
          ? `${topTool[0]} (${topTool[1]})`
          : '—',
      });
    }

    return days;
  }, [clicks, range]);

  const visitorTotal = visitorRows.reduce(
    (sum, row) => sum + row.total,
    0
  );

  const affiliateTotal = affiliateRows.reduce(
    (sum, row) => sum + row.total,
    0
  );

  const filters = [7, 30, 90];

  return (
    <section className="mt-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Detailed reports
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white">
            Performance breakdown
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Daily traffic and affiliate activity at a glance.
          </p>
        </div>

        <div className="flex gap-2 rounded-xl border border-slate-800 bg-slate-900 p-1">
          {filters.map((days) => (
            <button
              key={days}
              onClick={() => setRange(days)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                range === days
                  ? 'bg-cyan-400 text-slate-950'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {days}D
            </button>
          ))}
        </div>
      </div>

      {/* Daily visitor report */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 p-6">
          <div>
            <h3 className="text-lg font-bold text-white">
              Daily visitor report
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Website traffic by day and leading country.
            </p>
          </div>

         
<div className="flex flex-wrap items-center gap-3">
  <div className="rounded-xl bg-slate-800 px-4 py-2">
    <p className="text-xs text-slate-400">Total page views</p>
    <p className="text-xl font-bold text-cyan-400">
      {visitorTotal.toLocaleString()}
    </p>
  </div>

  <button
    onClick={() =>
      downloadCSV(
        `toolora-visitor-report-${range}days.csv`,
        ['Date', 'Page Views', 'Leading Country'],
        visitorRows.map((row) => [
          row.label,
          row.total,
          row.leader,
        ])
      )
    }
    className="rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
  >
    ↓ Export CSV
  </button>
</div>

        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-slate-950/60 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Page views</th>
                <th className="px-6 py-4 font-semibold">Leading country</th>
                <th className="px-6 py-4 font-semibold">Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {visitorRows.map((row) => (
                <tr
                  key={row.date}
                  className="transition hover:bg-slate-800/50"
                >
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-white">
                    {row.label}
                  </td>
                  <td className="px-6 py-4 font-semibold text-cyan-400">
                    {row.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-slate-300">
                    {row.leader}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        row.total > 0
                          ? 'bg-emerald-400/10 text-emerald-400'
                          : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {row.total > 0 ? 'Recorded' : 'No activity'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Daily affiliate report */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 p-6">
          <div>
            <h3 className="text-lg font-bold text-white">
              Daily affiliate performance
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Click activity and the most popular tool each day.
            </p>
          </div>

         
<div className="flex flex-wrap items-center gap-3">
  <div className="rounded-xl bg-slate-800 px-4 py-2">
    <p className="text-xs text-slate-400">Total affiliate clicks</p>
    <p className="text-xl font-bold text-cyan-400">
      {affiliateTotal.toLocaleString()}
    </p>
  </div>

  <button
    onClick={() =>
      downloadCSV(
        `toolora-affiliate-report-${range}days.csv`,
        ['Date', 'Total Clicks', 'Most Clicked Tool'],
        affiliateRows.map((row) => [
          row.label,
          row.total,
          row.leader,
        ])
      )
    }
    className="rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
  >
    ↓ Export CSV
  </button>
</div>

        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-slate-950/60 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Total clicks</th>
                <th className="px-6 py-4 font-semibold">Top tool</th>
                <th className="px-6 py-4 font-semibold">Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {affiliateRows.map((row) => (
                <tr
                  key={row.date}
                  className="transition hover:bg-slate-800/50"
                >
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-white">
                    {row.label}
                  </td>
                  <td className="px-6 py-4 font-semibold text-cyan-400">
                    {row.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 capitalize text-slate-300">
                    {row.leader}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        row.total > 0
                          ? 'bg-emerald-400/10 text-emerald-400'
                          : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {row.total > 0 ? 'Recorded' : 'No activity'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
