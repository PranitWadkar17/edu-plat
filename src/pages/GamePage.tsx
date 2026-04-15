import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, ShieldCheck, Trophy, Zap, RefreshCcw, ArrowRight, Brain, LayoutDashboard, Gamepad2, User, Check, X } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { supabase } from '../lib/supabase';
import { Link } from 'react-router-dom';

const MESSAGES = [
  { text: "Congratulations! You've won a $1000 Walmart gift card. Click here to claim now!", isSpam: true },
  { text: "Hey, are we still meeting for coffee at 3 PM today?", isSpam: false },
  { text: "URGENT: Your bank account has been compromised. Log in immediately at secure-bank-login.com", isSpam: true },
  { text: "The quarterly report is attached. Please review by EOD Friday.", isSpam: false },
  { text: "Get cheap meds without prescription! Best prices guaranteed. Fast shipping.", isSpam: true },
  { text: "Happy Birthday! Hope you have a fantastic day with family.", isSpam: false },
  { text: "Your Netflix subscription has expired. Update payment info to avoid service interruption.", isSpam: true },
  { text: "Can you send me the notes from the AI lecture yesterday?", isSpam: false },
  { text: "Work from home and earn $5000/week! No experience needed. Sign up today!", isSpam: true },
  { text: "Reminder: Dentist appointment tomorrow at 10:00 AM.", isSpam: false },
];

export default function GamePage() {
  const { user } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [gameState, setGameState] = useState<'start' | 'playing' | 'result'>('start');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const handleGuess = (guess: boolean) => {
    if (feedback) return;

    const isCorrect = guess === MESSAGES[currentIndex].isSpam;
    setFeedback(isCorrect ? 'correct' : 'wrong');
    
    if (isCorrect) {
      setScore(s => s + 1);
      setStreak(s => s + 1);
    } else {
      setStreak(0);
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentIndex < MESSAGES.length - 1) {
        setCurrentIndex(c => c + 1);
      } else {
        setGameState('result');
        saveGameStats();
      }
    }, 1000);
  };

  async function saveGameStats() {
    if (!user) return;
    // Reward XP based on score
    await supabase.rpc('increment_xp', { user_id: user.id, amount: score * 5 });
  }

  const startGame = () => {
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setGameState('playing');
    setFeedback(null);
  };

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
            <Gamepad2 className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Spam Classifier</h1>
            <p className="text-text-muted text-xs">Train your neural network</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold mb-1">Score</div>
            <div className="text-xl font-mono font-bold text-accent">{score}</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold mb-1">Streak</div>
            <div className="text-xl font-mono font-bold text-accent-alt">{streak}</div>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="p-12 rounded-2xl bg-card border border-border text-center w-full max-w-2xl"
          >
            <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Brain className="w-10 h-10 text-accent" />
            </div>
            <h1 className="text-3xl font-bold mb-4">Ready to Classify?</h1>
            <p className="text-text-muted mb-12 max-w-md mx-auto leading-relaxed">
              Help our AI distinguish between legitimate messages and spam. 
              Each correct classification earns you 10 XP.
            </p>
            <button
              onClick={startGame}
              className="px-12 py-4 bg-accent text-white rounded-xl font-bold hover:bg-accent/90 transition-all shadow-lg shadow-accent/20"
            >
              Start Training
            </button>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-2xl"
          >
            {/* Message Card */}
            <div className="relative">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className={`p-12 rounded-2xl bg-card border border-border relative z-10 min-h-[280px] flex items-center justify-center text-center`}
              >
                <div className="absolute top-6 left-6 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center">
                    <User className="w-3 h-3 text-text-muted" />
                  </div>
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Incoming...</div>
                </div>
                <p className="text-xl font-medium leading-relaxed italic text-[#f3f4f6]">
                  "{MESSAGES[currentIndex].text}"
                </p>
              </motion.div>

              {/* Feedback Overlay */}
              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className={`absolute inset-0 z-20 flex items-center justify-center rounded-2xl backdrop-blur-sm border-2 ${
                      feedback === 'correct' ? 'bg-success/10 border-success' : 'bg-red-500/10 border-red-500'
                    }`}
                  >
                    <div className={`p-6 rounded-full ${feedback === 'correct' ? 'bg-success' : 'bg-red-500'} text-white shadow-xl`}>
                      {feedback === 'correct' ? <Check className="w-12 h-12" /> : <X className="w-12 h-12" />}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              <button
                onClick={() => handleGuess(false)}
                disabled={!!feedback}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-success/50 transition-all text-center disabled:opacity-50"
              >
                <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-6 h-6 text-success" />
                </div>
                <div className="font-bold text-lg mb-1">Legit</div>
                <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold">Safe Message</div>
              </button>
              <button
                onClick={() => handleGuess(true)}
                disabled={!!feedback}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-red-500/50 transition-all text-center disabled:opacity-50"
              >
                <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <ShieldAlert className="w-6 h-6 text-red-500" />
                </div>
                <div className="font-bold text-lg mb-1">Spam</div>
                <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold">Malicious</div>
              </button>
            </div>
          </motion.div>
        )}

        {gameState === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-12 rounded-2xl bg-card border border-border text-center w-full max-w-2xl"
          >
            <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Trophy className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Training Complete!</h2>
            <p className="text-text-muted mb-12">You've successfully helped improve our spam filters.</p>
            
            <div className="grid grid-cols-2 gap-6 mb-12 max-w-sm mx-auto">
              <div className="p-6 rounded-xl bg-white/5 border border-border">
                <div className="text-2xl font-mono font-bold text-accent">+{score * 5}</div>
                <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold">XP Earned</div>
              </div>
              <div className="p-6 rounded-xl bg-white/5 border border-border">
                <div className="text-2xl font-mono font-bold text-accent-alt">{streak}</div>
                <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold">Best Streak</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={startGame}
                className="px-8 py-3 bg-accent text-white rounded-lg font-bold hover:bg-accent/90 transition-all"
              >
                Play Again
              </button>
              <Link
                to="/dashboard"
                className="px-8 py-3 bg-white/5 text-white rounded-lg font-bold hover:bg-white/10 border border-border transition-all"
              >
                Back to Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
