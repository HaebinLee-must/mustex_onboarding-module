import React, { useState } from 'react';
import { Button } from './Button';
import { StepProps } from '../types';
import { ArrowLeft, CloudUpload, FileCheck } from 'lucide-react';

export const StepKYCPoA: React.FC<StepProps> = ({ onNext, onBack, updateData, userData }) => {
  const [file, setFile] = useState<File | null>(userData?.poaDoc || null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (file && updateData) {
        updateData({ poaDoc: file });
    }
    onNext();
  };

  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div className="animate-in fade-in slide-in-from-right-8 duration-500 rounded-3xl border border-white/10 bg-surface/10 p-8 md:p-10 shadow-2xl backdrop-blur-md">
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Proof of Address</h2>
            <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
            </button>
        </div>

        <div className="space-y-6">
            <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl text-sm text-blue-200">
                <p>Please provide a document dated within the last 3 months. Accepted types: Utility Bill, Bank Statement, Tax Letter.</p>
            </div>

            <label className="group relative border-2 border-dashed border-white/10 rounded-xl p-10 flex flex-col items-center justify-center gap-4 bg-input/50 hover:border-primary hover:bg-input transition-all cursor-pointer">
                <input type="file" className="hidden" onChange={handleFileChange} accept=".jpg,.png,.pdf" />
                
                {file ? (
                    <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
                        <div className="size-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-2">
                        <FileCheck size={32} />
                        </div>
                        <p className="text-sm font-semibold text-white text-center">{file.name}</p>
                        <p className="text-xs text-emerald-500 text-center font-bold mt-1">Ready to submit</p>
                    </div>
                ) : (
                    <>
                    <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-2 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                        <CloudUpload size={32} />
                    </div>
                    <div className="text-center">
                        <p className="text-sm font-bold text-white">Click to upload or drag and drop</p>
                        <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG (max. 10MB)</p>
                    </div>
                    </>
                )}
            </label>

            <Button onClick={handleSubmit} fullWidth disabled={!file}>
                Submit & Continue
            </Button>
        </div>
      </div>
    </div>
  );
};
