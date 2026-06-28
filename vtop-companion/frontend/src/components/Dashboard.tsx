import React, { useState, useEffect } from "react";
import { API_URL } from "../App";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, ReferenceLine
} from "recharts";

interface DashboardProps {
  token: string;
  username: string;
  onLogout: () => void;
  toggleTheme: () => void;
  theme: string;
}

interface SubjectAttendance {
  code: string;
  title: string;
  type: string;
  attended: number;
  total: number;
  percentage: number;
  slots: string[];
}

interface TimetableSlot {
  day: string;
  slot: string;
  time: string;
  subject_code: string;
  subject_title: string;
  room: string;
}

interface ExamScheduleItem {
  subject_code: string;
  subject_title: string;
  date: string;
  time: string;
  room: string;
  session: string;
}

interface GPAInfo {
  semester: string;
  gpa: number;
  credits: number;
}

interface MarksDetail {
  subject_code: string;
  subject_title: string;
  component: string;
  max_marks: number;
  scored_marks: number;
  weightage?: number;
}

interface PerformanceResponse {
  cgpa: number;
  total_credits: number;
  gpa_history: GPAInfo[];
  marks_distribution: MarksDetail[];
}

interface StudentProfile {
  name: string;
  reg_no: string;
  branch: string;
  school: string;
  mentor_name: string;
  mentor_email?: string;
}

interface UserPreferences {
  theme: string;
  target_cgpa: number;
  attendance_threshold: number;
  notifications_enabled: boolean;
}

interface DashboardData {
  profile: StudentProfile;
  attendance: {
    subjects: SubjectAttendance[];
    overall_percentage: number;
  };
  timetable: TimetableSlot[];
  exams: ExamScheduleItem[];
  performance: PerformanceResponse;
  preferences: UserPreferences;
}

