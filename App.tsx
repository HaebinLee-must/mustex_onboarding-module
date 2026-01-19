import React, { useState, useRef, useEffect } from 'react';
import { Globe } from 'lucide-react';
import { Stepper } from './components/Stepper';
import { StepAccount } from './components/StepAccount';
import { StepEmail } from './components/StepEmail';
import { StepPassword } from './components/StepPassword';
import { StepSignupComplete } from './components/StepSignupComplete';
import { StepKYCIntro } from './components/StepKYCIntro';
import { StepKYCPersonal } from './components/StepKYCPersonal';
import { StepKYCPoA } from './components/StepKYCPoA';
import { StepKYCLiveness } from './components/StepKYCLiveness';
import { StepKYCDocuments } from './components/StepKYCDocuments';
import { StepReview } from './components/StepReview';
import { StepDashboard } from './components/StepDashboard';
import { Step, UserData } from './types';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.Account);
  const [userData, setUserData] = useState<UserData>({
    email: '',
    verificationLevel: 'L1',
    documentType: undefined,
  });

  // EU Countries List for Logic
  const EU_COUNTRIES = ['DE', 'FR', 'IT', 'ES', 'PL', 'RO', 'NL', 'BE', 'GR', 'CZ', 'PT', 'SE', 'HU', 'AT', 'BG', 'DK', 'FI', 'SK', 'IE', 'HR', 'LT', 'SI', 'LV', 'EE', 'CY', 'LU', 'MT'];

  // Language Popup State
  const [showLanguagePopup, setShowLanguagePopup] = useState(false);
  const [languageSearch, setLanguageSearch] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const popupRef = useRef<HTMLDivElement>(null);

  const languages = [
    'English',
    'العربية',
    'العربية (البحرين)',
    'български',
    'Čeština',
    'Deutsch (Schweiz)',
    'Dansk',
    'Español (España)',
    'Suomi',
    'Français',
    'Magyar'
  ];

  const filteredLanguages = languages.filter(lang => 
    lang.toLowerCase().includes(languageSearch.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setShowLanguagePopup(false);
      }
    };

    if (showLanguagePopup) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showLanguagePopup]);

  const isEUCitizen = () => {
    return userData.residencyCountry && EU_COUNTRIES.includes(userData.residencyCountry);
  };

  const nextStep = () => {
    // Flow Logic
    if (currentStep === Step.KYCPersonal) {
        // Go to Documents (Step 2)
        setCurrentStep(Step.KYCDocuments);
    } else if (currentStep === Step.KYCDocuments) {
        // Go to PoA (Step 3) ONLY if EU
        if (isEUCitizen()) {
             setCurrentStep(Step.KYCPoA);
        } else {
             // Skip to Liveness (Step 4)
             setCurrentStep(Step.KYCLiveness);
        }
    } else if (currentStep === Step.KYCPoA) {
        // Go to Liveness (Step 4)
        setCurrentStep(Step.KYCLiveness);
    } else if (currentStep === Step.KYCLiveness) {
        // Review
        setCurrentStep(Step.Review);
    } else {
        // Default progression
        setCurrentStep((prev) => Math.min(prev + 1, Step.Dashboard));
    }
  };

  const prevStep = () => {
    if (currentStep === Step.KYCLiveness) {
        // Check if we came from PoA or Docs
        if (isEUCitizen()) {
            setCurrentStep(Step.KYCPoA);
        } else {
            setCurrentStep(Step.KYCDocuments);
        }
    } else if (currentStep === Step.KYCPoA) {
        setCurrentStep(Step.KYCDocuments);
    } else if (currentStep === Step.KYCDocuments) {
        setCurrentStep(Step.KYCPersonal);
    } else {
        setCurrentStep((prev) => Math.max(prev - 1, Step.Account));
    }
  };

  const updateData = (data: Partial<UserData>) => {
    setUserData((prev) => ({ ...prev, ...data }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case Step.Account:
        return <StepAccount onNext={nextStep} updateData={updateData} />;
      case Step.EmailVerify:
        return <StepEmail onNext={nextStep} onBack={prevStep} userData={userData} />;
      case Step.Password:
        return <StepPassword onNext={nextStep} userData={userData} />;
      case Step.SignupComplete:
        return <StepSignupComplete onNext={nextStep} />;
      // KYC Flow - Updated Order
      case Step.KYCIntro:
        return <StepKYCIntro onNext={nextStep} onBack={prevStep} updateData={updateData} userData={userData} />;
      case Step.KYCPersonal:
        return <StepKYCPersonal onNext={nextStep} onBack={prevStep} updateData={updateData} userData={userData} />;
      case Step.KYCDocuments:
        return <StepKYCDocuments onNext={nextStep} onBack={prevStep} updateData={updateData} userData={userData} />;
      case Step.KYCPoA:
        return <StepKYCPoA onNext={nextStep} onBack={prevStep} updateData={updateData} userData={userData} />;
      case Step.KYCLiveness:
        return <StepKYCLiveness onNext={nextStep} onBack={prevStep} updateData={updateData} userData={userData} />;
      case Step.Review:
        return <StepReview onNext={nextStep} />;
      case Step.Dashboard:
        return <StepDashboard onNext={() => {}} />;
      default:
        return <StepAccount onNext={nextStep} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-gray-100 selection:bg-primary/30">
      
      <main className="flex flex-1 flex-col items-center pt-8 pb-12 px-4 md:px-6">
        {/* Stepper: Show on Sign up flow (except first) AND KYC flow (except Intro) */}
        {currentStep > Step.SignupComplete && currentStep !== Step.KYCIntro && currentStep !== Step.Dashboard && (
          <Stepper currentStep={currentStep} />
        )}
        
        <div className="w-full max-w-4xl mx-auto transition-all">
          {renderStep()}
        </div>
      </main>

      <footer className="mt-auto border-t border-white/5 bg-background py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-6 text-center">
          <div className="flex items-center gap-6 relative" ref={popupRef}>
            
            {/* Language Popup */}
            {showLanguagePopup && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 rounded-xl border border-white/10 bg-[#1a1a2e] shadow-2xl p-4 animate-in fade-in zoom-in-95 duration-200 z-50 origin-bottom">
                <div className="mb-3 text-sm text-gray-400 text-left">Language</div>
                <div className="relative mb-3">
                     <input 
                        type="text" 
                        placeholder="Search"
                        value={languageSearch}
                        onChange={(e) => setLanguageSearch(e.target.value)} 
                        autoFocus
                        className="w-full rounded-lg border border-white/10 bg-background py-2.5 px-3 text-sm text-white placeholder-gray-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
                     />
                </div>
                <div className="max-h-[220px] overflow-y-auto pr-1 -mr-1 space-y-0.5">
                    {filteredLanguages.map(lang => (
                        <button
                            key={lang}
                            onClick={() => {
                                setSelectedLanguage(lang);
                                setShowLanguagePopup(false);
                            }}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                                lang === selectedLanguage 
                                ? 'text-accent font-medium' 
                                : 'text-gray-300 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            {lang}
                        </button>
                    ))}
                    {filteredLanguages.length === 0 && (
                        <p className="text-center text-xs text-gray-600 py-4">No languages found</p>
                    )}
                </div>
              </div>
            )}

            <button 
              onClick={() => setShowLanguagePopup(!showLanguagePopup)}
              className={`flex items-center gap-2 text-xs transition-colors ${showLanguagePopup ? 'text-white' : 'text-gray-500 hover:text-primary'}`}
            >
              <Globe size={14} />
              <span>{selectedLanguage}</span>
            </button>
            {['Cookies', 'Terms', 'Privacy'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs text-gray-500 transition-colors hover:text-primary"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
