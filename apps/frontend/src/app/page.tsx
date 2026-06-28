"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, Sparkles, LogIn, Award, Volume2, Moon, Sun } from 'lucide-react';

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial dark class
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

  const roles = [
    { id: 'student', title: 'Student', desc: 'Academics, timetable, grades & placements', color: '#0b4da2', icon: '🎓' },
    { id: 'faculty', title: 'Faculty', desc: 'Classroom manager, attendance & grading console', color: '#cca40c', icon: '🧑‍🏫' },
    { id: 'parent', title: 'Parent', desc: 'Student report cards, leaves & fee dues monitor', color: '#28a745', icon: '👨‍👩‍👧‍👦' },
    { id: 'admin', title: 'Admin', desc: 'Database administration, audit logs & system settings', color: '#dc3545', icon: '⚙️' }
  ];

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 transition-colors duration-300 flex flex-col">
      {/* Header bar */}
      <header className="h-20 glass-panel sticky top-0 flex items-center justify-between px-6 md:px-12 z-50 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center font-bold text-white text-lg shadow-md border-2 border-white dark:border-slate-800">
            VT
          </div>
          <div className="flex flex-col leading-none">
            <h1 className="font-heading font-extrabold text-xl tracking-wide text-primary dark:text-blue-400">VTOP</h1>
            <span className="text-[10px] font-bold tracking-[3px] text-slate-500 dark:text-slate-400">UNIVERSITY</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleDarkMode}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-200/50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
            title="Toggle Theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 flex flex-col gap-12">
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold self-center"
          >
            <Sparkles className="w-3 h-3" /> Next-Gen Enterprise Portal
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="font-heading text-4xl md:text-5xl font-extrabold text-slate-800 dark:text-white"
          >
            VTOP translates to <span className="text-primary dark:text-blue-400 font-extrabold">"VIT on TOP"</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed"
          >
            A digital enterprise initiative by the institute facilitating Faculty, Staff, Students, Parents and Alumni to access and process Academics, Research, Supporting services at one unified platform.
          </motion.p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role, i) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
              className="glass-card rounded-2xl p-6 flex flex-col items-center text-center shadow-md relative overflow-hidden group"
            >
              {/* Top accent line */}
              <div 
                className="absolute top-0 left-0 right-0 h-1" 
                style={{ backgroundColor: role.color }}
              />
              <div className="text-5xl my-4 transform group-hover:scale-110 transition-transform duration-300">
                {role.icon}
              </div>
              <h3 className="font-heading text-lg font-bold mb-2 text-slate-800 dark:text-white">{role.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 flex-grow">{role.desc}</p>
              
              <Link 
                href={`/login?role=${role.id}`}
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-white text-xs shadow-md transition-all duration-300"
                style={{ backgroundColor: role.color }}
              >
                <LogIn className="w-3.5 h-3.5" /> Login to Portal
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Rankings Panel */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-3">
              <Award className="w-5 h-5 text-amber-500" />
              <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white">VIT-AP University Rankings & Recognitions</h3>
            </div>
            <ul className="flex flex-col gap-4 text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="text-amber-500 mt-0.5">🛡️</span>
                <p><strong>Ranked No. #1</strong> in Emerging Private Universities in India (Outlook University Rankings-2022, 2023 & 2024)</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-500 mt-0.5">🛡️</span>
                <p>Recognized for excellence in providing Outcome Based Education (OBE) and Ranked in the <strong>Diamond Band (A+) Category</strong> in the OBE-2023 WIR.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-500 mt-0.5">🛡️</span>
                <p>Recognized as the <strong>Host Institute (HI)</strong> by the Ministry of Micro, Small & Medium Enterprises (MSME), Government of India.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-500 mt-0.5">🛡️</span>
                <p>VIT-AP TBI Foundation (VTBIF) has been incorporated as a Section-8 Company with the Ministry of Corporate Affairs, Government of India.</p>
              </li>
            </ul>
          </div>

          {/* Spotlight Announcements */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-red-500 animate-pulse" />
                <h3 className="font-heading font-extrabold text-base text-slate-800 dark:text-white">Spotlight Announcements</h3>
              </div>
              <span className="text-xs text-primary dark:text-blue-400 font-bold hover:underline cursor-pointer">More...</span>
            </div>
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10 text-xs md:text-sm text-slate-500 dark:text-slate-400 flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-red-500 text-white font-extrabold text-[8px]">NEW</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">Feedback Form Active</span>
                </div>
                <p>MESS FEEDBACK FORM IS ENABLED IN VTOP FOR STUDENTS. Submit feedback via Feedback menu.</p>
              </div>
              <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 text-xs md:text-sm text-slate-500 dark:text-slate-400 flex flex-col gap-1.5">
                <span className="font-bold text-slate-700 dark:text-slate-300">Alumni Transcripts</span>
                <p>Transcripts requests for all graduated alumni are now online under Services.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
        © 2026 VIT-AP University. All rights reserved. Powered by Antigravity AI Core.
      </footer>
    </div>
  );
}
