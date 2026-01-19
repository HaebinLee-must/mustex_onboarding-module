import React, { useState } from 'react';
import { Button } from './Button';
import { StepProps, UserData } from '../types';
import { CloudUpload, ScanFace, Sun, UserX, Focus, CheckCircle2 } from 'lucide-react';

export const StepKYCForm: React.FC<StepProps> = ({ onNext, onBack, updateData, userData }) => {
  const [level, setLevel] = useState<UserData['verificationLevel']>('L1');
  const [file, setFile] = useState<File | null>(null);

  const handleLevelChange = (newLevel: UserData['verificationLevel']) => {
    setLevel(newLevel);
    if (updateData) updateData({ verificationLevel: newLevel });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-500 w-full max-w-2xl mx-auto">
      <div className="bg-surface border border-white/5 rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col gap-8">
        
        {/* Verification Level Selector */}
        <div className="flex flex-col gap-3">
          <label className="text-sm font-bold text-gray-300">Select Verification Level</label>
          <div className="flex bg-background p-1.5 rounded-xl border border-white/5">
            {(['L0', 'L1', 'L2'] as const).map((l) => (
              <label 
                key={l}
                className={`flex-1 cursor-pointer py-2.5 px-3 rounded-lg text-center text-sm font-bold transition-all ${
                  level === l 
                    ? l === 'L1' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-accent text-white shadow-lg shadow-accent/20'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                }`}
              >
                <span className="uppercase">{l}: {l === 'L0' ? 'Basic' : l === 'L1' ? 'Verified' : 'Advanced'}</span>
                <input 
                  type="radio" 
                  className="hidden" 
                  name="kyc-level" 
                  value={l}
                  checked={level === l}
                  onChange={() => handleLevelChange(l)}
                />
              </label>
            ))}
          </div>
        </div>

        {/* Document Upload */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-bold text-gray-300">Government-issued ID</label>
            <span className="text-[10px] font-black uppercase tracking-wider text-white bg-primary px-2 py-0.5 rounded">Required</span>
          </div>
          
          <label className="group relative border-2 border-dashed border-white/10 rounded-xl p-10 flex flex-col items-center justify-center gap-3 bg-background/40 hover:border-primary hover:bg-background/60 transition-all cursor-pointer">
             <input type="file" className="hidden" onChange={handleFileChange} accept=".jpg,.png,.pdf" />
             
             {file ? (
                <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
                  <div className="size-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-2">
                    <CheckCircle2 size={32} />
                  </div>
                  <p className="text-sm font-semibold text-white text-center">{file.name}</p>
                  <p className="text-xs text-emerald-500 text-center font-bold mt-1">Ready to upload</p>
                </div>
             ) : (
               <>
                <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-2 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  <CloudUpload size={32} />
                </div>
                <p className="text-sm font-semibold text-white text-center">Drag and drop your ID document here</p>
                <p className="text-xs text-gray-400 text-center">Supports JPG, PNG, or PDF up to 10MB</p>
                <span className="mt-2 text-sm font-bold text-primary underline-offset-4 group-hover:underline">Browse Files</span>
               </>
             )}
          </label>
        </div>

        {/* Liveness Check */}
        <div className="flex flex-col gap-4">
          <label className="text-sm font-bold text-gray-300">Liveness Check</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-background/50 p-6 rounded-xl border border-white/5">
            <div className="flex justify-center">
              <div className="relative size-40 md:size-48">
                <div className="absolute inset-0 rounded-full border-[3px] border-dashed border-primary/40 animate-spin-slow" style={{ animationDuration: '10s' }}></div>
                <div className="absolute inset-2.5 rounded-full bg-background border border-white/10 flex items-center justify-center overflow-hidden">
                  <ScanFace size={64} className="text-gray-600" />
                  <div className="absolute bottom-6">
                    <button type="button" className="bg-primary hover:bg-primary-hover text-white text-[10px] px-4 py-1.5 rounded-full font-bold uppercase tracking-wider shadow-lg transition-colors">Start Camera</button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-4">
              <p className="text-sm font-bold text-white">Instructions:</p>
              <ul className="space-y-4">
                {[
                  { icon: <Sun size={18} />, text: 'Ensure you are in a well-lit room' },
                  { icon: <UserX size={18} />, text: 'Remove glasses, hats, or masks' },
                  { icon: <Focus size={18} />, text: 'Keep your head within the frame' }
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="size-6 rounded-full bg-white/5 flex items-center justify-center text-primary">
                      {item.icon}
                    </div>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col md:flex-row items-center gap-4 pt-2 border-t border-white/5">
          <Button variant="ghost" onClick={onBack} className="order-2 md:order-1 w-full md:w-auto">
            Back
          </Button>
          <Button onClick={onNext} fullWidth className="order-1 md:order-2">
            Continue Verification
          </Button>
        </div>
      </div>
      
      {/* Footer Badges */}
      <div className="mt-8 flex justify-center items-center gap-8 text-[11px] text-gray-500 font-semibold uppercase tracking-widest">
         <div className="flex items-center gap-2">
            <div className="size-4 bg-emerald-500/20 rounded flex items-center justify-center text-emerald-500"><CheckCircle2 size={10} /></div>
            Secure Data
         </div>
         <div className="flex items-center gap-2">
           <div className="size-4 bg-emerald-500/20 rounded flex items-center justify-center text-emerald-500"><CheckCircle2 size={10} /></div>
            GDPR Compliant
         </div>
      </div>
    </div>
  );
};