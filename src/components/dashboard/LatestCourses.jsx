// ════════════════════════════════════════
// 📄 src/components/dashboard/LatestCourses.jsx
// ════════════════════════════════════════
import Image from 'next/image';
import Link  from 'next/link';
import { motion } from 'framer-motion';
import { latestCourses } from '@/lib/mockData';

// ── Status badge ─────────────────────────
function StatusBadge({ status }) {
  const isLive = status === 'LIVE';
  return (
    <span
      className={`px-2 py-1 text-[10px] font-bold rounded-md shrink-0 ${
        isLive
          ? 'bg-emerald-100 text-emerald-700'
          : 'bg-amber-100 text-amber-700'
      }`}
    >
      {status}
    </span>
  );
}

// ── LatestCourses ────────────────────────
export default function LatestCourses() {
  return (
    <motion.div
      className="bg-surface-container-lowest p-8 rounded-3xl"
      style={{ boxShadow: '32px 0 64px -20px rgba(18,28,42,0.06)' }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
    >
      {/* ── Header ── */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold font-headline text-on-surface">
          Latest Courses
        </h3>
        <Link
          href="/admin/formations"
          className="text-xs font-bold text-primary hover:underline"
        >
          View All
        </Link>
      </div>

      {/* ── Course list ── */}
      <ul className="space-y-5">
        {latestCourses.map((course) => (
          <li key={course.id} className="flex items-center gap-4">
            <Image
              src={course.image}
              alt={course.title}
              width={48}
              height={48}
              className="rounded-xl object-cover w-12 h-12 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-on-surface truncate">{course.title}</p>
              <p className="text-[10px] font-medium text-slate-500">
                {course.students.toLocaleString()} Students registered
              </p>
            </div>
            <StatusBadge status={course.status} />
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
