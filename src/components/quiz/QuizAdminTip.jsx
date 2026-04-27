// ════════════════════════════════════════
// 📄 src/components/quiz/QuizAdminTip.jsx
// ════════════════════════════════════════
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Lightbulb, ArrowRight } from 'lucide-react';

export default function QuizAdminTip() {
  return (
    <motion.div
      className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 }}
    >
      {/* ── Admin Tip card (2/3) ── */}
      <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 to-[#1e293b] rounded-2xl p-8 text-white flex flex-col md:flex-row gap-8 items-center overflow-hidden relative shadow-2xl">
        {/* Background dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, #4ae176 1.5px, transparent 1.5px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* Text content */}
        <div className="relative z-10 space-y-4 flex-1">
          <div className="inline-block px-3 py-1 bg-primary/20 rounded-full border border-primary/30 text-[10px] font-bold tracking-widest uppercase"
            style={{ color: '#4ae176' }}
          >
            Admin Tip
          </div>
          <h3 className="text-2xl font-bold font-headline leading-tight">
            Improving Completion Rates with Adaptive Testing
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Recent data suggests that quizzes with descriptive feedback for incorrect answers increase student retention by 34%. Consider enabling the &apos;Adaptive Learning&apos; mode on your upcoming assessments.
          </p>
          <button className="bg-white text-slate-900 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-emerald-50 transition-all active:scale-95">
            Read Guidelines
          </button>
        </div>

        {/* Illustration */}
        <div className="relative w-full md:w-64 h-48 shrink-0 rounded-xl overflow-hidden shadow-2xl">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-LQW4Eh4mkqIfgnHAA-f9VBuELtZ6av47x9qSs5ZVti_nLXVzFroHztjKr59s2RJzZJ7OKKnwb6zQtdsYggUtTa6pVrLMOMC-a5g85ae32Or1L1-RW-2PuvUCKV7BX1dIJVxfTGTJMGFg07ENDw42CElvoWXVuO5Ajlnj3DOUAz03Figw6UmPfdZo8nnujy6wsosHnuJ1SZ02Mtne4tlG0xP63aEya0ZdK_0qSpUBlY4ltkUTL6W1dEauh4JxWa5GmHj7GQ9yNzM"
            alt="Educational Analytics"
            fill
            sizes="256px"
            className="object-cover"
          />
        </div>
      </div>

      {/* ── Quiz Bank card (1/3) ── */}
      <div
        className="bg-secondary-container/10 p-8 rounded-2xl border border-secondary/10 flex flex-col justify-between"
      >
        <div>
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mb-4">
            <Lightbulb size={24} strokeWidth={1.5} className="text-secondary" fill="currentColor" />
          </div>
          <h4 className="text-lg font-bold font-headline text-on-surface">Quiz Bank Integration</h4>
          <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
            You can now pull questions directly from your established Question Bank to save time. Import CSV files or sync with existing courses.
          </p>
        </div>
        <button className="text-secondary font-bold text-sm flex items-center gap-2 mt-6 hover:translate-x-1 transition-transform">
          Access Question Bank <ArrowRight size={14} strokeWidth={2} />
        </button>
      </div>
    </motion.div>
  );
}
