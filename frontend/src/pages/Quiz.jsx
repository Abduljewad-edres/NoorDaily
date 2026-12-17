import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  BrainCircuit,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowRight,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { quizCategories, quizQuestions } from '../features/quiz/quizData';
import { db } from '../database/db';
import { soundService } from '../utils/audioFeedback';

export const Quiz = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [history, setHistory] = useState([]);

  const loadHistory = async () => {
    try {
      const list = await db.quizScores.orderBy('id').reverse().limit(5).toArray();
      setHistory(list);
    } catch (err) {
      console.log('Quiz history load:', err);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const startQuiz = (categoryId) => {
    const pool =
      categoryId === 'all'
        ? [...quizQuestions].sort(() => Math.random() - 0.5).slice(0, 10)
        : quizQuestions.filter((q) => q.category === categoryId);

    setSelectedCategory(categoryId);
    setQuestions(pool);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handleSelectOption = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);

    const currentQ = questions[currentIndex];
    if (idx === currentQ.correctIndex) {
      setScore((s) => s + 1);
      soundService.playClick();
    }
  };

  const handleNext = async () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      if (score >= Math.ceil(questions.length * 0.7)) {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
        soundService.playSuccess();
      }
      try {
        await db.quizScores.add({
          category: selectedCategory,
          score,
          total: questions.length,
          completedAt: new Date()
        });
        loadHistory();
      } catch (err) {
        console.log('Quiz save:', err);
      }
    }
  };

  // RESULTS VIEW
  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="max-w-xl mx-auto space-y-6">
        <div className="rounded-3xl bg-gradient-to-br from-[#064E3B] to-[#022C22] p-8 text-center text-white shadow-xl space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37] mx-auto flex items-center justify-center text-[#D4AF37]">
            <Trophy className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold">MashaAllah! Quiz Complete</h2>
          <p className="text-4xl font-extrabold text-[#D4AF37]">
            {score} / {questions.length}{' '}
            <span className="text-lg font-medium text-emerald-200">({pct}%)</span>
          </p>
          <p className="text-xs text-emerald-100/85">
            {pct >= 80
              ? 'Excellent mastery! Keep seeking beneficial Islamic knowledge.'
              : 'Great effort! Review the Books and Visual Guides sections to sharpen your knowledge.'}
          </p>

          <div className="pt-3 flex gap-3 justify-center">
            <button
              onClick={() => startQuiz(selectedCategory)}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#D4AF37] text-emerald-950 font-bold text-xs hover:bg-amber-400 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Retry Quiz
            </button>
            <button
              onClick={() => setSelectedCategory(null)}
              className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs transition"
            >
              Choose Topic
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ACTIVE QUESTION VIEW
  if (selectedCategory && questions.length > 0) {
    const q = questions[currentIndex];
    const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);

    return (
      <div className="max-w-2xl mx-auto space-y-5">
        <div className="flex items-center justify-between text-xs font-bold text-gray-500 dark:text-gray-400">
          <button onClick={() => setSelectedCategory(null)} className="hover:underline text-[#064E3B] dark:text-[#D4AF37]">
            ← Exit Quiz
          </button>
          <span>
            Question {currentIndex + 1} of {questions.length} • Score: {score}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#064E3B] to-[#D4AF37] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 shadow-sm space-y-5">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug">
            {q.question}
          </h3>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const isAnswered = selectedOption !== null;
              const isCorrect = idx === q.correctIndex;
              const isPicked = idx === selectedOption;

              let btnClass =
                'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 hover:border-emerald-500 text-gray-800 dark:text-gray-200';
              if (isAnswered) {
                if (isCorrect) {
                  btnClass =
                    'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold';
                } else if (isPicked) {
                  btnClass =
                    'border-red-500 bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200';
                } else {
                  btnClass = 'border-gray-200 dark:border-gray-700 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-2xl border text-sm transition flex items-center justify-between gap-3 ${btnClass}`}
                >
                  <span>{opt}</span>
                  {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                  {isAnswered && isPicked && !isCorrect && <XCircle className="w-5 h-5 text-red-500 shrink-0" />}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 p-4 space-y-2 animate-in fade-in">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#064E3B] dark:text-[#D4AF37]">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Explanation ({q.reference})</span>
              </div>
              <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">
                {q.explanation}
              </p>
              <button
                onClick={handleNext}
                className="mt-2 w-full py-3 rounded-xl bg-[#064E3B] hover:bg-[#043E2F] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow transition"
              >
                <span>{currentIndex + 1 < questions.length ? 'Next Question' : 'View Final Score'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // CATEGORY PICKER VIEW
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-[#064E3B] via-[#0F766E] to-[#043E2F] p-6 text-white shadow-md">
        <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-1">
          <BrainCircuit className="w-4 h-4" />
          <span>Interactive Learning</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight">
          Islamic Knowledge Quiz
        </h2>
        <p className="text-xs text-emerald-100/85 mt-1 max-w-lg">
          Test and strengthen your understanding of Aqeedah, Salah, Prophets, and authentic Hadith offline.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {quizCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => startQuiz(cat.id)}
            className="text-left p-5 rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-[#064E3B] hover:shadow-md transition flex items-center justify-between gap-3 group"
          >
            <div>
              <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-[#064E3B] dark:text-[#D4AF37] mb-1.5">
                <Sparkles className="w-3 h-3" />
                <span>
                  {cat.id === 'all'
                    ? '10 Random Questions'
                    : `${quizQuestions.filter((q) => q.category === cat.id).length} Questions`}
                </span>
              </div>
              <h3 className="font-bold text-base text-gray-900 dark:text-white group-hover:text-[#064E3B] dark:group-hover:text-[#D4AF37]">
                {cat.title}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{cat.desc}</p>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#064E3B] dark:group-hover:text-[#D4AF37] shrink-0" />
          </button>
        ))}
      </div>

      {history.length > 0 && (
        <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 space-y-3">
          <h3 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#D4AF37]" /> Recent Quiz Scores
          </h3>
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {history.map((h) => (
              <div key={h.id} className="py-2.5 flex items-center justify-between text-xs">
                <span className="font-semibold capitalize text-gray-700 dark:text-gray-300">
                  {h.category} Quiz
                </span>
                <span className="font-bold text-[#064E3B] dark:text-[#D4AF37]">
                  {h.score} / {h.total} ({Math.round((h.score / h.total) * 100)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
