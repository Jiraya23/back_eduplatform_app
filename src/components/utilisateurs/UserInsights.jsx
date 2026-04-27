// ════════════════════════════════════════
// 📄 src/components/utilisateurs/UserInsights.jsx
// ════════════════════════════════════════
'use client';

import { motion } from 'framer-motion';

// ── Mock bar heights ──────────────────────
const BAR_HEIGHTS = [40, 60, 45, 80, 55, 30, 90, 40, 75, 20, 65, 85, 50, 95];

// ── DonutChart ────────────────────────────
function DonutChart() {
  const r = 80;
  const circ = 2 * Math.PI * r;
  const segments = [
    { pct: 0.70, color: 'text-primary',           label: 'Learners',    legend: 'bg-primary' },
    { pct: 0.20, color: 'text-secondary-container', label: 'Instructors', legend: 'bg-secondary-container' },
    { pct: 0.10, color: 'text-tertiary',            label: 'Admins',     legend: 'bg-tertiary' },
  ];

  let cumulativePct = 0;

  return (
    <div className="lg:col-span-1 p-8 bg-surface-container-lowest rounded-3xl shadow-sm relative overflow-hidden">
      {/* Dot texture */}
      <div
        className="absolute top-0 right-0 w-32 h-32 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#006e2f 2px, transparent 2px)', backgroundSize: '16px 16px' }}
        aria-hidden="true"
      />
      <h4 className="text-lg font-bold text-slate-900 mb-6">Role Distribution</h4>

      <div className="flex items-center justify-center py-4 relative">
        <svg width="192" height="192" viewBox="0 0 192 192" className="-rotate-90" aria-label="Donut chart role distribution">
          {/* Background ring */}
          <circle cx="96" cy="96" r={r} fill="transparent" className="text-surface-container-low" stroke="currentColor" strokeWidth="16" />
          {/* Segments */}
          {segments.map(({ pct, color }) => {
            const dashArray = circ;
            const dashOffset = circ * (1 - pct) - circ * cumulativePct;
            const el = (
              <circle
                key={color}
                cx="96" cy="96" r={r}
                fill="transparent"
                className={color}
                stroke="currentColor"
                strokeWidth="16"
                strokeDasharray={`${circ * pct} ${circ * (1 - pct)}`}
                strokeDashoffset={circ * cumulativePct}
              />
            );
            cumulativePct += pct;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-extrabold text-slate-900">1.2k</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase">Total Users</span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4">
        {segments.map(({ legend, label, pct }) => (
          <div key={label} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${legend}`} />
            <span className="text-xs font-semibold text-slate-600">
              {label} ({Math.round(pct * 100)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── ActivityChart ─────────────────────────
function ActivityChart() {
  return (
    <div className="lg:col-span-2 p-8 bg-surface-container-lowest rounded-3xl shadow-sm relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h4 className="text-lg font-bold text-slate-900">30-Day Activity</h4>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Engagement over time</p>
        </div>
        <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-lg">
          <button className="px-3 py-1 bg-white text-[10px] font-bold rounded-md shadow-sm">Daily</button>
          <button className="px-3 py-1 text-[10px] font-bold text-slate-500 hover:text-primary transition-colors">Weekly</button>
        </div>
      </div>

      {/* Bars */}
      <div className="h-48 flex items-end justify-between gap-1" aria-label="Activité 30 jours">
        {BAR_HEIGHTS.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${h}%` }}
            transition={{ duration: 0.5, delay: i * 0.03, ease: 'easeOut' }}
            className="flex-1 bg-primary/10 hover:bg-primary rounded-t-lg transition-colors duration-300 cursor-pointer"
            style={{ minWidth: 0 }}
            title={`Day ${i + 1}`}
          />
        ))}
      </div>
      <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-400 uppercase">
        <span>30 Days ago</span>
        <span>Today</span>
      </div>

      {/* KPIs */}
      <div className="mt-8 flex gap-8">
        <div>
          <p className="text-2xl font-extrabold text-slate-900">+24.5%</p>
          <p className="text-[10px] font-bold text-primary uppercase">Active Users Increase</p>
        </div>
        <div>
          <p className="text-2xl font-extrabold text-slate-900">4.2m</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase">Lessons Completed</p>
        </div>
      </div>
    </div>
  );
}

// ── UserInsights ──────────────────────────
export default function UserInsights() {
  return (
    <section>
      <h3 className="text-xl font-bold text-slate-900 mb-6">System Insights</h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <DonutChart />
        <ActivityChart />
      </div>
    </section>
  );
}
