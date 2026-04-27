// ════════════════════════════════════════
// 📄 src/app/admin/quiz/[id]/edit/page.jsx
// ════════════════════════════════════════
'use client';

import { useState, use } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { GraduationCap, ChevronRight, Bell, Save } from 'lucide-react';
import QuizGeneralInfoCard from '@/components/quiz/QuizGeneralInfoCard';
import QuestionAccordion   from '@/components/quiz/QuestionAccordion';
import QuizFooterBar       from '@/components/quiz/QuizFooterBar';

// ── Mock quiz data ────────────────────────
const MOCK_QUIZ = {
  titre:    'Final Assessment: UI Foundations',
  course:   'Advanced UX Design',
  lesson:   'Lesson 04: Visual Hierarchy',
  minScore: 85,
};

const EMPTY_QUIZ = {
  titre:    '',
  course:   '',
  lesson:   '',
  minScore: 70,
};

const MOCK_QUESTIONS = [
  {
    id: 1,
    type: 'QCM',
    text: 'Which of these is NOT a primary principle of Gestalt?',
    options: [
      { id: 'a', text: 'Similarity',  correct: true  },
      { id: 'b', text: 'Proximity',   correct: false },
      { id: 'c', text: 'Continuity',  correct: false },
      { id: 'd', text: 'Saturation',  correct: false },
    ],
  },
  {
    id: 2,
    type: 'True/False',
    text: 'White space is considered a passive element in layout design.',
    options: null,
  },
  {
    id: 3,
    type: 'QCM',
    text: 'Define the purpose of an 8pt grid system.',
    options: [
      { id: 'a', text: 'Decorative spacing',        correct: false },
      { id: 'b', text: 'Consistent visual rhythm',  correct: true  },
      { id: 'c', text: 'Color contrast control',    correct: false },
      { id: 'd', text: 'Font pairing guide',        correct: false },
    ],
  },
];

let nextQuestionId = 10;

// ── EditQuizPage ──────────────────────────
export default function EditQuizPage({ params }) {
  const { id: quizId } = use(params);
  const isNew = quizId === 'new';

  const [form, setForm]           = useState(isNew ? EMPTY_QUIZ : MOCK_QUIZ);
  const [questions, setQuestions] = useState(isNew ? [] : MOCK_QUESTIONS);
  const [saving, setSaving]       = useState(false);

  function onChange(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleDeleteQuestion(id) {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  }

  function handleToggleAnswer(questionId, optionId) {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId && q.options
          ? {
              ...q,
              options: q.options.map((o) => ({
                ...o,
                correct: o.id === optionId,
              })),
            }
          : q
      )
    );
  }

  function handleAddQuestion() {
    setQuestions((prev) => [
      ...prev,
      {
        id:      nextQuestionId++,
        type:    'QCM',
        text:    'New Question',
        options: [
          { id: 'a', text: 'Option A', correct: true  },
          { id: 'b', text: 'Option B', correct: false },
          { id: 'c', text: 'Option C', correct: false },
          { id: 'd', text: 'Option D', correct: false },
        ],
      },
    ]);
  }

  function handleSave() {
    setSaving(true);
    console.log('Save quiz', quizId, form, questions);
    setTimeout(() => setSaving(false), 2000);
  }

  return (
    <motion.div
      className="flex flex-col min-h-screen -m-6 md:-m-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* ── Contextual TopBar (replaces generic header for this page) ── */}
      <motion.div
        className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl flex justify-between items-center px-8 py-4 border-b border-slate-100"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{isNew ? 'New Quiz' : 'Editing Quiz'}</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight font-headline">
              {form.titre}
            </h2>
          </div>
          <div className="h-8 w-px bg-outline-variant/30 mx-2" />
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <GraduationCap size={16} strokeWidth={1.5} />
            <span>{form.course}</span>
            <ChevronRight size={14} strokeWidth={2} />
            <span>{form.lesson}</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:text-primary hover:bg-emerald-50 rounded-full transition-all" aria-label="Notifications">
            <Bell size={20} strokeWidth={1.5} />
          </button>
          <button
            onClick={handleSave}
            className="hero-gradient flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-white hover:-translate-y-0.5 transition-all active:scale-95"
            style={{ boxShadow: '0 8px 24px -6px rgba(0,110,47,0.3)' }}
          >
            <Save size={16} strokeWidth={2} />
            Save Quiz
          </button>
          <Link href="/admin/quiz">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDz42fs65MDQ7xuzO2c47eNhlDQS_eRnNAF8aAd-eyXZKyyXvJN_1SMcIEEO5RIq0p7tsIDk674sz_Y0FxbMyJ0MO5EaXSZ_UfBUDoxyBsWPoqUztAnLHyaGHsXn1yN50lzHEysm3vxDoyOmKOppwQEJkgBfd912xRvbeD4Wp_MO6WncBGoTQ6EaeuJ7dWG5GPlomGDyetiJJSDz_K9rTPTwaq6nZ1R6uHofDv7igRAokqWmSWlsVtMG5AlScuBjpPAHwh_qraLmOQ"
              alt="Admin"
              className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-md"
            />
          </Link>
        </div>
      </motion.div>

      {/* ── Content ── */}
      <div className="flex-1 p-8 max-w-5xl mx-auto w-full">
        <QuizGeneralInfoCard
          form={form}
          onChange={onChange}
          questionCount={questions.length}
        />

        <QuestionAccordion
          questions={questions}
          onDelete={handleDeleteQuestion}
          onToggleAnswer={handleToggleAnswer}
          onAddQuestion={handleAddQuestion}
        />
      </div>

      {/* ── Footer ── */}
      <QuizFooterBar
        saving={saving}
        onSave={handleSave}
        onPreview={() => console.log('Preview mode')}
      />
    </motion.div>
  );
}
