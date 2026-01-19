import React, { useState, useRef, useEffect } from 'react';
import { Button } from './Button';
import { StepProps } from '../types';
import { ArrowLeft } from 'lucide-react';

export const StepEmail: React.FC<StepProps> = ({ onNext, onBack, userData }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (timeLeft > 0) {
      const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timerId);
    }
  }, [timeLeft]);

  const handleChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
    const newOtp = [...otp];
    pastedData.forEach((char, index) => {
      if (index < 6 && !isNaN(Number(char))) {
        newOtp[index] = char;
      }
    });
    setOtp(newOtp);
    inputsRef.current[Math.min(pastedData.length, 5)]?.focus();
  };

  const isValid = otp.every(digit => digit !== '');

  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div className="animate-in fade-in slide-in-from-right-8 duration-500 rounded-3xl border border-white/10 bg-surface/10 p-8 md:p-10 shadow-2xl backdrop-blur-md">
        <div className="mb-6 flex items-center gap-3">
            <img 
              src="logo.png" 
              alt="CryptoExchange Logo" 
              className="h-8 w-auto object-contain" 
            />
            <h2 className="text-xl font-bold leading-tight tracking-tight text-white">
              FINORA
            </h2>
        </div>

        <button 
            onClick={onBack}
            className="mb-6 flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-white transition-colors"
        >
            <ArrowLeft size={16} /> Back
        </button>

        <div className="mb-8 text-left">
            <h1 className="mb-2 text-3xl font-bold text-white">Verify Email</h1>
            <p className="text-gray-400">
            Please enter the 6-digit code sent to <br/>
            <span className="text-white font-medium">{userData?.email || 'your email'}</span>
            </p>
        </div>

        <div className="flex flex-col gap-8">
            <div className="flex justify-between gap-2 md:gap-3">
            {otp.map((digit, index) => (
                <input
                key={index}
                ref={(el) => { inputsRef.current[index] = el; }}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="h-12 w-10 md:h-16 md:w-14 rounded-xl border border-white/10 bg-input text-center text-2xl font-bold text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all caret-primary"
                />
            ))}
            </div>

            <div className="space-y-4">
            <Button 
                onClick={onNext} 
                fullWidth 
                disabled={!isValid}
            >
                Verify Code
            </Button>
            
            <p className="text-center text-sm text-gray-500">
                Didn't receive code? <button 
                className={`font-bold transition-colors ${timeLeft > 0 ? 'text-gray-400 cursor-not-allowed' : 'text-accent hover:text-white'}`}
                disabled={timeLeft > 0}
                onClick={() => setTimeLeft(30)}
                >
                {timeLeft > 0 ? `Resend code in ${timeLeft}` : "Resend Code"}
                </button>
            </p>
            </div>
        </div>
      </div>
    </div>
  );
};