'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MoveLeft, Construction } from 'lucide-react';

export default function AdminNotFound() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6"
    >
      <div className="w-20 h-20 rounded-3xl bg-surface-container flex items-center justify-center">
        <Construction size={36} strokeWidth={1.5} className="text-primary" />
      </div>
      <div>
        <h1 className="text-3xl font-bold font-headline text-on-surface mb-2">
          Page en construction
        </h1>
        <p className="text-slate-500 text-sm max-w-sm">
          Cette section n'est pas encore disponible. Elle sera bientôt implémentée.
        </p>
      </div>
      <Link
        href="/admin"
        className="flex items-center gap-2 px-6 py-3 hero-gradient text-white font-bold rounded-xl hover:-translate-y-0.5 transition-all"
        style={{ boxShadow: '0 8px 24px -6px rgba(0,110,47,0.3)' }}
      >
        <MoveLeft size={16} strokeWidth={2} />
        Retour au Dashboard
      </Link>
    </motion.div>
  );
}
