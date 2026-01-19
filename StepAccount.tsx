import React, { useState } from 'react';
import { Button } from './Button';
import { StepProps } from '../types';
import { Check, X } from 'lucide-react';

export const StepAccount: React.FC<StepProps> = ({ onNext, updateData }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [subscribeNewsletter, setSubscribeNewsletter] = useState(false);

  const validateEmail = (val: string) => {
    if (!val) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val)) return "Please enter a valid email address";
    return null;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEmail(val);
    if (error) setError(null);
  };

  const handleBlur = () => {
    if (email) {
      const err = validateEmail(email);
      if (err) setError(err);
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setError(err);
      return;
    }

    if (agreedToTerms) {
      if (updateData) updateData({ email });
      onNext();
    }
  };

  const clearInput = () => {
    setEmail('');
    setError(null);
  };

  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 rounded-3xl border border-white/10 bg-surface/10 p-8 md:p-10 shadow-2xl backdrop-blur-md">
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
          <h1 className="mb-2 text-3xl font-bold text-white">Create your account</h1>
          <p className="text-gray-400">Welcome to FINORA</p>
        </div>

        <form onSubmit={handleEmailSubmit} className="flex flex-col gap-6" noValidate>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-300">Email</label>
            <div className="relative group">
              <input 
                type="email" 
                required
                autoFocus
                value={email}
                onChange={handleEmailChange}
                onBlur={handleBlur}
                placeholder="Enter your email" 
                className={`w-full rounded-xl border bg-input py-4 pl-4 pr-10 text-white placeholder-gray-500 focus:outline-none focus:ring-1 transition-all ${
                  error 
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
                    : 'border-white/10 focus:border-primary focus:ring-primary'
                }`}
              />
              {/* Clear Button */}
              {email.length > 0 && (
                <button 
                  type="button"
                  onClick={clearInput}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              )}
            </div>
            {error && (
              <p className="text-sm font-medium text-red-500 animate-in fade-in slide-in-from-top-1 duration-200">
                {error}
              </p>
            )}
          </div>

          {/* Checkboxes */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center">
                <input 
                  type="checkbox" 
                  id="agree-terms" 
                  required
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="peer sr-only"
                />
                <label 
                  htmlFor="agree-terms"
                  className={`
                    flex size-5 cursor-pointer items-center justify-center rounded border transition-all
                    ${agreedToTerms 
                      ? 'border-gray-300 bg-white text-background' 
                      : 'border-white/10 bg-input hover:border-white/30'}
                  `}
                >
                  <Check size={14} strokeWidth={1.5} className={agreedToTerms ? 'opacity-100' : 'opacity-0'} />
                </label>
              </div>
              <label htmlFor="agree-terms" className="text-sm text-gray-300 cursor-pointer select-none">
                I have read and agree to the <a href="#" className="text-gray-300 underline underline-offset-2 hover:text-white transition-colors">Terms and Conditions</a> & <a href="#" className="text-gray-300 underline underline-offset-2 hover:text-white transition-colors">Privacy Policy</a>
              </label>
            </div>
            
            <div className="flex items-center gap-3">
                <div className="relative flex items-center">
                <input 
                  type="checkbox" 
                  id="newsletter" 
                  checked={subscribeNewsletter}
                  onChange={(e) => setSubscribeNewsletter(e.target.checked)}
                  className="peer sr-only"
                />
                <label 
                  htmlFor="newsletter"
                  className={`
                    flex size-5 cursor-pointer items-center justify-center rounded border transition-all
                    ${subscribeNewsletter 
                      ? 'border-white bg-white text-background' 
                      : 'border-white/10 bg-input hover:border-white/30'}
                  `}
                >
                  <Check size={14} strokeWidth={1.5} className={subscribeNewsletter ? 'opacity-100' : 'opacity-0'} />
                </label>
              </div>
              <label htmlFor="newsletter" className="text-sm text-gray-300 cursor-pointer select-none">
                Subscribe to our Newsletter (Optional)
              </label>
            </div>
          </div>

          <Button type="submit" fullWidth isLoading={false} disabled={!email.length || !agreedToTerms}>
            Continue
          </Button>
          
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-white/10"></div>
            <span className="flex-shrink-0 mx-4 text-xs text-gray-500">or</span>
            <div className="flex-grow border-t border-white/10"></div>
          </div>

          <div className="flex flex-col gap-3">
            <SocialButton icon={<GoogleIcon />} label="Continue with Google" />
            <SocialButton icon={<AppleIcon />} label="Continue with Apple" />
          </div>

          <p className="mt-4 text-left text-sm text-gray-500">
            Already have an account? <a href="#" className="font-bold text-white hover:text-primary transition-colors">Log In</a>
          </p>
        </form>
      </div>
    </div>
  );
};

const SocialButton = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <button type="button" className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-surface/50 py-3.5 text-sm font-bold text-white transition-all hover:bg-surface hover:border-white/20">
    {icon}
    <span>{label}</span>
  </button>
);

const GoogleIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26.81-.58z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

const AppleIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.02 3.65-.95 1.87.11 3.48 1.45 4.04 2.24-3.53 1.63-2.84 6.33.68 7.76-.74 1.5-1.76 2.8-2.68 3.18H17.05zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
  </svg>
);