import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Brain, Sparkles, Target, Zap, ChevronRight, Play } from 'lucide-react';

export default function Landing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-accent-alt/10 blur-[120px] rounded-full" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-border text-accent text-[10px] font-bold uppercase tracking-widest mb-8"
          >
            <Sparkles className="w-3 h-3" />
            <span>The Future of AI Education is Here</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]"
          >
            Master AI & ML <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent via-accent-alt to-accent animate-gradient">
              The Premium Way
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-text-muted text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Join thousands of learners mastering Artificial Intelligence and Machine Learning through interactive lessons, real-world projects, and engaging challenges.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/login"
              className="group relative px-8 py-4 bg-accent text-white rounded-lg font-bold overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-lg shadow-accent/20"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Learning Now <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <button className="px-8 py-4 bg-white/5 text-white border border-border rounded-lg font-bold hover:bg-white/10 transition-all flex items-center gap-2">
              <Play className="w-4 h-4 fill-current" /> Watch Demo
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 border-t border-border bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Aura AI?</h2>
            <p className="text-text-muted">We've reimagined the learning experience from the ground up.</p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Brain,
                title: "Adaptive Learning",
                desc: "Our platform learns your pace and adjusts content to maximize retention."
              },
              {
                icon: Zap,
                title: "Interactive Labs",
                desc: "Don't just read. Build real models in our browser-based interactive environments."
              },
              {
                icon: Target,
                title: "Gamified Progress",
                desc: "Earn XP, unlock badges, and compete on the global leaderboard as you learn."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="p-8 rounded-2xl bg-card border border-border hover:border-accent/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-text-muted leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Interactive Teaser */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-accent to-accent-alt p-[1px]">
          <div className="bg-bg rounded-[23px] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to test your skills?</h2>
              <p className="text-text-muted text-lg mb-8">
                Try our "Spam vs Not Spam" mini-game and see if you can beat the machine at its own game.
              </p>
              <Link
                to="/game"
                className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-white rounded-lg font-bold hover:bg-accent/90 transition-all shadow-lg shadow-accent/20"
              >
                Play Mini-Game <Zap className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex-1 relative">
              <div className="w-full aspect-square bg-card rounded-2xl border border-border flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-accent/10 to-transparent" />
                <Brain className="w-32 h-32 text-accent/30 animate-pulse" />
                {/* Floating elements */}
                <div className="absolute top-10 left-10 p-3 bg-white/5 rounded-xl backdrop-blur-md border border-border text-[10px] font-mono font-bold text-accent">
                  MODEL_ACCURACY: 98.4%
                </div>
                <div className="absolute bottom-10 right-10 p-3 bg-white/5 rounded-xl backdrop-blur-md border border-border text-[10px] font-mono font-bold text-accent-alt">
                  EPOCHS: 150
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
