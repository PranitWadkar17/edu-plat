import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { LogOut, BookOpen, LayoutDashboard, Gamepad2, Trophy, Menu, X, Settings, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ChatBot from './ChatBot';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const navGroups = [
    {
      label: 'Platform',
      items: [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'My Courses', path: '/courses', icon: BookOpen },
        { name: 'Play & Learn', path: '/game', icon: Gamepad2 },
        { name: 'Leaderboard', path: '/leaderboard', icon: Trophy },
      ]
    },
    {
      label: 'Account',
      items: [
        { name: 'Settings', path: '#', icon: Settings },
        { name: 'Profile', path: '#', icon: UserIcon },
      ]
    }
  ];

  const isLanding = location.pathname === '/';
  const isAuthPage = location.pathname === '/login';

  if (isLanding || isAuthPage) {
    return (
      <div className="min-h-screen bg-bg text-[#f3f4f6] font-sans selection:bg-accent/30">
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg/50 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="flex items-center gap-2 group">
                <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-accent to-accent-alt">
                  NeuralLearn
                </span>
              </Link>
              {!user && isLanding && (
                <div className="flex items-center gap-4">
                  <Link to="/login" className="px-6 py-2 bg-accent text-white rounded-lg text-sm font-semibold hover:bg-accent/90 transition-colors">
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        </nav>
        <main className="pt-16">
          {children}
        </main>
        <ChatBot />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg text-[#f3f4f6] font-sans selection:bg-accent/30 flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-60 bg-sidebar border-r border-border p-6 flex-col fixed h-full">
        <Link to="/" className="flex items-center gap-3 mb-12 group">
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-accent to-accent-alt">
            NeuralLearn
          </span>
        </Link>

        {navGroups.map((group) => (
          <div key={group.label} className="mb-8">
            <span className="text-[10px] uppercase tracking-widest text-text-muted font-bold mb-4 block">
              {group.label}
            </span>
            <nav className="space-y-1">
              {group.items.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                    location.pathname === item.path
                      ? 'bg-accent/10 text-accent font-medium'
                      : 'text-text-muted hover:text-[#f3f4f6] hover:bg-white/5'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        ))}

        <div className="mt-auto">
          <div className="p-4 bg-white/5 rounded-xl mb-4">
            <div className="text-xs font-semibold mb-1">Free Tier</div>
            <div className="text-[10px] text-text-muted">Upgrade to Pro for GPT-4 tutors</div>
          </div>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-text-muted hover:text-[#f3f4f6] hover:bg-white/5 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-60 flex flex-col">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 border-b border-border bg-sidebar flex items-center justify-between px-4 sticky top-0 z-40">
          <Link to="/" className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent to-accent-alt">
            NeuralLearn
          </Link>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-text-muted hover:text-[#f3f4f6]"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </header>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="lg:hidden fixed inset-0 z-50 bg-sidebar p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent to-accent-alt">
                  NeuralLearn
                </span>
                <button onClick={() => setIsMenuOpen(false)} className="p-2">
                  <X />
                </button>
              </div>
              
              {navGroups.map((group) => (
                <div key={group.label} className="mb-8">
                  <span className="text-[10px] uppercase tracking-widest text-text-muted font-bold mb-4 block">
                    {group.label}
                  </span>
                  <nav className="space-y-2">
                    {group.items.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base ${
                          location.pathname === item.path
                            ? 'bg-accent/10 text-accent font-bold'
                            : 'text-text-muted'
                        }`}
                      >
                        <item.icon className="w-5 h-5" />
                        {item.name}
                      </Link>
                    ))}
                  </nav>
                </div>
              ))}
              
              <button
                onClick={handleSignOut}
                className="mt-auto flex items-center gap-3 px-4 py-3 text-text-muted"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Desktop Header / User Profile */}
        <header className="hidden lg:flex h-20 items-center justify-between px-8 border-b border-border/50">
          <div>
            <h1 className="text-xl font-semibold">Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm font-semibold">{profile?.full_name || user?.email?.split('@')[0]}</div>
              <div className="text-[10px] text-text-muted uppercase tracking-wider font-bold">Lvl 14 Researcher</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-border flex items-center justify-center text-accent font-bold border border-accent/20">
              {profile?.full_name?.[0] || user?.email?.[0].toUpperCase()}
            </div>
          </div>
        </header>

        <main className="p-8 flex-1">
          {children}
        </main>
        <ChatBot />
      </div>
    </div>
  );
}
