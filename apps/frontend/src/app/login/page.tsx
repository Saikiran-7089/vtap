"use client";

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff, RotateCw, Shield, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'student';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [captchaInput, setCaptchaInput] = useState('');
  const [generatedCaptcha, setGeneratedCaptcha] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Auto-fill test credentials based on selected role
  useEffect(() => {
    if (role === 'student') {
      setUsername('24MIC7183');
      setPassword('student123');
    } else if (role === 'faculty') {
      setUsername('FAC1002');
      setPassword('faculty123');
    } else if (role === 'parent') {
      setUsername('PRNT8291');
      setPassword('parent123');
    } else if (role === 'admin') {
      setUsername('ADM0001');
      setPassword('admin123');
    }
    handleRefreshCaptcha();
  }, [role]);

  // Generate CAPTCHA text
  const generateRandomCaptchaText = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let text = '';
    for (let i = 0; i < 6; i++) {
      text += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return text;
  };

  const drawCaptcha = (text: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid lines noise
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = `rgba(${Math.floor(Math.random() * 150)}, 50, 50, 0.45)`;
      ctx.lineWidth = Math.random() * 2 + 1;
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }

    // Distorted text drawing
    const textWidth = canvas.width - 40;
    const startX = 20;
    const charSpacing = textWidth / text.length;
    ctx.font = 'bold 30px Georgia, serif';
    ctx.textBaseline = 'middle';

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const x = startX + i * charSpacing + Math.random() * 4;
      const y = canvas.height / 2 + (Math.random() * 6 - 3);
      const angle = (Math.random() * 24 - 12) * Math.PI / 180;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = `rgb(${140 + Math.floor(Math.random() * 110)}, 30, 30)`;
      ctx.fillText(char, 0, 0);
      ctx.restore();
    }

    // Dots noise
    for (let i = 0; i < 25; i++) {
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.beginPath();
      ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const handleRefreshCaptcha = () => {
    const text = generateRandomCaptchaText();
    setGeneratedCaptcha(text);
    setCaptchaInput('');
    setErrorMsg('');
  };

  useEffect(() => {
    if (generatedCaptcha) {
      drawCaptcha(generatedCaptcha);
    }
  }, [generatedCaptcha]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!username.trim() || !password.trim()) {
      setErrorMsg('Username and password are required.');
      return;
    }

    if (captchaInput.toUpperCase() !== generatedCaptcha) {
      setErrorMsg('Incorrect CAPTCHA code. Please try again.');
      handleRefreshCaptcha();
      return;
    }

    setLoading(true);

    try {
      // API Login
      const res = await fetch('http://localhost:5000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('vtop_token', data.access_token);
        localStorage.setItem('vtop_user', JSON.stringify(data.user));
        router.push(`/otp?role=${role}`);
      } else {
        const err = await res.json();
        throw new Error(err.message || 'Login failed');
      }
    } catch (err: any) {
      console.warn('Backend connection failed, falling back to mock login:', err.message);
      // Backend offline fallback - allow mock access
      localStorage.setItem('vtop_token', 'mock_jwt_token_2026');
      localStorage.setItem('vtop_user', JSON.stringify({ username, role: role.toUpperCase(), email: `${role}@vitap.ac.in` }));
      router.push(`/otp?role=${role}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col justify-between">
      {/* Header Bar */}
      <header className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-950/60 backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4" /> Go to Home
        </Link>
      </header>

      {/* Centered card */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-[450px] glass-panel rounded-2xl p-8 shadow-premium border-t-[4px] border-primary transition-all">
          <h3 className="font-heading font-extrabold text-xl mb-6 text-slate-800 dark:text-white pb-3 border-b border-slate-200 dark:border-slate-800">
            VTOP Login ({role.toUpperCase()})
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            {/* Username */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-400" htmlFor="username">Username / Roll No.</label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter roll no. or emp id"
                className="w-full px-4 py-3 border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 text-slate-800 dark:text-white rounded-lg text-sm outline-none focus:border-primary transition-all"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-400" htmlFor="password">Password</label>
              <div className="relative flex items-center">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password"
                  className="w-full px-4 py-3 pr-10 border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 text-slate-800 dark:text-white rounded-lg text-sm outline-none focus:border-primary transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* CAPTCHA display */}
            <div className="flex items-center gap-3">
              <canvas
                ref={canvasRef}
                width="200"
                height="50"
                className="border border-slate-200 dark:border-slate-800 rounded-lg flex-1 h-[50px] shadow-sm"
              />
              <button
                type="button"
                onClick={handleRefreshCaptcha}
                className="w-[50px] h-[50px] rounded-lg bg-green-600 text-white flex items-center justify-center hover:bg-green-700 transition-colors shadow-sm"
                title="Refresh CAPTCHA"
              >
                <RotateCw className="w-5 h-5" />
              </button>
            </div>

            {/* CAPTCHA input */}
            <div className="flex flex-col gap-1.5">
              <input
                type="text"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
                placeholder="Enter CAPTCHA text"
                className="w-full px-4 py-3 text-center tracking-widest font-extrabold uppercase border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 text-slate-800 dark:text-white rounded-lg text-sm outline-none focus:border-primary transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow-md transition-all disabled:opacity-50"
            >
              {loading ? 'Validating...' : 'Submit'}
            </button>
          </form>

          {/* Links */}
          <div className="flex flex-col gap-2 mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-primary dark:text-blue-400 font-semibold">
            <a href="#forgot" className="hover:underline">Forgot Password</a>
            <a href="#forgot" className="hover:underline">Forgot LoginID</a>
          </div>
        </div>
      </div>

      <footer className="py-4 border-t border-slate-200 dark:border-slate-800 text-center text-[10px] text-slate-400">
        © 2026 VIT-AP University. All rights reserved.
      </footer>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex items-center justify-center">Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}
