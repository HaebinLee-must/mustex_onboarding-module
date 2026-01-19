import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { StepProps } from '../types';
import { ScanFace, Sun, UserX, Focus, ArrowLeft, Loader2 } from 'lucide-react';

export const StepKYCLiveness: React.FC<StepProps> = ({ onNext, onBack }) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [status, setStatus] = useState<'idle' | 'scanning' | 'success'>('idle');

  const startCapture = () => {
    setIsCapturing(true);
    setStatus('scanning');
    
    // Simulate scanning process
    setTimeout(() => {
        setStatus('success');
        setTimeout(() => {
            onNext();
        }, 1000);
    }, 3000);
  };

  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div className="animate-in fade-in slide-in-from-right-8 duration-500 rounded-3xl border border-white/10 bg-surface/10 p-8 md:p-10 shadow-2xl backdrop-blur-md">
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Liveness Check</h2>
            <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
            </button>
        </div>

        <div className="flex flex-col gap-6">
            <div className="relative aspect-[3/4] bg-black rounded-2xl overflow-hidden border border-white/10 flex flex-col items-center justify-center">
                
                {status === 'idle' && (
                    <div className="text-center p-6">
                        <div className="size-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                            <ScanFace size={40} />
                        </div>
                        <p className="text-gray-400 text-sm">Center your face in the frame and follow the instructions.</p>
                    </div>
                )}

                {status === 'scanning' && (
                    <>
                        <div className="absolute inset-0 bg-gray-900/50 z-10"></div>
                        <div className="absolute inset-0 flex items-center justify-center z-20">
                            <div className="size-48 rounded-full border-4 border-primary/50 border-t-primary animate-spin"></div>
                        </div>
                        <p className="absolute bottom-8 z-20 text-white font-bold animate-pulse">Scanning...</p>
                        {/* Simulated Camera Feed Placeholder */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60">
                             <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600&h=800" className="w-full h-full object-cover opacity-50 grayscale" alt="Face placeholder" />
                        </div>
                    </>
                )}

                {status === 'success' && (
                    <div className="absolute inset-0 bg-emerald-500/90 flex flex-col items-center justify-center z-30 animate-in fade-in duration-300">
                        <div className="size-20 bg-white rounded-full flex items-center justify-center text-emerald-500 mb-4 shadow-xl">
                            <ScanFace size={40} />
                        </div>
                        <p className="text-white font-bold text-xl">Verification Complete</p>
                    </div>
                )}
            </div>

            {status === 'idle' && (
                <div className="space-y-4">
                     <div className="grid grid-cols-3 gap-2">
                         <div className="bg-white/5 rounded-lg p-2 flex flex-col items-center text-center gap-2">
                             <Sun size={18} className="text-yellow-400" />
                             <span className="text-[10px] text-gray-300 leading-tight">Good Lighting</span>
                         </div>
                         <div className="bg-white/5 rounded-lg p-2 flex flex-col items-center text-center gap-2">
                             <UserX size={18} className="text-red-400" />
                             <span className="text-[10px] text-gray-300 leading-tight">No Masks</span>
                         </div>
                         <div className="bg-white/5 rounded-lg p-2 flex flex-col items-center text-center gap-2">
                             <Focus size={18} className="text-blue-400" />
                             <span className="text-[10px] text-gray-300 leading-tight">Face Forward</span>
                         </div>
                     </div>
                    <Button onClick={startCapture} fullWidth>
                        Start Camera
                    </Button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};
