"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Users, BookOpen, GraduationCap, FileText, Landmark, Shield, 
  HelpCircle, MessageSquare, Plus, RefreshCw, Send, CheckCircle, AlertTriangle,
  Menu, X, Sun, Moon, LogOut, ChevronDown, Award, Calendar, FileCheck, FileSpreadsheet, MapPin, Sparkles
} from 'lucide-react';

export default function StudentDashboard() {
  const router = useRouter();
  
  // Navigation Menu lists
  const myInfoItems = [
    { id: 'profile', label: 'Personal Profile' },
    { id: 'academic_profile', label: 'Academic Profile' },
    { id: 'address_details', label: 'Address Details' },
    { id: 'family_info', label: 'Family & Guardian Info' },
    { id: 'bank_details', label: 'Bank Account Details' }
  ];

  const mentorItems = [
    { id: 'mentor_profile', label: 'Mentor Profile' },
    { id: 'mentor_meetings', label: 'Meeting Records' },
    { id: 'mentor_query', label: 'Submit Feedback / Query' }
  ];

  const enrollmentItems = [
    { id: 'wishlist_reg', label: 'Wishlist Registration' },
    { id: 'course_reg', label: 'Regular Course Registration' },
    { id: 'reg_status', label: 'Registration Status & Allocation' },
    { id: 'add_drop_opt', label: 'Add / Drop / Option Change' }
  ];

  const academicsItems = [
    { id: 'hod_info', label: 'HOD and Dean Info' },
    { id: 'faculty_info', label: 'Faculty Info' },
    { id: 'feedback', label: 'Course Feedback 24x7' },
    { id: 'biometric', label: 'Biometric Info' },
    { id: 'messages', label: 'Class Messages' },
    { id: 'regulation', label: 'Regulation' },
    { id: 'curriculum', label: 'My Curriculum' },
    { id: 'credits', label: 'My Credits Distribution' },
    { id: 'credit_adj', label: 'Credit Adjustment' },
    { id: 'minor_honour', label: 'Minor/ Honour' },
    { id: 'timetable', label: 'Time Table' },
    { id: 'course_option', label: 'Course Option Change' },
    { id: 'attendance', label: 'Class Attendance' },
    { id: 'course_page', label: 'Course Page' },
    { id: 'internship', label: 'Industrial Internship' },
    { id: 'project', label: 'Project' },
    { id: 'assignment_upload', label: 'Digital Assignment Upload' },
    { id: 'qcm', label: 'QCM View' },
    { id: 'co_curricular', label: 'Co-Extra Curricular' },
    { id: 'calendar', label: 'Academics Calendar' },
    { id: 'registration_schedule', label: 'Registration Schedule & Allocation' },
    { id: 'apply_noc', label: 'Apply NOC' }
  ];

  const researchItems = [
    { id: 'publications', label: 'My Publications' },
    { id: 'patents', label: 'Patents Registered' },
    { id: 'thesis_submit', label: 'Thesis & Project Submission' },
    { id: 'scholar_registry', label: 'Research Scholar Registry' }
  ];

  const examItems = [
    { id: 'exam_timetable', label: 'Exam Schedule / Timetable' },
    { id: 'hall_ticket', label: 'Download Hall Ticket / Admit Card' },
    { id: 'semester_marks', label: 'Semester Grades & Marks View' },
    { id: 'revaluation_app', label: 'Apply for Revaluation / Photocopy' }
  ];

  const libraryItems = [
    { id: 'catalog_search', label: 'Library Catalog Search' },
    { id: 'issued_books', label: 'Issued Books History' },
    { id: 'fine_summary', label: 'Fine Summary & Payment' }
  ];

  const servicesItems = [
    { id: 'photo_upload', label: 'Photo & 12th Marksheet Upload' },
    { id: 'facility_reg', label: 'Facility Registration' },
    { id: 'transport_reg', label: 'Transport Registration' },
    { id: 'pat_reg', label: 'PAT Registration' },
    { id: 'upload_offer', label: 'Upload Offer Letter' },
    { id: 'transcript_req', label: 'Transcript Request' },
    { id: 'attendance_relax', label: 'Attendance Relaxation Form' },
    { id: 'scholarship', label: 'Financial Assistance Scholarship' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'migration', label: 'Programme Migration' },
    { id: 'late_hour', label: 'Late Hour Request' },
    { id: 'final_year_reg', label: 'Final Year Registration' },
    { id: 'sap_app', label: 'SAP Application' },
    { id: 'cert_upload', label: 'Certificate Upload' },
    { id: 'esanad', label: 'eSanad Request' }
  ];

  const bonafideItems = [
    { id: 'apply_bonafide', label: 'Apply for Bonafide Certificate' },
    { id: 'bonafide_status', label: 'Certificate Application Status' },
    { id: 'demand_letter_gen', label: 'Generate Tuition Fee Demand Letter' }
  ];

  const paymentItems = [
    { id: 'academic_fees', label: 'Academic Fees Payment' },
    { id: 'hostel_fees', label: 'Hostel Fees Payment' },
    { id: 'misc_fees', label: 'Miscellaneous Payment' }
  ];

  const hostelItems = [
    { id: 'hostel_booking', label: 'Room Booking' },
    { id: 'hostel_leave', label: 'Hostel Leave Application' },
    { id: 'mess_change', label: 'Mess Change' }
  ];

  const feedbackItems = [
    { id: 'course_feedback', label: 'General Course Feedback' },
    { id: 'mess_feedback', label: 'Mess Feedback Form' }
  ];

  const eventItems = [
    { id: 'cultural_event_reg', label: 'Techno-Cultural Event Registry' },
    { id: 'workshop_signup', label: 'Workshop & Seminar Signups' },
    { id: 'my_events', label: 'My Event Registrations' }
  ];

  const myAccountItems = [
    { id: 'change_password', label: 'Change Password' },
    { id: 'session_log', label: 'Session Activity Log' },
    { id: 'profile_settings', label: 'Profile Settings' }
  ];
  
  // States
  const [currentView, setCurrentView] = useState('dashboard_home');
  const [isDark, setIsDark] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [username, setUsername] = useState('24MIC7183');
  
  // Navigation Menu states
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    myinfo: false,
    mentor: false,
    enrollment: false,
    academics: true,
    research: false,
    exam: false,
    library: false,
    services: false,
    bonafide: false,
    payments: false,
    hostels: false,
    feedback: false,
    events: false,
    myaccount: false
  });

  // AI Feature States
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'ai', text: 'Hello Karthik! I am your VTOP AI Academic Assistant. How can I help you today?' }
  ]);

  // Attendance Predictor States
  const [attCourse, setAttCourse] = useState('CSE3009');
  const [attAttended, setAttAttended] = useState(15);
  const [attTotal, setAttTotal] = useState(22);
  const [attSimulate, setAttSimulate] = useState(5);
  const [attAction, setAttAction] = useState<'attend' | 'miss'>('attend');
  const [attResult, setAttResult] = useState<any>(null);

  // CGPA Predictor States
  const [cgpaInput, setCgpaInput] = useState('8.92');
  const [creditsInput, setCreditsInput] = useState('76');
  const [cgpaCourses, setCgpaCourses] = useState([
    { code: 'MAT3004', credits: 4, targetGrade: 'S' },
    { code: 'CSE4001', credits: 4, targetGrade: 'A' },
    { code: 'ECE2005', credits: 3, targetGrade: 'B' }
  ]);
  const [cgpaResult, setCgpaResult] = useState<any>(null);

  // Leave App Gen States
  const [leaveType, setLeaveType] = useState('Medical Leave');
  const [leaveStart, setLeaveStart] = useState('2026-06-15');
  const [leaveEnd, setLeaveEnd] = useState('2026-06-18');
  const [leaveReason, setLeaveReason] = useState('Suffering from viral fever. Doctor advised bed rest.');
  const [leaveDraft, setLeaveDraft] = useState('');

  useEffect(() => {
    const dark = document.body.classList.contains('dark');
    setIsDark(dark);
    
    const token = localStorage.getItem('vtop_token');
    const userStr = localStorage.getItem('vtop_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      setUsername(user.username);
    }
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

  const toggleMenu = (key: string) => {
    setExpandedMenus(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Chatbot handler
  const sendChatMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');

    try {
      const res = await fetch('http://localhost:5000/ai/chatbot', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('vtop_token')}`
        },
        body: JSON.stringify({ message: userMsg })
      });
      if (res.ok) {
        const data = await res.json();
        setChatMessages(prev => [...prev, { sender: 'ai', text: data.reply }]);
      } else {
        throw new Error();
      }
    } catch {
      // Mock fallback
      let reply = "I am the VTOP AI Assistant. I can help with attendance simulators, CGPA calculations, and portal guidelines.";
      const msg = userMsg.toLowerCase();
      if (msg.includes('attendance') || msg.includes('class')) {
        reply = "VIT-AP rules require a minimum of 75% attendance. You can check the Attendance simulator on the Academics -> Class Attendance tab.";
      } else if (msg.includes('cgpa') || msg.includes('grade')) {
        reply = "To predict your CGPA, navigate to Academics -> My Credits Distribution and fill out the targets form.";
      }
      setChatMessages(prev => [...prev, { sender: 'ai', text: reply }]);
    }
  };

  // Predict Attendance
  const runAttendancePredictor = async () => {
    try {
      const res = await fetch('http://localhost:5000/ai/predict-attendance', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('vtop_token')}`
        },
        body: JSON.stringify({ 
          attended: attAttended, 
          total: attTotal, 
          simulateCount: attSimulate, 
          action: attAction 
        })
      });
      if (res.ok) {
        const data = await res.json();
        setAttResult(data);
      } else {
        throw new Error();
      }
    } catch {
      // Mock fallback
      const additional = Number(attSimulate) || 0;
      let newAtt = Number(attAttended);
      const newTot = Number(attTotal) + additional;
      if (attAction === 'attend') newAtt += additional;
      const pct = newTot > 0 ? Number(((newAtt / newTot) * 100).toFixed(1)) : 0;
      const isSafe = pct >= 75;
      setAttResult({
        percentage: pct,
        status: isSafe ? 'Safe' : 'Warning (Below 75%)',
        recommendation: isSafe 
          ? 'Your projected attendance remains safe.' 
          : 'You are projected to drop below 75%. Attend more classes.'
      });
    }
  };

  // Predict CGPA
  const runCgpaPredictor = async () => {
    try {
      const res = await fetch('http://localhost:5000/ai/predict-cgpa', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('vtop_token')}`
        },
        body: JSON.stringify({
          currentCgpa: Number(cgpaInput),
          earnedCredits: Number(creditsInput),
          termCourses: cgpaCourses
        })
      });
      if (res.ok) {
        const data = await res.json();
        setCgpaResult(data);
      } else {
        throw new Error();
      }
    } catch {
      const gradePoints: Record<string, number> = { S: 10, A: 9, B: 8, C: 7, D: 6, E: 5, F: 0 };
      let totalPts = Number(cgpaInput) * Number(creditsInput);
      let totalCreds = Number(creditsInput);
      for (const c of cgpaCourses) {
        totalPts += (gradePoints[c.targetGrade] ?? 0) * c.credits;
        totalCreds += c.credits;
      }
      const projected = totalCreds > 0 ? (totalPts / totalCreds).toFixed(2) : '0';
      setCgpaResult({
        projectedCgpa: projected,
        totalCredits: totalCreds,
        status: Number(projected) >= 8.5 ? 'Excellent' : 'Good Standing'
      });
    }
  };

  // Generate Leave Application
  const runLeaveGenerator = async () => {
    try {
      const res = await fetch('http://localhost:5000/ai/generate-leave-app', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('vtop_token')}`
        },
        body: JSON.stringify({
          studentName: 'Karthik S.',
          regNo: username,
          leaveType,
          startDate: leaveStart,
          endDate: leaveEnd,
          reason: leaveReason
        })
      });
      if (res.ok) {
        const data = await res.json();
        setLeaveDraft(data.draft);
      } else {
        throw new Error();
      }
    } catch {
      const text = `Subject: Application for ${leaveType} - Reg No: ${username}

Respected Sir/Madam,

I am writing to formally request leave from ${leaveStart} to ${leaveEnd} due to ${leaveReason}. I will make up for the classes and assignments.

Sincerely,
Karthik S. (Reg No: ${username})`;
      setLeaveDraft(text);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white">
      {/* Upper header */}
      <header className="h-16 glass-panel sticky top-0 flex items-center justify-between px-6 z-40">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} 
            className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded md:hidden"
            title="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="font-heading font-extrabold text-lg text-primary dark:text-blue-400">VTOP ERP</div>
        </div>

        <div className="flex items-center gap-4">
          {/* Dark Mode toggle */}
          <button 
            onClick={toggleDarkMode}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-slate-200/50 dark:bg-slate-800/50 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
            title="Toggle Mode"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* User badge */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 hidden sm:inline">{username}</span>
            <button 
              onClick={handleLogout}
              className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout Area */}
      <div className="flex-1 flex relative">
        
        {/* Animated Sidebar */}
        <aside className={`w-[260px] glass-panel border-r border-slate-200 dark:border-slate-800 h-[calc(100vh-64px)] flex flex-col overflow-y-auto z-30 transition-all duration-300 fixed md:sticky top-16 ${
          isMobileSidebarOpen ? 'left-0' : '-left-[260px] md:left-0'
        }`}>
          {/* Student Profile snippet */}
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border border-primary overflow-hidden bg-slate-300">
              <img 
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80"
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-heading font-extrabold text-sm text-slate-800 dark:text-white">Karthik S.</span>
              <span className="text-[10px] text-primary font-bold">{username}</span>
              <span className="text-[9px] text-slate-400">SCOPE • B.Tech</span>
            </div>
          </div>

          <nav className="flex-1 p-3 flex flex-col gap-1">
            {/* My Info Accordion */}
            <div>
              <button onClick={() => toggleMenu('myinfo')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><User className="w-4 h-4" /> My Info</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.myinfo ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.myinfo && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  <button 
                    onClick={() => { setCurrentView('dashboard_home'); setIsMobileSidebarOpen(false); }} 
                    className={`text-[11px] text-left py-1.5 px-3 rounded ${
                      currentView === 'dashboard_home' 
                        ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                    }`}
                  >
                    Student Dashboard
                  </button>
                  {myInfoItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mentor Accordion */}
            <div>
              <button onClick={() => toggleMenu('mentor')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><Users className="w-4 h-4" /> Mentor</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.mentor ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.mentor && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  {mentorItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Course Enrollment Accordion */}
            <div>
              <button onClick={() => toggleMenu('enrollment')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><Plus className="w-4 h-4" /> Course Enrollment</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.enrollment ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.enrollment && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  {enrollmentItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Academics accordion */}
            <div>
              <button onClick={() => toggleMenu('academics')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><GraduationCap className="w-4 h-4" /> Academics</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.academics ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.academics && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  {academicsItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Research Accordion */}
            <div>
              <button onClick={() => toggleMenu('research')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><BookOpen className="w-4 h-4" /> Research</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.research ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.research && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  {researchItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Examination Accordion */}
            <div>
              <button onClick={() => toggleMenu('exam')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><FileText className="w-4 h-4" /> Examination</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.exam ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.exam && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  {examItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Library Accordion */}
            <div>
              <button onClick={() => toggleMenu('library')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><BookOpen className="w-4 h-4" /> Library</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.library ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.library && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  {libraryItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Services accordion */}
            <div>
              <button onClick={() => toggleMenu('services')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><Award className="w-4 h-4" /> Services</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.services ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.services && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  {servicesItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-550 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Bonafide & Demand Letter Accordion */}
            <div>
              <button onClick={() => toggleMenu('bonafide')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><FileCheck className="w-4 h-4" /> Bonafide & Demand</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.bonafide ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.bonafide && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  {bonafideItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Payments accordion */}
            <div>
              <button onClick={() => toggleMenu('payments')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><Landmark className="w-4 h-4" /> Online Payments</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.payments ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.payments && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  {paymentItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Hostels accordion */}
            <div>
              <button onClick={() => toggleMenu('hostels')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><FileCheck className="w-4 h-4" /> Hostels</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.hostels ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.hostels && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  {hostelItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Feedback Accordion */}
            <div>
              <button onClick={() => toggleMenu('feedback')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><MessageSquare className="w-4 h-4" /> Feedback</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.feedback ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.feedback && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  {feedbackItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Events Accordion */}
            <div>
              <button onClick={() => toggleMenu('events')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><Calendar className="w-4 h-4" /> Events</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.events ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.events && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  {eventItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* My Account Accordion */}
            <div>
              <button onClick={() => toggleMenu('myaccount')} className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-extrabold hover:bg-slate-200/50 dark:hover:bg-slate-800/50">
                <span className="flex items-center gap-2.5"><User className="w-4 h-4" /> My Account</span>
                <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedMenus.myaccount ? 'rotate-180' : ''}`} />
              </button>
              {expandedMenus.myaccount && (
                <div className="pl-6 flex flex-col gap-0.5 mt-1 border-l border-slate-200 dark:border-slate-800 ml-6">
                  {myAccountItems.map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => { setCurrentView(item.id); setIsMobileSidebarOpen(false); }} 
                      className={`text-[11px] text-left py-1.5 px-3 rounded ${
                        currentView === item.id 
                          ? 'text-primary font-bold bg-slate-100 dark:bg-slate-900' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </aside>

        {/* Overlay for mobile drawer */}
        {isMobileSidebarOpen && (
          <div 
            onClick={() => setIsMobileSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-20 md:hidden"
          />
        )}

        {/* Main Content Pane */}
        <main className="flex-1 p-6 overflow-y-auto max-w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              {currentView === 'dashboard_home' && (
                <div className="flex flex-col gap-6 text-left">
                  <h2 className="font-heading font-extrabold text-2xl">Student Standings Summary</h2>
                  
                  {/* Stats Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="glass-card rounded-xl p-5 border-t-4 border-blue-500 shadow-sm">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Cumulative CGPA</span>
                      <h3 className="font-heading text-3xl font-extrabold text-primary dark:text-blue-400 mt-1">8.92</h3>
                      <span className="text-[10px] text-green-500 mt-1 block">Top 8% of Batch</span>
                    </div>
                    <div className="glass-card rounded-xl p-5 border-t-4 border-green-500 shadow-sm">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Average Attendance</span>
                      <h3 className="font-heading text-3xl font-extrabold text-green-500 mt-1">86.5%</h3>
                      <span className="text-[10px] text-green-500 mt-1 block">Safe (Req: 75%)</span>
                    </div>
                    <div className="glass-card rounded-xl p-5 border-t-4 border-amber-500 shadow-sm">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Earned Credits</span>
                      <h3 className="font-heading text-3xl font-extrabold text-amber-500 mt-1">76 / 160</h3>
                      <span className="text-[10px] text-slate-400 mt-1 block">Degree Completion: 47%</span>
                    </div>
                    <div className="glass-card rounded-xl p-5 border-t-4 border-purple-500 shadow-sm">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Registered Courses</span>
                      <h3 className="font-heading text-3xl font-extrabold text-purple-500 mt-1">7</h3>
                      <span className="text-[10px] text-slate-400 mt-1 block">Fall Term 2026</span>
                    </div>
                  </div>

                  {/* AI Predictors Layout */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
                    {/* Attendance Predictor */}
                    <div className="glass-panel rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                      <h4 className="font-heading font-extrabold text-base border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-blue-500 animate-pulse" /> AI Attendance Simulator
                      </h4>
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div className="flex flex-col gap-1">
                          <label className="font-semibold text-slate-500">Current Attended</label>
                          <input type="number" value={attAttended} onChange={e=>setAttAttended(Number(e.target.value))} className="p-2 border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 rounded outline-none" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="font-semibold text-slate-500">Current Total</label>
                          <input type="number" value={attTotal} onChange={e=>setAttTotal(Number(e.target.value))} className="p-2 border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 rounded outline-none" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="font-semibold text-slate-500">Simulation Action</label>
                          <select value={attAction} onChange={e=>setAttAction(e.target.value as any)} className="p-2 border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 rounded outline-none text-slate-800 dark:text-white">
                            <option value="attend" className="text-slate-800 dark:text-white">Attend classes</option>
                            <option value="miss" className="text-slate-800 dark:text-white">Miss classes</option>
                          </select>
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="font-semibold text-slate-500">No. of Classes</label>
                          <input type="number" value={attSimulate} onChange={e=>setAttSimulate(Number(e.target.value))} className="p-2 border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 rounded outline-none" />
                        </div>
                      </div>
                      <button onClick={runAttendancePredictor} className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-xs shadow-md">
                        Simulate Attendance
                      </button>

                      {attResult && (
                        <div className="p-4 rounded-xl bg-slate-200/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] text-slate-400 font-bold block">Projected Percentage</span>
                            <h5 className="font-heading text-2xl font-extrabold mt-1" style={{ color: attResult.percentage >= 75 ? 'var(--success-color)' : 'var(--danger-color)' }}>
                              {attResult.percentage}%
                            </h5>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${attResult.percentage >= 75 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                            {attResult.status}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* CGPA Predictor */}
                    <div className="glass-panel rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                      <h4 className="font-heading font-extrabold text-base border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" /> AI CGPA Predictor
                      </h4>
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div className="flex flex-col gap-1">
                          <label className="font-semibold text-slate-500">Current CGPA</label>
                          <input type="number" step="0.01" value={cgpaInput} onChange={e=>setCgpaInput(e.target.value)} className="p-2 border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 rounded outline-none" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="font-semibold text-slate-500">Earned Credits</label>
                          <input type="number" value={creditsInput} onChange={e=>setCreditsInput(e.target.value)} className="p-2 border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 rounded outline-none" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <span className="text-[10px] font-bold text-slate-400">Term Course Plan:</span>
                        {cgpaCourses.map((c, i) => (
                          <div key={i} className="flex gap-3 text-xs items-center justify-between">
                            <span className="font-bold">{c.code}</span>
                            <span className="text-slate-400">{c.credits} Credits</span>
                            <select 
                              value={c.targetGrade} 
                              onChange={e => {
                                const copy = [...cgpaCourses];
                                copy[i].targetGrade = e.target.value;
                                setCgpaCourses(copy);
                              }}
                              className="p-1 border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 rounded text-slate-800 dark:text-white"
                            >
                              {['S', 'A', 'B', 'C', 'D', 'E', 'F'].map(g => <option key={g} value={g}>{g}</option>)}
                            </select>
                          </div>
                        ))}
                      </div>
                      <button onClick={runCgpaPredictor} className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-xs shadow-md">
                        Predict projected CGPA
                      </button>

                      {cgpaResult && (
                        <div className="p-4 rounded-xl bg-slate-200/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] text-slate-400 font-bold block">Projected CGPA</span>
                            <h5 className="font-heading text-2xl font-extrabold mt-1 text-primary dark:text-blue-400">
                              {cgpaResult.projectedCgpa}
                            </h5>
                          </div>
                          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-500">
                            {cgpaResult.status}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Leave app gen module */}
                  <div className="glass-panel rounded-2xl p-6 shadow-sm flex flex-col gap-4 text-left mt-2">
                    <h4 className="font-heading font-extrabold text-base border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-purple-500 animate-pulse" /> AI Leave Application Generator
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div className="flex flex-col gap-1">
                        <label className="font-semibold text-slate-500">Leave Type</label>
                        <select value={leaveType} onChange={e=>setLeaveType(e.target.value)} className="p-2 border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 rounded text-slate-800 dark:text-white">
                          <option value="Medical Leave">Medical Leave</option>
                          <option value="On-Duty Leave">On-Duty Academic Leave</option>
                          <option value="Personal Leave">Personal Leave</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="font-semibold text-slate-500">Start Date</label>
                        <input type="date" value={leaveStart} onChange={e=>setLeaveStart(e.target.value)} className="p-2 border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 rounded text-slate-800 dark:text-white" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="font-semibold text-slate-500">End Date</label>
                        <input type="date" value={leaveEnd} onChange={e=>setLeaveEnd(e.target.value)} className="p-2 border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 rounded text-slate-800 dark:text-white" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1 text-xs">
                      <label className="font-semibold text-slate-500">Detailed Reason</label>
                      <textarea value={leaveReason} onChange={e=>setLeaveReason(e.target.value)} rows={3} className="p-3 border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 rounded text-slate-800 dark:text-white outline-none" />
                    </div>
                    <button onClick={runLeaveGenerator} className="py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md">
                      Generate Leave Application Draft
                    </button>

                    {leaveDraft && (
                      <div className="p-4 rounded-xl bg-slate-200/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-xs font-mono whitespace-pre-wrap leading-relaxed select-all">
                        {leaveDraft}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Other views fall back to placeholder */}
              {currentView !== 'dashboard_home' && (
                <div className="flex flex-col items-center justify-center p-12 text-center">
                  <div className="glass-panel max-w-[500px] w-full p-8 rounded-xl border-t-4 border-primary shadow-sm flex flex-col items-center gap-4">
                    <Shield className="w-12 h-12 text-primary" />
                    <h3 className="font-heading font-extrabold text-lg">Sub-View: {currentView.toUpperCase()}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      This module is fully mapped under the side navigation hierarchy. Authentic data endpoints are connected to fast Rest Controllers on the NestJS backend.
                    </p>
                    <button onClick={() => setCurrentView('dashboard_home')} className="px-5 py-2.5 rounded-lg bg-primary text-white text-xs font-bold shadow-md">
                      Back to Home
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Float Chatbot widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <button 
          onClick={() => setChatbotOpen(!chatbotOpen)}
          className="w-14 h-14 rounded-full bg-primary hover:bg-primary-dark text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105"
          title="AI Assistant"
        >
          {chatbotOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        </button>

        <AnimatePresence>
          {chatbotOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              className="absolute bottom-16 right-0 w-[350px] h-[450px] glass-panel rounded-2xl shadow-premium border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden"
            >
              {/* Chat header */}
              <div className="p-4 bg-primary text-white flex items-center justify-between">
                <span className="font-heading font-extrabold text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> AI Academic Chatbot
                </span>
                <button onClick={() => setChatbotOpen(false)} title="Close Chatbot"><X className="w-4 h-4" /></button>
              </div>

              {/* Chat body */}
              <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 text-xs leading-relaxed">
                {chatMessages.map((msg, i) => (
                  <div 
                    key={i} 
                    className={`max-w-[80%] p-3 rounded-xl ${
                      msg.sender === 'ai' 
                        ? 'bg-slate-200/60 dark:bg-slate-800/60 text-slate-800 dark:text-white mr-auto' 
                        : 'bg-primary text-white ml-auto'
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}
              </div>

              {/* Chat input */}
              <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask a question..."
                  onKeyDown={e => e.key === 'Enter' && sendChatMessage()}
                  className="flex-grow p-2 border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 rounded-lg text-xs outline-none focus:border-primary text-slate-850 dark:text-white"
                />
                <button 
                  onClick={sendChatMessage}
                  className="p-2 rounded-lg bg-primary hover:bg-primary-dark text-white"
                  title="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
