// ════════════════════════════════════════
// 📄 src/components/quiz/QuestionAccordion.jsx
// ════════════════════════════════════════
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ChevronDown, PlusCircle, CheckCircle, Circle } from 'lucide-react';

const TYPE_STYLES = {
  QCM:        { bg: 'bg-blue-100',   text: 'text-blue-700',   label: 'QCM' },
  'True/False': { bg: 'bg-purple-100', text: 'text-purple-700', label: 'True/False' },
  OPEN:       { bg: 'bg-amber-100',  text: 'text-amber-700',  label: 'Open' },
};

function TypeBadge({ type }) {
  const s = TYPE_STYLES[type] ?? TYPE_STYLES.QCM;
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${s.bg} ${s.text}`}>
      {s.label}
    </span>
  );
}

function AnswerOption({ option, onToggle }) {
  const isCorrect = option.correct;
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`p-4 rounded-xl border-2 flex items-center justify-between transition-all ${
        isCorrect
          ? 'border-emerald-200 bg-emerald-50/50'
          : 'border-transparent bg-slate-50 hover:border-slate-200'
      }`}
    >
      <div className="flex items-center gap-3">
        {isCorrect ? (
          <CheckCircle size={20} strokeWidth={0} fill="currentColor" className="text-primary shrink-0" />
        ) : (
          <Circle size={20} strokeWidth={1.5} className="text-slate-300 shrink-0" />
        )}
        <span className="text-sm font-medium text-slate-700">{option.text}</span>
      </div>
      {isCorrect && (
        <span className="text-[10px] font-bold text-primary uppercase">Correct</span>
      )}
    </button>
  );
}

function QuestionItem({ question, index, onDelete, onToggleAnswer }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      className="group bg-surface-container-lowest rounded-2xl overflow-hidden hover:shadow-md transition-all"
      style={{ boxShadow: '0 2px 8px -4px rgba(18,28,42,0.08)' }}
    >
      {/* Header */}
      <div
        className="p-6 flex items-center justify-between cursor-pointer"
        onClick={() => setOpen((p) => !p)}
      >
        <div className="flex items-center gap-4">
          <span className="bg-surface-container-high text-on-surface-variant w-8 h-8 flex items-center justify-center rounded-lg font-bold text-sm shrink-0">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-3">
            <TypeBadge type={question.type} />
            <h4 className="text-sm font-semibold text-slate-800 line-clamp-1">
              {question.text}
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onDelete(question.id); }}
            className="p-2 text-slate-400 hover:text-tertiary transition-colors rounded-lg"
            aria-label="Supprimer la question"
          >
            <Trash2 size={16} strokeWidth={1.5} />
          </button>
          <ChevronDown
            size={18}
            strokeWidth={2}
            className={`text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </div>
      </div>

      {/* Expanded content — QCM answers */}
      <AnimatePresence initial={false}>
        {open && question.options && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-8 pt-6" style={{ borderTop: '1px solid rgba(248,249,255,0.8)' }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {question.options.map((opt) => (
                  <AnswerOption
                    key={opt.id}
                    option={opt}
                    onToggle={() => onToggleAnswer(question.id, opt.id)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── QuestionAccordion ─────────────────────
export default function QuestionAccordion({ questions, onDelete, onToggleAnswer, onAddQuestion }) {
  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-end mb-6">
        <h2
          className="text-2xl font-bold font-headline text-on-surface"
          style={{ letterSpacing: '-0.01em' }}
        >
          Question List
        </h2>
        <button
          type="button"
          onClick={onAddQuestion}
          className="flex items-center gap-2 text-primary font-bold text-sm hover:underline decoration-2 underline-offset-4"
        >
          <PlusCircle size={18} strokeWidth={2} />
          + Add New Question
        </button>
      </div>

      {/* Questions */}
      <AnimatePresence mode="popLayout">
        {questions.map((q, i) => (
          <QuestionItem
            key={q.id}
            question={q}
            index={i}
            onDelete={onDelete}
            onToggleAnswer={onToggleAnswer}
          />
        ))}
      </AnimatePresence>

      {/* Bottom CTA */}
      <motion.div
        className="flex justify-center mt-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <button
          type="button"
          onClick={onAddQuestion}
          className="group flex items-center gap-3 bg-surface-container-low px-8 py-4 rounded-2xl text-slate-600 font-bold hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200"
        >
          <PlusCircle size={20} strokeWidth={2} className="text-primary group-hover:scale-110 transition-transform" />
          Add New Question
        </button>
      </motion.div>
    </section>
  );
}
