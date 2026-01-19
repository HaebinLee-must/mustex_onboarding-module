import React, { useState, useRef } from 'react';
import { Button } from './Button';
import { StepProps } from '../types';
import { Lock, Eye, EyeOff, Check, ArrowLeft, X } from 'lucide-react';

export const StepPassword: React.FC<StepProps> = ({ onNext, userData }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Validation Logic
  const validations = {
    length: password.length >= 8 && password.length <= 128,
    number: /\d/.test(password),
    upper: /[A-Z]/.test(password),
  };

  const isPasswordValid = Object.values(validations).every(Boolean);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isPasswordValid) {
      onNext();
    }
  };

  const clearInput = () => {
    setPassword('');
    setTouched(false);
    inputRef.current?.focus();
  };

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

        <div className="mb-8 text-left">
          <h1 className="mb-2 text-3xl font-bold text-white">Create Password</h1>
          <p className="text-gray-400">Secure your account for {userData?.email}</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-300">Password</label>
            <div className="relative group">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-500 group-focus-within:text-primary transition-colors duration-300">
                <Lock size={20} />
              </div>
              <input 
                ref={inputRef}
                type={showPassword ? "text" : "password"} 
                required
                autoFocus
                value={password}
                onChange={(e) => { setPassword(e.target.value); setTouched(true); }}
                placeholder="Create a strong password" 
                className={`w-full rounded-xl border bg-input py-3.5 pl-12 pr-24 text-white placeholder-gray-500 focus:outline-none focus:ring-1 transition-all duration-300 ${
                  touched && isPasswordValid 
                    ? 'border-emerald-500/50 focus:border-emerald-500 focus:ring-emerald-500' 
                    : 'border-white/10 focus:border-primary focus:ring-primary'
                }`}
              />
              
              <div className="absolute inset-y-0 right-0 flex items-center pr-4 gap-2">
                {password.length > 0 && (
                  <button
                    type="button"
                    onClick={clearInput}
                    className="text-gray-500 hover:text-white transition-colors"
                  >
                    <X size={20} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            
            {/* Password Validation Checklist */}
            <div className="mt-4 space-y-3 pl-1">
                <ValidationItem isValid={validations.length} label="8 to 128 characters" />
                <ValidationItem isValid={validations.number} label="At least 1 number" />
                <ValidationItem isValid={validations.upper} label="At least 1 upper case letter" />
            </div>
          </div>

          <Button type="submit" fullWidth isLoading={false} disabled={!isPasswordValid}>
            Create Account
          </Button>
        </form>
      </div>
    </div>
  );
};

const ValidationItem = ({ isValid, label }: { isValid: boolean; label: string }) => (
  <div className={`flex items-center gap-3 text-sm transition-colors duration-300 ${isValid ? 'text-emerald-400' : 'text-gray-500'}`}>
    <div className={`flex size-5 items-center justify-center rounded-full border transition-all duration-300 ${isValid ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500' : 'border-white/20 bg-transparent text-transparent'}`}>
      <Check size={12} strokeWidth={3} className={`transition-all duration-300 ${isValid ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
    </div>
    <span className={isValid ? 'font-medium' : ''}>{label}</span>
  </div>
);