"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Users, BookOpen, GraduationCap, FileText, Landmark, Shield, 
  HelpCircle, MessageSquare, Plus, RefreshCw, Send, CheckCircle, AlertTriangle,
  Menu, X, Sun, Moon, LogOut, ChevronDown, Award, Calendar, FileCheck, FileSpreadsheet, MapPin
} from 'lucide-react';

export default function FacultyDashboard() {
  const router = useRouter();
  
  // States
  const [currentView, setCurrentView] = useState('dashboard_home');
  const [isDark, setIsDark] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [username, setUsername] = useState('FAC1002');

  const [attendanceRecords, setAttendanceRecords] = useState([
    { rollNo: '24MIC7183', name: 'Karthik S.', status: 'PRESENT' },
    { rollNo: '24MIC7190', name: 'Aswin K.', status: 'PRESENT' },
    { rollNo: '24MIC7201', name: 'Neha G.', status: 'ABSENT' }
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

  const toggleAttendanceStatus = (index: number) => {
    const copy = [...attendanceRecords];
    copy[index].status = copy[index].status === 'PRESENT' ? 'ABSENT' : 'PRESENT';
    setAttendanceRecords(copy);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white">
      {/* Header */}
      <header className="h-16 glass-panel sticky top-0 flex items-center justify-between px-6 z-40">
        <div className="flex items-center gap-3">
          <button onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded md:hidden" title="Toggle Sidebar">
            <Menu className="w-5 h-5" />
          </button>
          <div className="font-heading font-extrabold text-lg text-primary dark:text-blue-400">VTOP Faculty Console</div>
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
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80" alt="Faculty Avatar" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-heading font-extrabold text-sm text-slate-800 dark:text-white">Dr. John Doe</span>
              <span className="text-[10px] text-primary font-bold">{username}</span>
              <span className="text-[9px] text-slate-400">SCOPE • Dean</span>
            </div>
          </div>

          <nav className="flex-1 p-3 flex flex-col gap-1">
            <button onClick={() => { setCurrentView('dashboard_home'); setIsMobileSidebarOpen(false); }} className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-bold text-left transition-colors ${currentView === 'dashboard_home' ? 'bg-primary text-white' : 'hover:bg-slate-200/50 dark:hover:bg-slate-800/50'}`}>
              <User className="w-4 h-4" /> Home Dashboard
            </button>
            <button onClick={() => { setCurrentView('attendance'); setIsMobileSidebarOpen(false); }} className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-bold text-left transition-colors ${currentView === 'attendance' ? 'bg-primary text-white' : 'hover:bg-slate-200/50 dark:hover:bg-slate-800/50'}`}>
              <FileSpreadsheet className="w-4 h-4" /> Mark Attendance
            </button>
            <button onClick={() => { setCurrentView('grading'); setIsMobileSidebarOpen(false); }} className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-bold text-left transition-colors ${currentView === 'grading' ? 'bg-primary text-white' : 'hover:bg-slate-200/50 dark:hover:bg-slate-800/50'}`}>
              <GraduationCap className="w-4 h-4" /> Grading Console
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
                  <h2 className="font-heading font-extrabold text-2xl">Faculty Overview</h2>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="glass-card rounded-xl p-5 border-t-4 border-blue-500 shadow-sm">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Class Sections</span>
                      <h3 className="font-heading text-3xl font-extrabold mt-1 text-primary">5</h3>
                    </div>
                    <div className="glass-card rounded-xl p-5 border-t-4 border-green-500 shadow-sm">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Active Mentees</span>
                      <h3 className="font-heading text-3xl font-extrabold mt-1 text-green-500">22</h3>
                    </div>
                    <div className="glass-card rounded-xl p-5 border-t-4 border-amber-500 shadow-sm">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Pending Grading</span>
                      <h3 className="font-heading text-3xl font-extrabold mt-1 text-amber-500">2 Tasks</h3>
                    </div>
                  </div>

                  {/* Mentee List */}
                  <div className="glass-panel rounded-2xl p-6 shadow-sm mt-4">
                    <h3 className="font-heading font-extrabold text-base mb-4 border-b border-slate-200 dark:border-slate-800 pb-2">Active Mentee list</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-slate-800">
                            <th className="py-2.5">Roll No</th>
                            <th>Name</th>
                            <th>Branch</th>
                            <th>Current CGPA</th>
                            <th>Details</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-slate-100 dark:border-slate-900">
                            <td className="py-2.5 font-bold">24MIC7183</td>
                            <td>Karthik S.</td>
                            <td>B.Tech CSE (AI & ML)</td>
                            <td>8.92</td>
                            <td className="text-primary hover:underline cursor-pointer">View</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {currentView === 'attendance' && (
                <div className="flex flex-col gap-6 text-left">
                  <h2 className="font-heading font-extrabold text-2xl">Mark Attendance</h2>
                  
                  <div className="glass-panel rounded-2xl p-6 shadow-sm">
                    <h4 className="font-heading font-bold text-sm mb-4">Course: CSE3009 - Software Engineering</h4>
                    <div className="flex flex-col gap-4">
                      {attendanceRecords.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center p-3 rounded-lg bg-slate-200/50 dark:bg-slate-900/50">
                          <div className="flex flex-col">
                            <span className="text-xs font-bold">{item.rollNo} - {item.name}</span>
                          </div>
                          <button 
                            onClick={() => toggleAttendanceStatus(idx)}
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold ${
                              item.status === 'PRESENT' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                            }`}
                          >
                            {item.status}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {currentView === 'grading' && (
                <div className="flex flex-col gap-6 text-left">
                  <h2 className="font-heading font-extrabold text-2xl">Grading Console</h2>
                  <div className="glass-panel p-6 rounded-xl text-center">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Class grading tasks will list here. Grades are saved automatically via NestJS API controllers.</p>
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
