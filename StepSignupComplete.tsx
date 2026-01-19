import React from 'react';
import { Button } from './Button';
import { StepProps } from '../types';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const StepSignupComplete: React.FC<StepProps> = ({ onNext }) => {
  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 rounded-3xl border border-white/10 bg-surface/10 p-8 md:p-10 shadow-2xl backdrop-blur-md text-center">
         <div className="mb-6 flex items-center gap-3 justify-center md:justify-start">
            <img 
              src="logo.png" 
              alt="CryptoExchange Logo" 
              className="h-8 w-auto object-contain" 
            />
            <h2 className="text-xl font-bold leading-tight tracking-tight text-white">
              FINORA
            </h2>
        </div>

        <div className="flex flex-col items-center justify-center py-8">
            <div className="size-24 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-6">
                <CheckCircle2 size={48} strokeWidth={2} />
            </div>
            
            <h1 className="text-3xl font-bold text-white mb-2">Account Created!</h1>
            <p className="text-gray-400 mb-8 max-w-sm">
                Your account has been successfully created. You are now ready to verify your identity.
            </p>

            <Button onClick={onNext} fullWidth icon={<ArrowRight size={18} />}>
                Verify Identity
            </Button>
        </div>
      </div>
    </div>
  );
};