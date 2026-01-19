import React, { useEffect } from 'react';
import { Button } from './Button';
import { StepProps } from '../types';
import { Hourglass, Shield, ChevronRight } from 'lucide-react';

export const StepReview: React.FC<StepProps> = ({ onNext }) => {
  // Simulate checking status
  useEffect(() => {
    const timer = setTimeout(() => {
      // Auto advance or just show completed state could be handled here
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="animate-in fade-in zoom-in duration-500 max-w-[520px] mx-auto text-center">
      <div className="bg-surface border border-white/5 rounded-3xl p-10 shadow-2xl">
        <div className="flex justify-center mb-8">
            <div className="relative size-24">
            <div className="absolute inset-0 border-4 border-surface-highlight rounded-full"></div>
            <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <Hourglass size={32} className="text-primary" />
            </div>
            </div>
        </div>
        
        <h1 className="text-2xl font-bold mb-3 text-white">Under Review</h1>
        <p className="text-gray-400 mb-8 text-sm px-4 leading-relaxed">
            We are currently reviewing your documents. This process typically takes less than 5 minutes. You will receive an email notification once completed.
        </p>

        <div className="bg-background border border-white/5 rounded-xl p-4 text-left mb-8 flex items-center gap-4 hover:border-primary/30 transition-colors cursor-pointer group">
            <div className="bg-blue-500/10 p-2.5 rounded-lg text-blue-400 border border-blue-500/20 group-hover:text-blue-300 transition-colors">
            <Shield size={20} />
            </div>
            <div>
            <p className="text-sm font-bold text-white group-hover:text-primary transition-colors">Withdrawal Limits</p>
            <p className="text-xs text-gray-500">Will be increased to 10 BTC upon approval.</p>
            </div>
            <ChevronRight size={16} className="ml-auto text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
        </div>

        <Button onClick={onNext} variant="secondary" fullWidth>
            Return to Dashboard
        </Button>
      </div>
    </div>
  );
};
