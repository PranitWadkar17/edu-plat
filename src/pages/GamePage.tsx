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
  const [gameType, setGameType] = useState<'spam' | 'decision_tree' | 'neural_network' | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [gameState, setGameState] = useState<'start' | 'playing' | 'result'>('start');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  // Decision Tree Game State
  const [treeLevel, setTreeLevel] = useState(0);
  const treeChallenges = [
    { question: "Is the animal a mammal?", options: ["Yes", "No"], correct: "Yes" },
    { question: "Does it have fur?", options: ["Yes", "No"], correct: "Yes" },
    { question: "Is it a Dog?", options: ["Yes", "No"], correct: "Yes" }
  ];

  // Neural Network Game State
  const [weight, setWeight] = useState(0.5);
  const targetWeight = 0.8;

  const handleGuess = (guess: boolean | string) => {
    if (feedback) return;

    let isCorrect = false;
    if (gameType === 'spam') {
      isCorrect = guess === MESSAGES[currentIndex].isSpam;
    } else if (gameType === 'decision_tree') {
      isCorrect = guess === treeChallenges[treeLevel].correct;
    }

    setFeedback(isCorrect ? 'correct' : 'wrong');
    
    if (isCorrect) {
      setScore(s => s + 1);
      setStreak(s => s + 1);
    } else {
      setStreak(0);
    }

    setTimeout(() => {
      setFeedback(null);
      if (gameType === 'spam') {
        if (currentIndex < MESSAGES.length - 1) {
          setCurrentIndex(c => c + 1);
        } else {
          setGameState('result');
          saveGameStats();
        }
      } else if (gameType === 'decision_tree') {
        if (treeLevel < treeChallenges.length - 1) {
          setTreeLevel(l => l + 1);
        } else {
          setGameState('result');
          saveGameStats();
        }
      }
    }, 1000);
  };

  const handleNNSubmit = () => {
    const accuracy = 100 - Math.abs(weight - targetWeight) * 100;
    if (accuracy > 90) {
      setScore(10);
      setGameState('result');
      saveGameStats();
    } else {
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  async function saveGameStats() {
    if (!user) return;
    await supabase.rpc('increment_xp', { user_id: user.id, amount: score * 5 });
  }

  const startGame = (type: 'spam' | 'decision_tree' | 'neural_network') => {
    setGameType(type);
    setCurrentIndex(0);
    setTreeLevel(0);
    setScore(0);
    setStreak(0);
    setGameState('playing');
    setFeedback(null);
  };

  if (!gameType) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">AI Mini-Games</h1>
          <p className="text-text-muted">Master concepts through interactive challenges</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { id: 'spam', name: 'Spam Classifier', desc: 'Classification Sorting Game', icon: ShieldAlert, color: 'text-accent' },
            { id: 'decision_tree', name: 'Tree Splitter', desc: 'Decision Tree Split Game', icon: Brain, color: 'text-accent-alt' },
            { id: 'neural_network', name: 'Neuron Tuner', desc: 'Neural Network Simulator', icon: Zap, color: 'text-success' },
          ].map((game) => (
            <button
              key={game.id}
              onClick={() => startGame(game.id as any)}
              className="p-8 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all text-center group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                <game.icon className={`w-8 h-8 ${game.color}`} />
              </div>
              <h3 className="text-lg font-bold mb-2">{game.name}</h3>
              <p className="text-xs text-text-muted">{game.desc}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <button onClick={() => setGameType(null)} className="p-2 rounded-lg hover:bg-white/5 text-text-muted">
            <RefreshCcw className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl font-bold">
              {gameType === 'spam' ? 'Spam Classifier' : gameType === 'decision_tree' ? 'Tree Splitter' : 'Neuron Tuner'}
            </h1>
            <p className="text-text-muted text-xs">Level: {gameType === 'spam' ? currentIndex + 1 : treeLevel + 1}</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold mb-1">Score</div>
            <div className="text-xl font-mono font-bold text-accent">{score}</div>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-2xl mx-auto"
          >
            {gameType === 'spam' && (
              <div className="relative">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-12 rounded-2xl bg-card border border-border relative z-10 min-h-[280px] flex items-center justify-center text-center"
                >
                  <p className="text-xl font-medium italic text-[#f3f4f6]">"{MESSAGES[currentIndex].text}"</p>
                </motion.div>
                <div className="grid grid-cols-2 gap-6 mt-8">
                  <button onClick={() => handleGuess(false)} className="p-8 rounded-2xl bg-card border border-border hover:border-success/50 transition-all font-bold">Legit</button>
                  <button onClick={() => handleGuess(true)} className="p-8 rounded-2xl bg-card border border-border hover:border-red-500/50 transition-all font-bold">Spam</button>
                </div>
              </div>
            )}

            {gameType === 'decision_tree' && (
              <div className="p-12 rounded-2xl bg-card border border-border text-center">
                <h3 className="text-2xl font-bold mb-8">{treeChallenges[treeLevel].question}</h3>
                <div className="grid grid-cols-2 gap-6">
                  {treeChallenges[treeLevel].options.map(opt => (
                    <button
                      key={opt}
                      onClick={() => handleGuess(opt)}
                      className="p-6 rounded-xl bg-white/5 border border-border hover:border-accent transition-all font-bold"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {gameType === 'neural_network' && (
              <div className="p-12 rounded-2xl bg-card border border-border text-center">
                <h3 className="text-2xl font-bold mb-4">Tune the Neuron</h3>
                <p className="text-text-muted text-sm mb-12">Adjust the weight to reach 0.8 (90%+ accuracy)</p>
                <div className="space-y-12">
                  <div className="relative h-2 bg-white/5 rounded-full">
                    <div className="absolute top-1/2 -translate-y-1/2 left-[80%] w-4 h-4 rounded-full bg-accent/20 border border-accent border-dashed" />
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={weight}
                      onChange={(e) => setWeight(parseFloat(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <motion.div
                      className="absolute top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-accent shadow-lg shadow-accent/50"
                      style={{ left: `${weight * 100}%` }}
                    />
                  </div>
                  <div className="text-4xl font-mono font-bold text-accent">{weight.toFixed(2)}</div>
                  <button
                    onClick={handleNNSubmit}
                    className="px-12 py-4 bg-accent text-white rounded-xl font-bold hover:bg-accent/90 transition-all"
                  >
                    Submit Weight
                  </button>
                </div>
              </div>
            )}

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
          </motion.div>
        )}

        {gameState === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-12 rounded-2xl bg-card border border-border text-center w-full max-w-2xl mx-auto"
          >
            <Trophy className="w-16 h-16 text-accent mx-auto mb-8" />
            <h2 className="text-3xl font-bold mb-2">Challenge Complete!</h2>
            <p className="text-text-muted mb-12">Great job! You've mastered this concept.</p>
            <div className="flex justify-center gap-4">
              <button onClick={() => setGameType(null)} className="px-8 py-3 bg-accent text-white rounded-lg font-bold">Back to Games</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
