import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function GrowthChart({ repos }) {
  const data = repos.reduce((acc, repo) => {
    const year = new Date(repo.created_at).getFullYear();
    const existing = acc.find(d => d.year === year);
    if (existing) {
      existing.count += 1;
    } else {
      acc.push({ year, count: 1 });
    }
    return acc;
  }, []).sort((a, b) => a.year - b.year);

  
  if (data.length > 1) {
    const startYear = data[0].year;
    const endYear = data[data.length - 1].year;
    const completeData = [];
    for (let y = startYear; y <= endYear; y++) {
      const yearData = data.find(d => d.year === y);
      completeData.push({ 
        year: y.toString(), 
        count: yearData ? yearData.count : 0 
      });
    }
    return (
      <div className="p-6 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl h-[300px] flex flex-col shadow-sm min-w-0">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">Project Timeline</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span className="text-[10px] font-bold text-[var(--muted)] uppercase">Repos / Year</span>
          </div>
        </div>
        <div className="flex-1 w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <BarChart data={completeData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <CartesianGrid vertical={false} stroke="var(--card-border)" strokeDasharray="3 3" verticalFill={['var(--bg)', 'var(--card-bg)']} fillOpacity={0.1} />
              <XAxis 
                dataKey="year" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 11, fill: 'var(--muted)', fontWeight: 600 }} 
                dy={15}
                minTickGap={20}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: 'var(--muted)', fontWeight: 500 }}
                allowDecimals={false}
                dx={-10}
              />
              <Tooltip 
                cursor={{ fill: 'var(--accent)', opacity: 0.08, radius: 4 }}
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-3 rounded-xl shadow-xl backdrop-blur-sm">
                        <p className="text-[10px] uppercase font-black tracking-widest text-[var(--accent)] mb-1">{label}</p>
                        <p className="text-sm font-bold text-[var(--fg)]">{payload[0].value} <span className="text-[10px] text-[var(--muted)] font-normal">Repositories</span></p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar 
                dataKey="count" 
                fill="var(--accent)" 
                radius={[4, 4, 0, 0]} 
                barSize={32}
                animationDuration={1500}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  return null;
}