const Dashboard: React.FC<DashboardProps> = ({ token, onLogout }) => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"attendance" | "timetable" | "marks" | "preferences">("attendance");
  const [selectedDay, setSelectedDay] = useState<string>("Monday");
  
  // Local edit states for preferences
  const [targetCgpa, setTargetCgpa] = useState<number>(8.5);
  const [attendanceThreshold, setAttendanceThreshold] = useState<number>(75);
  const [notifsEnabled, setNotifsEnabled] = useState<boolean>(true);
  const [savingPrefs, setSavingPrefs] = useState(false);

  // Time state for countdown
  const [currentTime, setCurrentTime] = useState<number>(Date.now());

  useEffect(() => {
    fetchDashboard();
    // Start interval to update countdown timer every minute
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/student/dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to load dashboard data.");
      }

      const resData: DashboardData = await response.json();
      setData(resData);
      setTargetCgpa(resData.preferences.target_cgpa);
      setAttendanceThreshold(resData.preferences.attendance_threshold);
      setNotifsEnabled(resData.preferences.notifications_enabled);
    } catch (err: any) {
      setError(err.message || "An error occurred while fetching dashboard.");
      if (err.message?.includes("Invalid token") || err.message?.includes("unauthorized")) {
        onLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPrefs(true);
    try {
      const response = await fetch(`${API_URL}/student/preferences`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          target_cgpa: targetCgpa,
          attendance_threshold: attendanceThreshold,
          notifications_enabled: notifsEnabled,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save settings.");
      }

      const updatedPrefs = await response.json();
      if (data) {
        setData({
          ...data,
          preferences: updatedPrefs,
        });
      }
      alert("Preferences saved successfully!");
    } catch (err: any) {
      alert(err.message || "Failed to update preferences.");
    } finally {
      setSavingPrefs(false);
    }
  };

  // Math helper for class limits to maintain threshold
  const calculateAttendanceBuffer = (attended: number, total: number) => {
    if (total === 0) return { status: "on-track", value: 0, text: "No classes held" };
    const current = (attended / total) * 100;
    
    if (current >= attendanceThreshold) {
      // Find how many classes can be missed: attended / (total + x) >= threshold / 100
      const maxMissable = Math.floor((attended * 100) / attendanceThreshold) - total;
      return {
        status: "on-track",
        value: maxMissable,
        text: maxMissable > 0 
          ? `You can miss ${maxMissable} class${maxMissable > 1 ? "es" : ""} safely.` 
          : "Borderline! You cannot miss any classes."
      };
    } else {
      // Find how many classes must be attended: (attended + y) / (total + y) >= threshold / 100
      const needed = Math.ceil((attendanceThreshold * total - 100 * attended) / (100 - attendanceThreshold));
      return {
        status: "warning",
        value: needed,
        text: `You must attend next ${needed} class${needed > 1 ? "es" : ""} to reach ${attendanceThreshold}%.`
      };
    }
  };

  // Countdown Helper
  const getExamCountdown = (examDateStr: string) => {
    // Expected format: YYYY-MM-DD
    const examDate = new Date(examDateStr);
    const difference = examDate.getTime() - currentTime;

    if (difference <= 0) {
      return "Exam Ongoing / Ended";
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) {
      return `${days}d ${hours}h remaining`;
    }
    return `${hours}h remaining`;
  };

  // Trigger exports
  const triggerPdfExport = () => {
    window.open(`${API_URL}/export/pdf?token=${token}`, "_blank");
  };

  const triggerExcelExport = () => {
    window.open(`${API_URL}/export/excel?token=${token}`, "_blank");
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <svg className="animate-spin h-10 w-10 text-blue-500" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <p className="text-slate-500 dark:text-slate-400 font-semibold animate-pulse">
          Loading student dashboard...
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="glass-panel max-w-xl mx-auto rounded-3xl p-8 text-center space-y-6">
        <div className="h-14 w-14 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-red-500">
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold">Failed to load VTOP Data</h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          {error || "We encountered an error loading your details."}
        </p>
        <button
          onClick={fetchDashboard}
          className="px-6 py-2.5 bg-gradient-vtop text-white font-bold rounded-xl shadow-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Derived low attendance alerts for banner
  const lowAttendanceSubjects = data.attendance.subjects.filter(
    (s) => s.percentage < attendanceThreshold
  );

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Student Profile Card Header */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left z-10">
          <div className="h-20 w-20 rounded-2xl bg-gradient-vtop flex items-center justify-center text-white text-3xl font-extrabold shadow-lg shadow-blue-500/20">
            {data.profile.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              {data.profile.name}
            </h2>
            <p className="text-blue-600 dark:text-blue-400 font-bold text-sm tracking-wider mt-1 uppercase">
              {data.profile.reg_no}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-lg font-medium leading-relaxed">
              {data.profile.branch}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-semibold">
              {data.profile.school}
            </p>
          </div>
        </div>

        <div className="flex flex-col space-y-2 text-right self-stretch md:self-auto justify-end border-t border-slate-200/50 dark:border-slate-800/40 pt-4 md:pt-0 md:border-none">
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
            Mentor: <span className="text-slate-700 dark:text-slate-350">{data.profile.mentor_name}</span>
          </p>
          {data.profile.mentor_email && (
            <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              Email: <span className="text-blue-500 hover:underline">{data.profile.mentor_email}</span>
            </p>
          )}
          <div className="mt-4 md:mt-2 text-xs text-slate-400 flex items-center justify-center md:justify-end gap-1 font-medium">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            Cached: {new Date(data.timetable[0] ? Date.now() : Date.now()).toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* low attendance warnings banner */}
      {notifsEnabled && lowAttendanceSubjects.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-400 text-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <svg className="h-6 w-6 text-amber-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <p className="font-bold">Low Attendance Alert</p>
              <p className="text-xs mt-0.5 leading-relaxed">
                You have {lowAttendanceSubjects.length} subject(s) below the {attendanceThreshold}% threshold.
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab("attendance")}
            className="px-4 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-xl text-xs font-bold transition-all text-amber-700 dark:text-amber-300"
          >
            Review Warnings
          </button>
        </div>
      )}

      {/* Tabs Switcher Navigation */}
      <div className="flex border-b border-slate-200 dark:border-slate-800/80 overflow-x-auto pb-px scrollbar-none">
        {(["attendance", "timetable", "marks", "preferences"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3.5 border-b-2 font-bold text-sm capitalize whitespace-nowrap transition-all duration-200 ${
              activeTab === tab
                ? "border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-500/5"
                : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* TAB CONTENT: ATTENDANCE */}
      {activeTab === "attendance" && (
        <div className="space-y-8">
          {/* Dashboard Summary Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Overall Attendance
              </span>
              <div className="flex items-baseline space-x-2 mt-4">
                <span className="text-4xl font-extrabold tracking-tight">
                  {data.attendance.overall_percentage}%
                </span>
                <span className="text-xs font-bold text-green-500 bg-green-500/10 px-2 py-0.5 rounded-md">
                  Target: {attendanceThreshold}%
                </span>
              </div>
              <p className="text-xs text-slate-450 dark:text-slate-500 mt-4 leading-relaxed font-semibold">
                Average across all registered modules for the current semester.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Current CGPA
              </span>
              <div className="flex items-baseline space-x-2 mt-4">
                <span className="text-4xl font-extrabold tracking-tight">
                  {data.performance.cgpa}
                </span>
                <span className="text-xs font-bold text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded-md">
                  Goal: {targetCgpa}
                </span>
              </div>
              <p className="text-xs text-slate-450 dark:text-slate-500 mt-4 leading-relaxed font-semibold">
                Cumulative Grade Point Average across {data.performance.total_credits} credits.
              </p>
            </div>

            {/* GPA target calculator widget */}
            <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                CGPA Estimator / Target Planner
              </span>
              <div className="mt-4 flex items-center space-x-4">
                <div className="flex-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                    Next Semester Target GPA
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    placeholder="9.0"
                    onChange={(e) => {
                      const tgpa = parseFloat(e.target.value) || 0;
                      const nextCgpa = ((data.performance.cgpa * data.performance.total_credits) + (tgpa * 20)) / (data.performance.total_credits + 20);
                      const displayCgpa = document.getElementById("estimatedCgpa");
                      if (displayCgpa) displayCgpa.innerText = nextCgpa.toFixed(2);
                    }}
                    className="w-full mt-1.5 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 outline-none text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block text-right">
                    Estimated CGPA
                  </label>
                  <span id="estimatedCgpa" className="text-2xl font-extrabold text-blue-500 block text-right mt-2">
                    {data.performance.cgpa}
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-450 dark:text-slate-500 mt-4 leading-relaxed font-semibold">
                Estimates based on an average 20-credits course load layout.
              </p>
            </div>
          </div>

          {/* Export Report Section */}
          <div className="flex justify-between items-center bg-blue-500/5 border border-blue-500/10 p-6 rounded-3xl">
            <div>
              <h3 className="font-bold text-lg">Academic Exporters</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-semibold">
                Download reports formatted for office and physical presentation.
              </p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={triggerPdfExport}
                className="flex items-center space-x-2 px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-xs font-bold shadow-lg transition-all"
              >
                <span>Export PDF</span>
              </button>
              <button
                onClick={triggerExcelExport}
                className="flex items-center space-x-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-bold shadow-lg transition-all"
              >
                <span>Export Excel</span>
              </button>
            </div>
          </div>

          {/* Subject Attendance Cards */}
          <div>
            <h3 className="text-xl font-bold tracking-tight mb-6">Registered Course Sheets</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.attendance.subjects.map((subject) => {
                const buffer = calculateAttendanceBuffer(subject.attended, subject.total);
                const isLow = subject.percentage < attendanceThreshold;

                return (
                  <div
                    key={subject.code}
                    className="glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col justify-between border-l-4"
                    style={{
                      borderLeftColor: isLow 
                        ? (subject.percentage >= attendanceThreshold - 5 ? "#d97706" : "#ef4444") 
                        : "#22c55e"
                    }}
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-slate-450 dark:text-slate-500 tracking-widest uppercase">
                            {subject.code} • {subject.type}
                          </span>
                          <h4 className="font-bold text-base mt-1 line-clamp-1">
                            {subject.title}
                          </h4>
                        </div>
                        <span className={`text-sm font-extrabold px-3 py-1 rounded-xl ${
                          isLow 
                            ? (subject.percentage >= attendanceThreshold - 5 ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" : "bg-red-500/10 text-red-600 dark:text-red-400")
                            : "bg-green-500/10 text-green-600 dark:text-green-400"
                        }`}>
                          {subject.percentage}%
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full mt-6 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            isLow 
                              ? (subject.percentage >= attendanceThreshold - 5 ? "bg-amber-500" : "bg-red-500") 
                              : "bg-green-500"
                          }`}
                          style={{ width: `${subject.percentage}%` }}
                        ></div>
                      </div>

                      <div className="flex justify-between items-center text-xs mt-3 text-slate-500 dark:text-slate-400 font-semibold">
                        <span>Attended: {subject.attended} / {subject.total}</span>
                        <span>Slots: {subject.slots.join(", ") || "N/A"}</span>
                      </div>
                    </div>

                    <div className={`mt-6 p-3 rounded-2xl text-xs font-bold border ${
                      buffer.status === "warning"
                        ? "bg-red-500/5 border-red-500/10 text-red-600 dark:text-red-450"
                        : "bg-green-500/5 border-green-500/10 text-green-600 dark:text-green-450"
                    }`}>
                      {buffer.text}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Charts & Analytics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-bold text-lg mb-6">Subject Attendance Analytics</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.attendance.subjects}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                    <XAxis dataKey="code" stroke="#64748b" fontSize={10} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={10} tickLine={false} domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: 8 }}
                      labelStyle={{ color: "#fff", fontWeight: "bold" }}
                    />
                    <Legend />
                    <Bar dataKey="percentage" name="Attendance %" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    <ReferenceLine y={attendanceThreshold} stroke="#ef4444" strokeDasharray="3 3" label={{ value: `Required (${attendanceThreshold}%)`, fill: '#ef4444', fontSize: 10, position: 'top' }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-bold text-lg mb-6">GPA Performance Trend</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.performance.gpa_history}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                    <XAxis dataKey="semester" stroke="#64748b" fontSize={10} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={10} tickLine={false} domain={[0, 10]} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: 8 }}
                      labelStyle={{ color: "#fff", fontWeight: "bold" }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="gpa" name="GPA" stroke="#818cf8" strokeWidth={3} activeDot={{ r: 8 }} />
                    <ReferenceLine y={data.performance.cgpa} stroke="#10b981" strokeDasharray="3 3" label={{ value: `Current CGPA (${data.performance.cgpa})`, fill: '#10b981', fontSize: 10, position: 'top' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: TIMETABLE */}
      {activeTab === "timetable" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Day selection and agenda list */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-bold tracking-tight">Academic Daily Schedule</h3>
            
            {/* Day filters */}
            <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none">
              {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 border whitespace-nowrap ${
                    selectedDay === day
                      ? "bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/25"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>

            {/* Time Slots Agenda */}
            <div className="space-y-4">
              {data.timetable.filter((t) => t.day === selectedDay).length > 0 ? (
                data.timetable
                  .filter((t) => t.day === selectedDay)
                  .map((slot, idx) => (
                    <div
                      key={idx}
                      className="glass-panel rounded-3xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="h-12 w-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm flex-shrink-0">
                          {slot.slot}
                        </div>
                        <div>
                          <h4 className="font-bold text-base text-slate-800 dark:text-slate-200 leading-snug">
                            {slot.subject_title}
                          </h4>
                          <p className="text-xs font-semibold text-slate-450 dark:text-slate-500 mt-1 uppercase tracking-wider">
                            {slot.subject_code} • {slot.room}
                          </p>
                        </div>
                      </div>

                      <div className="text-right text-xs font-bold text-slate-600 dark:text-slate-350 bg-slate-100 dark:bg-slate-900 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
                        {slot.time}
                      </div>
                    </div>
                  ))
              ) : (
                <div className="glass-panel rounded-3xl p-12 text-center text-slate-500 dark:text-slate-400">
                  <svg className="h-10 w-10 mx-auto stroke-current opacity-40 mb-3" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="font-bold text-sm">No classes scheduled for {selectedDay}</p>
                </div>
              )}
            </div>
          </div>

          {/* Exam Countdown Widget */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold tracking-tight">Exam Countdown</h3>
            <div className="space-y-4">
              {data.exams.length > 0 ? (
                 data.exams.map((exam, idx) => {
                  const countdown = getExamCountdown(exam.date);
                  const isSoon = countdown.includes("d") && parseInt(countdown.split("d")[0]) <= 7;

                  return (
                    <div
                      key={idx}
                      className={`glass-panel rounded-3xl p-6 flex flex-col justify-between border-t-4 ${
                        isSoon ? "border-amber-500" : "border-slate-250 dark:border-slate-800"
                      }`}
                    >
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <span className="text-[10px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest">
                            {exam.subject_code} • {exam.session}
                          </span>
                          <span className="text-xs font-bold text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-md">
                            {exam.room}
                          </span>
                        </div>
                        <h4 className="font-bold text-base mt-2 line-clamp-1">
                          {exam.subject_title}
                        </h4>
                        <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 font-semibold mt-4">
                          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {new Date(exam.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} @ {exam.time}
                        </div>
                      </div>

                      <div className={`mt-6 text-xs font-extrabold text-center py-2.5 rounded-2xl border ${
                        isSoon 
                          ? "bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400" 
                          : "bg-blue-500/5 border-blue-500/10 text-blue-600 dark:text-blue-400"
                      }`}>
                        {countdown}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="glass-panel rounded-3xl p-12 text-center text-slate-500 dark:text-slate-400">
                  <svg className="h-10 w-10 mx-auto stroke-current opacity-40 mb-3" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="font-bold text-sm">No upcoming exams found.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: MARKS */}
      {activeTab === "marks" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold tracking-tight">Gradebook & Components</h3>
            <button
              onClick={triggerExcelExport}
              className="flex items-center space-x-2 px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl text-xs font-bold transition-all"
            >
              <span>Download Excel Ledger</span>
            </button>
          </div>

          <div className="glass-panel rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs uppercase font-bold text-slate-400">
                    <th className="px-6 py-4">Subject</th>
                    <th className="px-6 py-4">Component</th>
                    <th className="px-6 py-4 text-center">Score</th>
                    <th className="px-6 py-4 text-center">Max Marks</th>
                    <th className="px-6 py-4 text-center">Weightage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 text-sm font-semibold">
                  {data.performance.marks_distribution.map((mark, idx) => (
                    <tr key={idx} className="hover:bg-slate-100/50 dark:hover:bg-slate-900/20">
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-slate-800 dark:text-slate-200 font-bold">{mark.subject_title}</p>
                          <p className="text-xs text-slate-450 dark:text-slate-500 mt-0.5">{mark.subject_code}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                        {mark.component}
                      </td>
                      <td className="px-6 py-4 text-center text-blue-600 dark:text-blue-400 font-extrabold text-base">
                        {mark.scored_marks}
                      </td>
                      <td className="px-6 py-4 text-center text-slate-550 dark:text-slate-400">
                        {mark.max_marks}
                      </td>
                      <td className="px-6 py-4 text-center text-slate-450 dark:text-slate-500">
                        {mark.weightage ? `${mark.weightage}%` : "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: PREFERENCES */}
      {activeTab === "preferences" && (
        <div className="max-w-xl">
          <div className="glass-panel rounded-3xl p-6 md:p-8">
            <h3 className="text-xl font-bold tracking-tight mb-6">User Preferences & Thresholds</h3>
            
            <form onSubmit={handleUpdatePreferences} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest mb-2">
                  Target CGPA
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0.0"
                  max="10.0"
                  value={targetCgpa}
                  onChange={(e) => setTargetCgpa(parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-blue-500 dark:focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all font-semibold"
                />
                <p className="text-xs text-slate-450 dark:text-slate-500 mt-2 font-medium">
                  Used inside the estimator widget to plan target GPA benchmarks.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest mb-2">
                  Attendance Warning Threshold (%)
                </label>
                <input
                  type="number"
                  min="50"
                  max="100"
                  value={attendanceThreshold}
                  onChange={(e) => setAttendanceThreshold(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-blue-500 dark:focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-900 dark:text-white transition-all font-semibold"
                />
                <p className="text-xs text-slate-450 dark:text-slate-500 mt-2 font-medium">
                  Calculates minimum attendances, missable limits, and triggers warnings (Default is 75%).
                </p>
              </div>

              <div className="flex items-center justify-between py-2 border-t border-slate-200/50 dark:border-slate-800/40">
                <div>
                  <label className="text-sm font-bold text-slate-800 dark:text-slate-250">
                    Dashboard Notifications
                  </label>
                  <p className="text-xs text-slate-450 dark:text-slate-500 mt-1 font-medium">
                    Display low attendance alerts and exam warnings at the top of the dashboard.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={notifsEnabled}
                  onChange={(e) => setNotifsEnabled(e.target.checked)}
                  className="h-5 w-5 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-vtop hover:opacity-95 text-white font-bold rounded-2xl shadow-lg transition-all"
                disabled={savingPrefs}
              >
                {savingPrefs ? "Saving Changes..." : "Save Configuration"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
