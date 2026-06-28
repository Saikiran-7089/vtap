"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Shield, Key, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

function OtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'student';

  const [otp, setOtp] = useState('');
  const [timeLeft, setTimeLeft] = useState(180);
  const [errorMsg, setErrorMsg] = useState('');
  const targetOtp = '123456';

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (otp !== targetOtp) {
      setErrorMsg('Invalid OTP. Please enter 123456 to demo verification.');
      return;
    }

    // Success - redirect to respective dashboard
    router.push(`/dashboard/${role}`);
  };

  const handleResend = () => {
    if (timeLeft > 0) return;
    setTimeLeft(180);
    setErrorMsg('A new OTP has been sent to your email.');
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
        <div className="w-full max-w-[480px] glass-panel rounded-2xl p-8 shadow-premium border-t-[4px] border-primary transition-all">
          <h3 className="font-heading font-extrabold text-xl mb-4 text-slate-800 dark:text-white pb-3 border-b border-slate-200 dark:border-slate-800">
            VTOP Verification
          </h3>

          {/* Alert Callout */}
          <div className="mb-5 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 text-xs flex items-start gap-3">
            <Shield className="w-5 h-5 flex-shrink-0 text-amber-500 mt-0.5" />
            <p className="leading-relaxed">
              An OTP has been sent to your registered email address. Valid for <strong>3 minutes</strong>.
            </p>
          </div>

          <form onSubmit={handleVerify} className="flex flex-col gap-5">
            {errorMsg && (
              <div className={`p-3 rounded-lg text-xs font-semibold ${
                errorMsg.includes('Invalid') 
                  ? 'bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400' 
                  : 'bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400'
              }`}>
                {errorMsg}
              </div>
            )}

            {/* OTP Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-400" htmlFor="otp">Enter Verification Code</label>
              <div className="relative flex items-center">
                <input
                  id="otp"
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP (Demo: 123456)"
                  className="w-full px-4 py-3 text-center tracking-[8px] font-extrabold border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 text-slate-800 dark:text-white rounded-lg text-lg outline-none focus:border-primary transition-all"
                />
                <Key className="absolute right-3 w-5 h-5 text-slate-400" />
              </div>
            </div>

            <div className="flex items-center justify-between mt-2">
              {timeLeft > 0 ? (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Resend OTP in <strong className="text-slate-700 dark:text-slate-300">{timeLeft}s</strong>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-xs font-bold text-primary dark:text-blue-400 hover:underline"
                >
                  Resend OTP code
                </button>
              )}

              <button
                type="submit"
                className="py-2.5 px-6 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-xs shadow-md transition-all"
              >
                Verify Code
              </button>
            </div>
          </form>

          <p className="text-[11px] text-red-500 dark:text-red-400 text-center font-bold mt-6 leading-relaxed">
            Additional security step required. OTP sent to your registered email ID.
          </p>
        </div>
      </div>

      <footer className="py-4 border-t border-slate-200 dark:border-slate-800 text-center text-[10px] text-slate-400">
        © 2026 VIT-AP University. All rights reserved.
      </footer>
    </div>
  );
}

export default function OtpPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex items-center justify-center">Loading...</div>}>
      <OtpContent />
    </Suspense>
  );
}
