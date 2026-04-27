// ════════════════════════════════════════
// 📄 src/components/utilisateurs/UserTable.jsx
// ════════════════════════════════════════
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Pencil, Ban, CheckCircle2 } from 'lucide-react';

// ── Role badge ────────────────────────────
function RoleBadge({ role }) {
  const styles = {
    Admin:      'bg-tertiary-container text-on-tertiary-container',
    Instructor: 'bg-primary-container text-on-primary-container',
    Learner:    'bg-surface-container-high text-on-surface-variant',
  };
  return (
    <span className={`px-3 py-1 text-[11px] font-bold rounded-full uppercase tracking-tighter ${styles[role] ?? styles.Learner}`}>
      {role}
    </span>
  );
}

// ── Status dot ────────────────────────────
function StatusDot({ status }) {
  const active = status === 'Active';
  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${active ? 'bg-primary-container' : 'bg-slate-300'}`} />
      <span className={`text-sm font-semibold ${active ? 'text-slate-700' : 'text-slate-400'}`}>
        {status}
      </span>
    </div>
  );
}

// ── UserRow ───────────────────────────────
function UserRow({ user, index, onEdit, onToggle }) {
  const isActive = user.status === 'Active';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
      className="grid grid-cols-12 items-center px-6 py-5 bg-surface-container-lowest rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group"
    >
      {/* User details */}
      <div className="col-span-4 flex items-center gap-4">
        <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-surface-container-low">
          {user.avatar ? (
            <Image src={user.avatar} alt={user.name} fill className="object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-lg font-bold text-primary bg-primary-container/30">
              {user.name.charAt(0)}
            </div>
          )}
        </div>
        <div>
          <h4 className="font-bold text-slate-900 group-hover:text-primary transition-colors">
            {user.name}
          </h4>
          <p className="text-sm text-slate-500 font-medium">{user.email}</p>
        </div>
      </div>

      {/* Role */}
      <div className="col-span-2">
        <RoleBadge role={user.role} />
      </div>

      {/* Courses */}
      <div className="col-span-1 text-center">
        <span className="font-bold text-slate-700">{user.courses}</span>
      </div>

      {/* Status */}
      <div className="col-span-2">
        <StatusDot status={user.status} />
      </div>

      {/* Joined */}
      <div className="col-span-2 text-sm font-medium text-slate-500">{user.joinedAt}</div>

      {/* Actions */}
      <div className="col-span-1 flex justify-end gap-1">
        <button
          onClick={() => onEdit?.(user)}
          className="p-2 text-slate-400 hover:text-primary hover:bg-emerald-50 rounded-lg transition-all"
          aria-label={`Modifier ${user.name}`}
        >
          <Pencil size={18} strokeWidth={1.5} />
        </button>
        {isActive ? (
          <button
            onClick={() => onToggle?.(user.id)}
            className="p-2 text-slate-400 hover:text-tertiary hover:bg-error-container/30 rounded-lg transition-all"
            aria-label={`Bloquer ${user.name}`}
          >
            <Ban size={18} strokeWidth={1.5} />
          </button>
        ) : (
          <button
            onClick={() => onToggle?.(user.id)}
            className="p-2 text-primary-container hover:bg-emerald-50 rounded-lg transition-all"
            aria-label={`Réactiver ${user.name}`}
          >
            <CheckCircle2 size={18} strokeWidth={1.5} />
          </button>
        )}
      </div>
    </motion.div>
  );
}

// ── UserTable ─────────────────────────────
export default function UserTable({ users, onEdit, onToggle }) {
  return (
    <div className="space-y-4 mb-12">
      {/* Table header */}
      <div className="grid grid-cols-12 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
        <div className="col-span-4">User Details</div>
        <div className="col-span-2">Role</div>
        <div className="col-span-1 text-center">Courses</div>
        <div className="col-span-2">Status</div>
        <div className="col-span-2">Joined</div>
        <div className="col-span-1 text-right">Actions</div>
      </div>

      <AnimatePresence mode="popLayout">
        {users.length === 0 ? (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-slate-400 py-16 text-sm"
          >
            No users match your filters.
          </motion.p>
        ) : (
          users.map((user, i) => (
            <UserRow
              key={user.id}
              user={user}
              index={i}
              onEdit={onEdit}
              onToggle={onToggle}
            />
          ))
        )}
      </AnimatePresence>
    </div>
  );
}
