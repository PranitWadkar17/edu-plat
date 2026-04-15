import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase, Quiz } from '../lib/supabase';
import { useAuth } from '../lib/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, Trophy, ArrowRight, RefreshCcw, LayoutDashboard } from 'lucide-react';
import { coursesData } from '../data/courses';

export default function QuizPage() {
  const { id } = useParams<{ id: string }>(); // Course ID
  const { user } = useAuth();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  useEffect(() => {
    if (id) {
      fetchQuiz();
    }
  }, [id]);

  async function fetchQuiz() {
    setLoading(true);
    const { data: quizDataFromDb } = await supabase.from('quizzes').select('*').eq('course_id', id).single();
    
    if (quizDataFromDb) {
      setQuiz(quizDataFromDb);
    } else {
      // Fallback to static data
      const staticCourse = coursesData.find(c => c.id === id);
      if (staticCourse) {
        // Combine all module quizzes into one course quiz
        const allQuestions = staticCourse.modules.flatMap(m => m.quiz);
        setQuiz({
          id: `${id}-quiz`,
          course_id: id!,
          title: `${staticCourse.title} Final Quiz`,
          questions: allQuestions
        });
      } else {
        // Mock quiz if not found at all
        setQuiz({
          id: 'mock-quiz',
          course_id: id!,
          title: 'AI Fundamentals Quiz',
          questions: [
            {
              question: "What does 'AI' stand for?",
              options: ["Automated Intelligence", "Artificial Intelligence", "Advanced Integration", "Analytical Insight"],
              correctIndex: 1
            },
            {
              question: "Which of these is a type of Machine Learning?",
              options: ["Supervised Learning", "Hyper-Learning", "Meta-Learning", "Crypto-Learning"],
              correctIndex: 0
            }
          ]
        });
      }
    }
    setLoading(false);
  }

  const handleOptionSelect = (index: number) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(index);
    const correct = index === quiz?.questions[currentQuestion].correctIndex;
    setIsCorrect(correct);
    if (correct) setScore(s => s + 1);

    setTimeout(() => {
      if (currentQuestion < (quiz?.questions.length || 0) - 1) {
        setCurrentQuestion(c => c + 1);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
        saveScore();
      }
    }, 1500);
  };

  async function saveScore() {
    if (!user || !quiz) return;
    await supabase.from('quiz_scores').insert([{
      user_id: user.id,
      quiz_id: quiz.id,
      score: score + (isCorrect ? 1 : 0),
      total_questions: quiz.questions.length
    }]);
    
    // Reward XP
    await supabase.rpc('increment_xp', { user_id: user.id, amount: score * 10 });
  }

  if (loading) return <div className="p-20 text-center text-gray-500">Loading quiz...</div>;
  if (!quiz) return <div className="p-20 text-center text-gray-500">Quiz not found.</div>;

  if (showResult) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-2xl bg-card border border-border rounded-2xl p-12 text-center"
        >
          <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Trophy className="w-10 h-10 text-accent" />
          </div>
          <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>
          <p className="text-text-muted mb-12">
            You scored <span className="text-white font-bold">{score}</span> out of <span className="text-white font-bold">{quiz.questions.length}</span>
          </p>
          
          <div className="grid grid-cols-2 gap-6 mb-12 max-w-sm mx-auto">
            <div className="p-6 rounded-xl bg-white/5 border border-border">
              <div className="text-2xl font-mono font-bold text-accent">+{score * 10}</div>
              <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold">XP Earned</div>
            </div>
            <div className="p-6 rounded-xl bg-white/5 border border-border">
              <div className="text-2xl font-mono font-bold text-accent-alt">{Math.round((score / quiz.questions.length) * 100)}%</div>
              <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold">Accuracy</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/dashboard"
              className="px-8 py-3 bg-accent text-white rounded-lg font-bold hover:bg-accent/90 transition-all flex items-center justify-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </Link>
            <button
              onClick={() => window.location.reload()}
              className="px-8 py-3 bg-white/5 text-white border border-border rounded-lg font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <RefreshCcw className="w-4 h-4" /> Retake Quiz
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];

  return (
    <div className="max-w-3xl mx-auto py-12">
      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex justify-between items-end mb-4">
          <div>
            <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold mb-1">Question {currentQuestion + 1} of {quiz.questions.length}</div>
            <h1 className="text-xl font-bold">{quiz.title}</h1>
          </div>
          <div className="text-accent font-mono font-bold text-sm">
            {Math.round(((currentQuestion + 1) / quiz.questions.length) * 100)}%
          </div>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-border">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
            className="h-full bg-gradient-to-r from-accent to-accent-alt"
          />
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-8"
        >
          <div className="p-8 md:p-12 rounded-2xl bg-card border border-border">
            <h2 className="text-xl md:text-2xl font-bold leading-tight mb-12">
              {question.question}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedOption === index;
                const isCorrectOption = index === question.correctIndex;
                
                let borderColor = 'border-border';
                let bgColor = 'bg-white/5';
                let icon = null;

                if (selectedOption !== null) {
                  if (isCorrectOption) {
                    borderColor = 'border-success';
                    bgColor = 'bg-success/10';
                    icon = <CheckCircle2 className="w-5 h-5 text-success" />;
                  } else if (isSelected) {
                    borderColor = 'border-red-500';
                    bgColor = 'bg-red-500/10';
                    icon = <XCircle className="w-5 h-5 text-red-500" />;
                  } else {
                    bgColor = 'bg-white/[0.02]';
                    borderColor = 'border-border/50';
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleOptionSelect(index)}
                    disabled={selectedOption !== null}
                    className={`w-full p-5 rounded-xl border ${borderColor} ${bgColor} text-left transition-all flex items-center justify-between group ${
                      selectedOption === null ? 'hover:border-accent/50 hover:bg-white/[0.08]' : ''
                    }`}
                  >
                    <span className="font-medium text-sm">{option}</span>
                    {icon}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
