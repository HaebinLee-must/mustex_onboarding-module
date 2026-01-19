import React from 'react';
import { Step } from '../types';

interface StepperProps {
  currentStep: number;
}

export const Stepper: React.FC<StepperProps> = ({ currentStep }) => {
  
  // Helper to determine if we are in the KYC flow
  const isKyc = currentStep >= Step.KYCIntro && currentStep < Step.Dashboard;
  
  const getStepInfo = () => {
    if (isKyc) {
      // KYC specific stepper logic (1-4)
      const kycTotal = 4;
      switch (currentStep) {
        case Step.KYCIntro:
          return { stepNumber: 1, total: kycTotal, title: 'Verification Start', percentage: 0 };
        case Step.KYCPersonal:
          return { stepNumber: 1, total: kycTotal, title: 'Personal Info', percentage: 25 };
        case Step.KYCDocuments:
          return { stepNumber: 2, total: kycTotal, title: 'ID Document', percentage: 50 };
        case Step.KYCPoA:
          return { stepNumber: 3, total: kycTotal, title: 'Proof of Address', percentage: 75 };
        case Step.KYCLiveness:
          return { stepNumber: 4, total: kycTotal, title: 'Liveness Check', percentage: 90 };
        case Step.Review:
          return { stepNumber: 4, total: kycTotal, title: 'Under Review', percentage: 100 };
        default:
          return { stepNumber: 1, total: kycTotal, title: 'Verification', percentage: 0 };
      }
    } else {
      // Sign up flow logic (1-4)
      const signupTotal = 4;
      switch (currentStep) {
        case Step.Account:
          return { stepNumber: 1, total: signupTotal, title: 'Create Account', percentage: 10 };
        case Step.EmailVerify:
          return { stepNumber: 2, total: signupTotal, title: 'Verification', percentage: 33 };
        case Step.Password:
          return { stepNumber: 3, total: signupTotal, title: 'Secure Account', percentage: 66 };
        case Step.SignupComplete:
          return { stepNumber: 4, total: signupTotal, title: 'Welcome', percentage: 100 };
        default:
          return { stepNumber: 1, total: signupTotal, title: 'Create Account', percentage: 0 };
      }
    }
  };

  const { stepNumber, total, title, percentage } = getStepInfo();

  return (
    <div className="w-full max-w-[520px] mx-auto mb-8 px-2">
      <div className="flex flex-col gap-4">
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Step {stepNumber} of {total}
            </span>
            <p className="text-xl font-bold text-white leading-none">
              {title}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-400">
              {percentage}%
            </span>
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full bg-surface-highlight overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(94,92,230,0.5)]"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};
