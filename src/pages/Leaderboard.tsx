import React, { useEffect, useState } from 'react';
import { supabase, Profile } from '../lib/supabase';
import { motion } from 'motion/react';
import { Trophy, Medal, Crown, TrendingUp } from 'lucide-react';

export default function Leaderboard() {
  const [leaders, setLeaders] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaders();
  }, []);

  async function fetchLeaders() {
    setLoading(true);
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .order('xp', { ascending: false })
      .limit(10);
    
    if (data) {
      setLeaders(data);
    } else {
      // Mock data if empty
      setLeaders([
        { id: '1', email: 'alex@example.com', full_name: 'Alex Rivera', xp: 2500 },
        { id: '2', email: 'sam@example.com', full_name: 'Sam Chen', xp: 2100 },
        { id: '3', email: 'jordan@example.com', full_name: 'Jordan Smith', xp: 1850 },
        { id: '4', email: 'casey@example.com', full_name: 'Casey Jones', xp: 1500 },
        { id: '5', email: 'taylor@example.com', full_name: 'Taylor Swift', xp: 1200 },
      ]);
    }
    setLoading(false);
  }

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-widest mb-6"
        >
          <TrendingUp className="w-3 h-3" />
          <span>Global Rankings</span>
        </motion.div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Global Leaderboard</h1>
        <p className="text-text-muted text-base">The top minds mastering the future of technology.</p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-4 mb-12 items-end">
        {/* 2nd Place */}
        <div className="flex flex-col items-center">
          <div className="w-14 h-14 rounded-xl bg-card border border-border flex items-center justify-center mb-4 relative">
            <Medal className="w-6 h-6 text-text-muted" />
            <div className="absolute -top-2 -right-2 w-5 h-5 bg-border text-text-muted text-[9px] font-bold rounded-full flex items-center justify-center">2</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-xs truncate w-24">{leaders[1]?.full_name || leaders[1]?.email.split('@')[0]}</div>
            <div className="text-[10px] text-text-muted font-mono">{leaders[1]?.xp || 0} XP</div>
          </div>
          <div className="w-full h-20 bg-card rounded-t-xl mt-4 border-x border-t border-border" />
        </div>

        {/* 1st Place */}
        <div className="flex flex-col items-center">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center mb-4 relative"
          >
            <Crown className="w-8 h-8 text-accent" />
            <div className="absolute -top-3 -right-3 w-7 h-7 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg shadow-accent/50">1</div>
          </motion.div>
          <div className="text-center">
            <div className="font-bold text-base truncate w-32">{leaders[0]?.full_name || leaders[0]?.email.split('@')[0]}</div>
            <div className="text-xs text-accent font-mono font-bold">{leaders[0]?.xp || 0} XP</div>
          </div>
          <div className="w-full h-28 bg-accent/5 rounded-t-2xl mt-4 border-x border-t border-accent/20" />
        </div>

        {/* 3rd Place */}
        <div className="flex flex-col items-center">
          <div className="w-14 h-14 rounded-xl bg-card border border-border flex items-center justify-center mb-4 relative">
            <Medal className="w-6 h-6 text-accent-alt" />
            <div className="absolute -top-2 -right-2 w-5 h-5 bg-border text-text-muted text-[9px] font-bold rounded-full flex items-center justify-center">3</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-xs truncate w-24">{leaders[2]?.full_name || leaders[2]?.email.split('@')[0]}</div>
            <div className="text-[10px] text-text-muted font-mono">{leaders[2]?.xp || 0} XP</div>
          </div>
          <div className="w-full h-14 bg-card rounded-t-xl mt-4 border-x border-t border-border" />
        </div>
      </div>

      {/* List */}
      <div className="space-y-2">
        {leaders.slice(3).map((leader, i) => (
          <motion.div
            key={leader.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-4 rounded-xl bg-card border border-border flex items-center justify-between hover:bg-white/[0.02] transition-all group"
          >
            <div className="flex items-center gap-6">
              <div className="w-6 font-mono text-text-muted font-bold text-sm group-hover:text-[#f3f4f6] transition-colors">
                {String(i + 4).padStart(2, '0')}
              </div>
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center border border-border">
                  <span className="text-text-muted text-xs font-bold">{leader.full_name?.[0] || leader.email[0].toUpperCase()}</span>
                </div>
                <div>
                  <div className="text-sm font-bold">{leader.full_name || leader.email.split('@')[0]}</div>
                  <div className="text-[9px] text-text-muted uppercase font-bold tracking-widest">Student</div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono font-bold text-[#f3f4f6] text-sm">{leader.xp}</div>
              <div className="text-[9px] text-text-muted uppercase font-bold tracking-widest">Total XP</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
