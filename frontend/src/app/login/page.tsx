"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Stethoscope, Lock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple MVP authentication using a hardcoded passcode
    if (passcode === 'admin123') {
      localStorage.setItem('clinic_auth', 'true');
      router.push('/dashboard');
    } else {
      setError(true);
      setPasscode('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF5F7] font-sans selection:bg-[#FFCCD5] px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-[#FBCFE8]">
        <div className="p-8 sm:p-12 text-center">
          <Link href="/" className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-[#FF2D55] to-[#FF7A59] rounded-2xl mb-6 shadow-md hover:opacity-90 transition-opacity">
            <Stethoscope className="w-8 h-8 text-white" />
          </Link>
          
          <h2 className="text-2xl font-extrabold text-[#111827] tracking-tight mb-2">Staff Portal Login</h2>
          <p className="text-[#6B7280] text-sm mb-8 font-medium">Please enter your secure clinic access code to continue.</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-5 h-5" />
              <input 
                type="password" 
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  setError(false);
                }}
                placeholder="Enter Access Code" 
                className={`w-full bg-[#F9FAFB] border ${error ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E5E7EB]'} text-[#111827] text-center pl-12 pr-4 py-4 rounded-xl font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-[#FF2D55]/20 focus:border-[#FF2D55] transition-all`}
              />
              {error && <p className="text-red-500 text-xs font-bold mt-2 text-left absolute -bottom-6">Incorrect access code. Try again.</p>}
            </div>
            
            <button 
              type="submit" 
              className="w-full flex items-center justify-center bg-gradient-to-r from-[#FF2D55] to-[#FF7A59] text-white font-bold py-4 rounded-xl shadow-lg shadow-[#FF2D55]/20 hover:opacity-90 transition-all active:scale-[0.98]"
            >
              Access Dashboard <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </form>
        </div>
        <div className="bg-[#F9FAFB] border-t border-[#F3F4F6] p-4 text-center">
           <p className="text-xs font-medium text-[#9CA3AF]">
             For MVP Testing use code: <span className="font-bold text-[#111827]">admin123</span>
           </p>
        </div>
      </div>
    </div>
  );
}
