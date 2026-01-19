import React, { useState, useRef, useEffect } from 'react';
import { Button } from './Button';
import { StepProps } from '../types';
import { ChevronDown, Check, Search, CreditCard, FileText, X, ShieldCheck, UserSquare2 } from 'lucide-react';

export const StepKYCIntro: React.FC<StepProps> = ({ onNext, updateData, userData }) => {
  const [showPopup, setShowPopup] = useState(true);
  const [residency, setResidency] = useState(userData?.residencyCountry || '');
  const [issuingCountry, setIssuingCountry] = useState(userData?.residencyCountry || '');
  const [selectedDocType, setSelectedDocType] = useState<string>(userData?.documentType || '');
  
  const [isResDropdownOpen, setIsResDropdownOpen] = useState(false);
  const [isIssueDropdownOpen, setIsIssueDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const resDropdownRef = useRef<HTMLDivElement>(null);
  const issueDropdownRef = useRef<HTMLDivElement>(null);

  // Mock Countries
  const countries = [
    { code: 'FR', name: 'France', flag: '🇫🇷' },
    { code: 'DE', name: 'Germany (Deutschland)', flag: '🇩🇪' },
    { code: 'US', name: 'United States', flag: '🇺🇸' },
    { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
    { code: 'JP', name: 'Japan', flag: '🇯🇵' },
    { code: 'KR', name: 'South Korea (대한민국)', flag: '🇰🇷' },
    { code: 'CA', name: 'Canada', flag: '🇨🇦' },
    { code: 'AU', name: 'Australia', flag: '🇦🇺' },
    { code: 'IT', name: 'Italy', flag: '🇮🇹' },
    { code: 'ES', name: 'Spain', flag: '🇪🇸' },
  ];

  const filteredCountries = countries.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCountry = (code: string) => countries.find(c => c.code === code);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (resDropdownRef.current && !resDropdownRef.current.contains(event.target as Node)) {
        setIsResDropdownOpen(false);
      }
      if (issueDropdownRef.current && !issueDropdownRef.current.contains(event.target as Node)) {
        setIsIssueDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNext = () => {
    if (updateData) {
      updateData({ 
        residencyCountry: residency,
        documentType: selectedDocType
      });
    }
    onNext();
  };

  const handleResidencySelect = (code: string) => {
    setResidency(code);
    // Auto-select issuing country if not set
    if (!issuingCountry) setIssuingCountry(code);
    setIsResDropdownOpen(false);
    setSearchTerm('');
  };

  const docTypes = [
    { id: 'id_card', label: 'ID Card', recommended: true, icon: <UserSquare2 size={20} /> },
    { id: 'drivers', label: "Driver's License", recommended: false, icon: <CreditCard size={20} /> },
    { id: 'passport', label: 'Passport', recommended: false, icon: <FileText size={20} /> },
    { id: 'residence_permit', label: 'Residence Permit', recommended: false, icon: <FileText size={20} /> },
  ];

  return (
    <div className="mx-auto w-full max-w-[600px]">
      
      {/* Instructional Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-[#1a1a2e] border border-white/10 rounded-3xl p-8 max-w-sm w-full shadow-2xl relative flex flex-col items-center text-center">
            <button 
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
            
            <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 animate-in zoom-in duration-500">
               <ShieldCheck size={40} />
            </div>
            
            <h2 className="text-xl font-bold text-white mb-3">Identity Verification</h2>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
              Please prepare a valid government-issued ID, Passport, or Driver's License to verify your identity.
            </p>

            <Button onClick={() => setShowPopup(false)} fullWidth>
              I'm Ready
            </Button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className={`transition-all duration-500 ${showPopup ? 'blur-sm opacity-50' : 'opacity-100'}`}>
        <div className="mb-2">
           <div className="h-1 w-12 bg-primary mb-6 rounded-full"></div>
           <h1 className="text-3xl font-bold text-white mb-8">Let’s Get You Verified</h1>
        </div>
  
        <div className="space-y-8">
          
          {/* Residence Selector */}
          <div className="space-y-2" ref={resDropdownRef}>
            <label className="text-sm font-bold text-gray-400">Residence</label>
            <div className="relative">
              <button
                type="button"
                onClick={() => { setIsResDropdownOpen(!isResDropdownOpen); setIsIssueDropdownOpen(false); }}
                className={`w-full flex items-center justify-between rounded-xl border bg-input py-4 px-4 text-left transition-all ${isResDropdownOpen ? 'border-primary ring-1 ring-primary' : 'border-white/10 hover:border-white/20'}`}
              >
                <span className={getCountry(residency) ? 'text-white' : 'text-gray-500'}>
                  {getCountry(residency) ? (
                    <span className="flex items-center gap-3">
                        <span className="text-xl">{getCountry(residency)?.flag}</span>
                        <span className="font-medium">{getCountry(residency)?.name}</span>
                    </span>
                  ) : 'Select Residence'}
                </span>
                <ChevronDown className={`text-gray-500 transition-transform ${isResDropdownOpen ? 'rotate-180' : ''}`} size={20} />
              </button>

              {/* Dropdown Menu */}
              {isResDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 z-40 rounded-xl border border-white/10 bg-[#1a1a2e] shadow-2xl p-4 animate-in fade-in zoom-in-95 duration-200">
                    <div className="mb-3 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                        <input 
                            type="text" 
                            placeholder="Search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            autoFocus
                            className="w-full rounded-lg border border-white/10 bg-background py-2.5 pl-10 pr-3 text-sm text-white placeholder-gray-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
                        />
                    </div>
                    <div className="max-h-[220px] overflow-y-auto pr-1 -mr-1 space-y-0.5 custom-scrollbar">
                        {filteredCountries.map(country => (
                            <button
                                key={country.code}
                                onClick={() => handleResidencySelect(country.code)}
                                className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm transition-all ${
                                    residency === country.code
                                    ? 'bg-primary/10 text-white' 
                                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-xl">{country.flag}</span>
                                    <span className={residency === country.code ? 'font-bold' : ''}>{country.name}</span>
                                </div>
                                {residency === country.code && <Check size={16} className="text-primary" />}
                            </button>
                        ))}
                    </div>
                </div>
              )}
            </div>
          </div>

          {/* Issuing Country Selector */}
          <div className="space-y-2" ref={issueDropdownRef}>
            <label className="text-sm font-bold text-gray-400">Document Issuing Country/Region</label>
            <div className="relative">
              <button
                type="button"
                onClick={() => { setIsIssueDropdownOpen(!isIssueDropdownOpen); setIsResDropdownOpen(false); }}
                className={`w-full flex items-center justify-between rounded-xl border bg-input py-4 px-4 text-left transition-all ${isIssueDropdownOpen ? 'border-primary ring-1 ring-primary' : 'border-white/10 hover:border-white/20'}`}
              >
                <span className={getCountry(issuingCountry) ? 'text-white' : 'text-gray-500'}>
                  {getCountry(issuingCountry) ? (
                    <span className="flex items-center gap-3">
                        <span className="text-xl">{getCountry(issuingCountry)?.flag}</span>
                        <span className="font-medium">{getCountry(issuingCountry)?.name}</span>
                    </span>
                  ) : 'Select Issuing Country'}
                </span>
                <ChevronDown className={`text-gray-500 transition-transform ${isIssueDropdownOpen ? 'rotate-180' : ''}`} size={20} />
              </button>

              {/* Dropdown Menu */}
              {isIssueDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 z-40 rounded-xl border border-white/10 bg-[#1a1a2e] shadow-2xl p-4 animate-in fade-in zoom-in-95 duration-200">
                    <div className="max-h-[260px] overflow-y-auto pr-1 -mr-1 space-y-0.5 custom-scrollbar">
                        {countries.map(country => (
                            <button
                                key={country.code}
                                onClick={() => {
                                  setIssuingCountry(country.code);
                                  setIsIssueDropdownOpen(false);
                                }}
                                className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm transition-all ${
                                    issuingCountry === country.code
                                    ? 'bg-primary/10 text-white' 
                                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-xl">{country.flag}</span>
                                    <span className={issuingCountry === country.code ? 'font-bold' : ''}>{country.name}</span>
                                </div>
                                {issuingCountry === country.code && <Check size={16} className="text-primary" />}
                            </button>
                        ))}
                    </div>
                </div>
              )}
            </div>
          </div>

          {/* Document Type Selection */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-400">Document Type</label>
            <div className="grid grid-cols-1 gap-3">
              {docTypes.map((doc) => (
                <div 
                  key={doc.id}
                  onClick={() => setSelectedDocType(doc.id)}
                  className={`
                    group relative flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all
                    ${selectedDocType === doc.id 
                      ? 'border-primary bg-primary/10 shadow-[0_0_15px_rgba(94,92,230,0.15)]' 
                      : 'border-white/10 bg-input hover:bg-input/80 hover:border-white/20'}
                  `}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-lg transition-colors ${selectedDocType === doc.id ? 'bg-primary text-white' : 'bg-surface text-gray-400'}`}>
                        {doc.icon}
                    </div>
                    
                    <div className="flex flex-col">
                        <span className={`text-base font-bold ${selectedDocType === doc.id ? 'text-white' : 'text-gray-200'}`}>
                        {doc.label}
                        </span>
                        {doc.id === 'drivers' && <span className="text-xs text-gray-500">Korean Nationals Only (Example)</span>}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {doc.recommended && (
                        <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded tracking-wide uppercase">
                        Recommended
                        </span>
                    )}

                    {/* Radio Button */}
                    <div className={`size-5 rounded-full border-2 flex items-center justify-center transition-all ${selectedDocType === doc.id ? 'border-primary' : 'border-gray-600 group-hover:border-gray-400'}`}>
                        {selectedDocType === doc.id && <div className="size-2.5 bg-primary rounded-full" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
  
          <div className="pt-4">
            <Button 
              onClick={handleNext} 
              fullWidth 
              disabled={!residency || !selectedDocType}
              className="py-4 text-base"
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
