import React, { useState } from 'react';
import { Button } from './Button';
import { StepProps } from '../types';
import { ArrowLeft, FileText, Upload, CheckCircle2 } from 'lucide-react';

export const StepKYCDocuments: React.FC<StepProps> = ({ onNext, onBack, updateData, userData }) => {
  // Determine doc type from props or default to id_card
  const docType = userData?.documentType || 'id_card';
  
  const [frontFile, setFrontFile] = useState<File | null>(userData?.idDocFront || null);
  const [backFile, setBackFile] = useState<File | null>(userData?.idDocBack || null);

  const getDocLabel = (type: string) => {
    switch(type) {
      case 'passport': return 'Passport';
      case 'drivers': return "Driver's License";
      case 'residence_permit': return "Residence Permit";
      default: return 'ID Card';
    }
  };

  const label = getDocLabel(docType);

  const handleFrontChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) setFrontFile(e.target.files[0]);
  };

  const handleBackChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) setBackFile(e.target.files[0]);
  };

  const handleSubmit = () => {
    if (updateData) {
        updateData({ 
          idDocFront: frontFile || undefined, 
          idDocBack: backFile || undefined 
        });
    }
    onNext();
  };

  // Passport usually only needs front/bio page
  const isPassport = docType === 'passport';
  const isComplete = isPassport ? !!frontFile : (!!frontFile && !!backFile);

  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div className="animate-in fade-in slide-in-from-right-8 duration-500 rounded-3xl border border-white/10 bg-surface/10 p-8 md:p-10 shadow-2xl backdrop-blur-md">
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Upload {label}</h2>
            <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
            </button>
        </div>

        <div className="space-y-6">
            <div className="bg-primary/5 border border-primary/10 p-4 rounded-xl flex gap-3 items-start">
               <div className="mt-0.5 text-primary"><CheckCircle2 size={16} /></div>
               <p className="text-sm text-gray-300">
                 Please ensure all corners of the document are visible and text is readable. Glare and blurriness may cause rejection.
               </p>
            </div>

            {/* Upload Slots */}
            <div className="space-y-4">
                {/* Front Side */}
                <div className="space-y-2">
                    <span className="text-sm font-bold text-gray-300">
                      {isPassport ? 'Biodata Page' : 'Front Side'}
                    </span>
                    <label className={`block border-2 border-dashed rounded-xl p-6 transition-all cursor-pointer group ${frontFile ? 'border-emerald-500 bg-emerald-500/5' : 'border-white/10 bg-input hover:border-white/30'}`}>
                        <input type="file" className="hidden" onChange={handleFrontChange} accept="image/*" />
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`size-12 rounded-xl flex items-center justify-center transition-colors ${frontFile ? 'bg-emerald-500/20 text-emerald-500' : 'bg-white/5 text-gray-400 group-hover:bg-white/10'}`}>
                                    {frontFile ? <FileText size={24} /> : <Upload size={24} />}
                                </div>
                                <div className="text-left">
                                    <p className={`text-sm font-bold ${frontFile ? 'text-white' : 'text-gray-300'}`}>
                                        {frontFile ? frontFile.name : `Upload ${label} Front`}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">{frontFile ? 'Ready to submit' : 'JPG, PNG or PDF (Max 5MB)'}</p>
                                </div>
                            </div>
                            {frontFile && <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">Change</span>}
                        </div>
                    </label>
                </div>

                {/* Back Side (Hidden for Passport) */}
                {!isPassport && (
                    <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                        <span className="text-sm font-bold text-gray-300">Back Side</span>
                        <label className={`block border-2 border-dashed rounded-xl p-6 transition-all cursor-pointer group ${backFile ? 'border-emerald-500 bg-emerald-500/5' : 'border-white/10 bg-input hover:border-white/30'}`}>
                            <input type="file" className="hidden" onChange={handleBackChange} accept="image/*" />
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`size-12 rounded-xl flex items-center justify-center transition-colors ${backFile ? 'bg-emerald-500/20 text-emerald-500' : 'bg-white/5 text-gray-400 group-hover:bg-white/10'}`}>
                                        {backFile ? <FileText size={24} /> : <Upload size={24} />}
                                    </div>
                                    <div className="text-left">
                                        <p className={`text-sm font-bold ${backFile ? 'text-white' : 'text-gray-300'}`}>
                                            {backFile ? backFile.name : `Upload ${label} Back`}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">{backFile ? 'Ready to submit' : 'JPG, PNG or PDF (Max 5MB)'}</p>
                                    </div>
                                </div>
                                {backFile && <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">Change</span>}
                            </div>
                        </label>
                    </div>
                )}
            </div>

            <Button onClick={handleSubmit} fullWidth disabled={!isComplete}>
                Submit Documents
            </Button>
        </div>
      </div>
    </div>
  );
};
