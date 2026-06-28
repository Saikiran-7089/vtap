"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Users, BookOpen, GraduationCap, FileText, Landmark, Shield, 
  HelpCircle, MessageSquare, Plus, RefreshCw, Send, CheckCircle, AlertTriangle,
  Menu, X, Sun, Moon, LogOut, ChevronDown, Award, Calendar, FileCheck, FileSpreadsheet, MapPin
} from 'lucide-react';

export default function ParentDashboard() {
  const router = useRouter();
  
  // States
  const [currentView, setCurrentView] = useState('dashboard_home');
  const [isDark, setIsDark] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [username, setUsername] = useState('PRNT8291');

  const [leaves, setLeaves] = useState([
    { id: '1', child: 'Karthik S.', type: 'Medical Leave', dates: 'June 15 - June 18', reason: 'Viral Fever', status: 'PENDING' }
  ]);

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

  const approveLeave = (id: string) => {
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, status: 'APPROVED' } : l));
    alert('Hostel leave authorized successfully!');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white">
      {/* Header */}
      <header className="h-16 glass-panel sticky top-0 flex items-center justify-between px-6 z-40">
        <div className="flex items-center gap-3">
          <button onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded md:hidden" title="Toggle Sidebar">
            <Menu className="w-5 h-5" />
          </button>
          <div className="font-heading font-extrabold text-lg text-primary dark:text-blue-400">VTOP Parent Console</div>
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
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80" alt="Parent Avatar" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-heading font-extrabold text-sm text-slate-800 dark:text-white">Srinivasan S.</span>
              <span className="text-[10px] text-primary font-bold">{username}</span>
              <span className="text-[9px] text-slate-400">Parent of Karthik S.</span>
            </div>
          </div>

          <nav className="flex-1 p-3 flex flex-col gap-1">
            <button onClick={() => { setCurrentView('dashboard_home'); setIsMobileSidebarOpen(false); }} className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-bold text-left transition-colors ${currentView === 'dashboard_home' ? 'bg-primary text-white' : 'hover:bg-slate-200/50 dark:hover:bg-slate-800/50'}`}>
              <User className="w-4 h-4" /> Home Dashboard
            </button>
            <button onClick={() => { setCurrentView('leaves'); setIsMobileSidebarOpen(false); }} className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-bold text-left transition-colors ${currentView === 'leaves' ? 'bg-primary text-white' : 'hover:bg-slate-200/50 dark:hover:bg-slate-800/50'}`}>
              <FileCheck className="w-4 h-4" /> Approve Leaves
            </button>
            <button onClick={() => { setCurrentView('payments'); setIsMobileSidebarOpen(false); }} className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-bold text-left transition-colors ${currentView === 'payments' ? 'bg-primary text-white' : 'hover:bg-slate-200/50 dark:hover:bg-slate-800/50'}`}>
              <Landmark className="w-4 h-4" /> Child Fees / Dues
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
                  <h2 className="font-heading font-extrabold text-2xl">Child Academic Standings</h2>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="glass-card rounded-xl p-5 border-t-4 border-blue-500 shadow-sm">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Child Name</span>
                      <h3 className="font-heading text-lg font-extrabold mt-1 text-primary">Karthik S. (24MIC7183)</h3>
                    </div>
                    <div className="glass-card rounded-xl p-5 border-t-4 border-green-500 shadow-sm">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Child CGPA</span>
                      <h3 className="font-heading text-3xl font-extrabold mt-1 text-green-500">8.92</h3>
                    </div>
                    <div className="glass-card rounded-xl p-5 border-t-4 border-amber-500 shadow-sm">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Child Attendance</span>
                      <h3 className="font-heading text-3xl font-extrabold mt-1 text-amber-500">86.5%</h3>
                    </div>
                  </div>

                  {/* Course Status */}
                  <div className="glass-panel rounded-2xl p-6 shadow-sm mt-4">
                    <h3 className="font-heading font-extrabold text-base mb-4 border-b border-slate-200 dark:border-slate-800 pb-2">Course Breakdown</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-slate-800">
                            <th className="py-2.5">Course</th>
                            <th>Attended / Total</th>
                            <th>Percentage</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-slate-100 dark:border-slate-900">
                            <td className="py-2.5 font-bold">CSE3002 - Internet of Things</td>
                            <td>26 / 30</td>
                            <td>86.6%</td>
                            <td className="text-green-500 font-bold">Excellent</td>
                          </tr>
                          <tr className="border-b border-slate-100 dark:border-slate-900">
                            <td className="py-2.5 font-bold">CSE4001 - Machine Learning</td>
                            <td>28 / 32</td>
                            <td>87.5%</td>
                            <td className="text-green-500 font-bold">Excellent</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {currentView === 'leaves' && (
                <div className="flex flex-col gap-6 text-left">
                  <h2 className="font-heading font-extrabold text-2xl">Approve Leaves</h2>
                  
                  <div className="glass-panel rounded-2xl p-6 shadow-sm">
                    <h4 className="font-heading font-bold text-sm mb-4">Pending Leave Authorizations</h4>
                    <div className="flex flex-col gap-4">
                      {leaves.map((l, idx) => (
                        <div key={idx} className="flex justify-between items-center p-4 rounded-xl bg-slate-200/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
                          <div className="flex flex-col gap-1.5 text-xs">
                            <span className="font-bold text-slate-800 dark:text-white">{l.child} - {l.type}</span>
                            <span className="text-slate-400">Dates: {l.dates}</span>
                            <span className="text-slate-400">Reason: {l.reason}</span>
                          </div>
                          {l.status === 'PENDING' ? (
                            <button 
                              onClick={() => approveLeave(l.id)}
                              className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-xs font-bold"
                            >
                              Approve Leave
                            </button>
                          ) : (
                            <span className="px-3 py-1 bg-green-500/15 text-green-500 text-xs font-bold rounded-full">
                              {l.status}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {currentView === 'payments' && (
                <div className="flex flex-col gap-6 text-left">
                  <h2 className="font-heading font-extrabold text-2xl">Child Fees & Invoices</h2>
                  <div className="glass-panel p-6 rounded-xl text-center">
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
                    <h4 className="font-bold text-sm">All Dues Cleared</h4>
                    <p className="text-xs text-slate-500 mt-1">Tuition fee and hostel payments are fully up to date.</p>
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
