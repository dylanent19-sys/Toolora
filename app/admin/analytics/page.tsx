import AnalyticsChart from '@/components/AnalyticsChart';
import { createSupabaseServerClient } from '@/lib/supabase-server';

export const dynamic = 'force-dynamic';

export default async function AnalyticsPage() {
  const supabase = createSupabaseServerClient();

  const { data: clicks, error } = await supabase
    .from('affiliate_clicks')
    .select('id, tool_slug, clicked_at, country, referrer')
    .order('clicked_at', { ascending: false });

  if (error) {
    return (
      <main className="min-h-screen bg-slate-950 p-8 text-white">
        <h1 className="text-3xl font-bold">Toolora AI Analytics</h1>
        <p className="mt-4 text-red-400">
          Unable to load analytics: {error.message}
        </p>
      </main>
    );
  }

  const records = clicks || [];
  const now = new Date();
  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);

  const weekStart = new Date(todayStart);
  weekStart.setDate(weekStart.getDate() - 6);

  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const totalClicks = records.length;

  const todayClicks = records.filter(
    (click) => new Date(click.clicked_at) >= todayStart
  ).length;

  const weekClicks = records.filter(
    (click) => new Date(click.clicked_at) >= weekStart
  ).length;

  const monthClicks = records.filter(
    (click) => new Date(click.clicked_at) >= monthStart
  ).length;

  const toolCounts = records.reduce<Record<string, number>>((counts, click) => {
    counts[click.tool_slug] = (counts[click.tool_slug] || 0) + 1;
    return counts;
  }, {});

  const topTools = Object.entries(toolCounts).sort(
    (a, b) => b[1] - a[1]
  );

  const stats = [
    { label: 'Total clicks', value: totalClicks },
    { label: 'Today', value: todayClicks },
    { label: 'Last 7 days', value: weekClicks },
    { label: 'This month', value: monthClicks },
  ];

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-10">
      <div className="mx-auto max-w-6xl">
        <a href="/admin" className="text-sm text-cyan-400 hover:underline">
          ← Back to Admin
        </a>

        <div className="mb-8 mt-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Performance
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">
            Toolora AI Analytics
          </h1>
          <p className="mt-2 text-slate-400">
            Monitor affiliate clicks and discover your most popular tools.
          </p>
        </div>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
            >
              <p className="text-sm text-slate-400">{stat.label}</p>
              <p className="mt-3 text-3xl font-bold">{stat.value}</p>
            </div>
          ))}
        </section>
        <div className="mt-8">
          <AnalyticsChart clicks={records} />
        </div>
        <section className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-xl font-bold">Most-clicked tools</h2>

            {topTools.length === 0 ? (
              <p className="mt-4 text-slate-400">No clicks recorded yet.</p>
            ) : (
              <div className="mt-5 space-y-4">
                {topTools.map(([slug, count]) => (
                  <div key={slug}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium capitalize">{slug}</span>
                      <span className="text-slate-400">{count} clicks</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-cyan-400"
                        style={{
                          width: `${(count / (topTools[0]?.[1] || 1)) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-xl font-bold">Recent affiliate clicks</h2>

            {records.length === 0 ? (
              <p className="mt-4 text-slate-400">No activity yet.</p>
            ) : (
              <div className="mt-5 max-h-96 space-y-4 overflow-y-auto">
                {records.slice(0, 20).map((click) => (
                  <div
                    key={click.id}
                    className="border-b border-slate-800 pb-3"
                  >
                    <div className="flex justify-between gap-3">
                      <span className="font-medium capitalize">
                        {click.tool_slug}
                      </span>
                      <span className="text-xs text-slate-500">
                        {new Date(click.clicked_at).toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      Country: {click.country || 'Unknown'}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <p className="mt-8 text-xs text-slate-500">
          Showing recorded affiliate redirect clicks. General page visits are
          not included in these figures.
        </p>
      </div>
    </main>
  );
}
