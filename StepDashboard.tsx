import React from 'react';
import { Button } from './Button';
import { StepProps } from '../types';
import { Wallet, ArrowRightLeft, HandCoins, ShieldCheck, Lock } from 'lucide-react';

export const StepDashboard: React.FC<StepProps> = () => {
  const features = [
    {
      icon: <Wallet className="text-gray-400 group-hover:text-white transition-colors" size={24} />,
      title: 'Deposit',
      subtitle: 'Unlimited Crypto',
      status: 'active',
      badge: null
    },
    {
      icon: <ArrowRightLeft className="text-gray-400" size={24} />,
      title: 'Spot Trade',
      subtitle: 'Requires KYC',
      status: 'locked',
      badge: 'Locked'
    },
    {
      icon: <HandCoins className="text-gray-400" size={24} />,
      title: 'Withdrawal',
      subtitle: 'Daily limit: 0 BTC',
      status: 'locked',
      badge: 'Locked'
    },
    {
      icon: <ShieldCheck className="text-accent" size={24} />,
      title: 'Security Setup',
      subtitle: 'Setup 2FA now',
      status: 'highlight',
      badge: 'MANDATORY'
    }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-white">Account Status</h1>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-bold text-yellow-500 border border-yellow-500/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
          </span>
          Pending Review
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {features.map((feature, idx) => (
          <div 
            key={idx}
            className={`
              relative p-5 rounded-2xl border transition-all duration-300 group
              ${feature.status === 'locked' ? 'bg-surface/50 border-white/5 opacity-70' : ''}
              ${feature.status === 'active' ? 'bg-surface border-white/5 hover:border-white/20' : ''}
              ${feature.status === 'highlight' ? 'bg-accent/5 border-accent/20 hover:bg-accent/10' : ''}
            `}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 rounded-lg bg-background border border-white/5">
                {feature.icon}
              </div>
              {feature.status === 'locked' && <Lock size={14} className="text-gray-600" />}
              {feature.status === 'active' && <div className="size-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>}
              {feature.badge && feature.status === 'highlight' && (
                <span className="text-[9px] font-black text-accent bg-accent/10 px-1.5 py-0.5 rounded tracking-widest">{feature.badge}</span>
              )}
               {feature.badge && feature.status === 'locked' && (
                <span className="text-[9px] font-bold text-red-500 bg-red-500/10 px-1.5 py-0.5 rounded">{feature.badge}</span>
              )}
            </div>
            
            <h3 className="font-bold text-white">{feature.title}</h3>
            <p className={`text-xs mt-1 ${feature.status === 'highlight' ? 'text-accent/80' : 'text-gray-500'}`}>
              {feature.subtitle}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <Button fullWidth>Complete Security Setup</Button>
        <button className="text-xs text-gray-500 hover:text-white transition-colors">Log Out</button>
      </div>
    </div>
  );
};