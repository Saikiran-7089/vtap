"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Users, BookOpen, GraduationCap, FileText, Landmark, Shield, 
  HelpCircle, MessageSquare, Plus, RefreshCw, Send, CheckCircle, AlertTriangle,
  Menu, X, Sun, Moon, LogOut, ChevronDown, Award, Calendar, FileCheck, FileSpreadsheet, MapPin
} from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  
  // States
  const [currentView, setCurrentView] = useState('dashboard_home');
  const [isDark, setIsDark] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [username, setUsername] = useState('ADM0001');
  const [seedingStatus, setSeedingStatus] = useState('');

  useEffect(() => {
    const dark = document.body.classList.contains('dark');
    setIsDark(dark);
  }, []);

  const toggleDarkMode = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('vtop_token');
    localStorage.removeItem('vtop_user');
    router.push('/');
  };

  const triggerDbSeeder = async () => {
    setSeedingStatus('Seeding database...');
    try {
      const res = await fetch('http://localhost:5000/auth/seed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      if (res.ok) {
        setSeedingStatus('Database seeded successfully!');
      } else {
        throw new Error();
      }
    } catch {
      setSeedingStatus('Failed to connect to backend seeder module.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white">
      {/* Header */}
      <header className="h-16 glass-panel sticky top-0 flex items-center justify-between px-6 z-40">
        <div className="flex items-center gap-3">
          <button onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded md:hidden" title="Toggle Sidebar">
            <Menu className="w-5 h-5" />
          </button>
          <div className="font-heading font-extrabold text-lg text-primary dark:text-blue-400">VTOP Admin Panel</div>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={toggleDarkMode} className="w-9 h-9 rounded-full flex items-center justify-center bg-slate-200/50 dark:bg-slate-800/50 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all" title="Toggle Mode">
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 hidden sm:inline">{username}</span>
            <button onClick={handleLogout} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors" title="Logout">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex relative">
        
        {/* Sidebar */}
        <aside className={`w-[260px] glass-panel border-r border-slate-200 dark:border-slate-800 h-[calc(100vh-64px)] flex flex-col overflow-y-auto z-30 transition-all duration-300 fixed md:sticky top-16 ${
          isMobileSidebarOpen ? 'left-0' : '-left-[260px] md:left-0'
        }`}>
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border border-primary overflow-hidden bg-slate-300">
              <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80" alt="Admin Avatar" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-heading font-extrabold text-sm text-slate-800 dark:text-white">Admin System</span>
              <span className="text-[10px] text-primary font-bold">{username}</span>
              <span className="text-[9px] text-slate-400">Superuser Console</span>
            </div>
          </div>

          <nav className="flex-1 p-3 flex flex-col gap-1">
            <button onClick={() => { setCurrentView('dashboard_home'); setIsMobileSidebarOpen(false); }} className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-bold text-left transition-colors ${currentView === 'dashboard_home' ? 'bg-primary text-white' : 'hover:bg-slate-200/50 dark:hover:bg-slate-800/50'}`}>
              <User className="w-4 h-4" /> System Dashboard
            </button>
            <button onClick={() => { setCurrentView('seeder'); setIsMobileSidebarOpen(false); }} className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-bold text-left transition-colors ${currentView === 'seeder' ? 'bg-primary text-white' : 'hover:bg-slate-200/50 dark:hover:bg-slate-800/50'}`}>
              <RefreshCw className="w-4 h-4" /> Database Seeder
            </button>
          </nav>
        </aside>

        {isMobileSidebarOpen && <div onClick={() => setIsMobileSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-20 md:hidden" />}

        {/* Content Area */}
        <main className="flex-1 p-6 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div key={currentView} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {currentView === 'dashboard_home' && (
                <div className="flex flex-col gap-6 text-left">
                  <h2 className="font-heading font-extrabold text-2xl">ERP System Dashboard</h2>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="glass-card rounded-xl p-5 border-t-4 border-blue-500 shadow-sm">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Active Users</span>
                      <h3 className="font-heading text-3xl font-extrabold mt-1 text-primary">154</h3>
                    </div>
                    <div className="glass-card rounded-xl p-5 border-t-4 border-green-500 shadow-sm">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Server Status</span>
                      <h3 className="font-heading text-3xl font-extrabold mt-1 text-green-500">ONLINE</h3>
                    </div>
                    <div className="glass-card rounded-xl p-5 border-t-4 border-amber-500 shadow-sm">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Database CPU</span>
                      <h3 className="font-heading text-3xl font-extrabold mt-1 text-amber-500">2.4%</h3>
                    </div>
                  </div>

                  {/* System logs info */}
                  <div className="glass-panel rounded-2xl p-6 shadow-sm mt-4">
                    <h3 className="font-heading font-extrabold text-base mb-4 border-b border-slate-200 dark:border-slate-800 pb-2">Recent System Events</h3>
                    <div className="flex flex-col gap-3 text-xs">
                      <div className="p-3 bg-slate-200/50 dark:bg-slate-900/50 rounded-lg flex justify-between">
                        <span>Database migration checks successfully verified.</span>
                        <span className="text-slate-400">10:50 AM</span>
                      </div>
                      <div className="p-3 bg-slate-200/50 dark:bg-slate-900/50 rounded-lg flex justify-between">
                        <span>New student user profile seeded: 24MIC7183</span>
                        <span className="text-slate-400">09:12 AM</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentView === 'seeder' && (
                <div className="flex flex-col gap-6 text-left">
                  <h2 className="font-heading font-extrabold text-2xl">Database Seeder</h2>
                  
                  <div className="glass-panel rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                    <h4 className="font-heading font-bold text-sm">Prisma Database Seeder Action</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Clicking below triggers the NestJS AuthModule seeding function to insert demo users (Student, Faculty, Parent, Admin) with preset credentials into the PostgreSQL database.
                    </p>
                    <button 
                      onClick={triggerDbSeeder}
                      className="px-6 py-3 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg text-xs self-start shadow-md"
                    >
                      Trigger Database Seeder
                    </button>
                    {seedingStatus && (
                      <div className="p-3 rounded-lg bg-slate-200/50 dark:bg-slate-900/50 text-xs border border-slate-200 dark:border-slate-800">
                        {seedingStatus}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
