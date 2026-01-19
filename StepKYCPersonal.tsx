import React, { useState } from 'react';
import { Button } from './Button';
import { StepProps } from '../types';
import { AlertCircle, ChevronDown, ArrowLeft } from 'lucide-react';

export const StepKYCPersonal: React.FC<StepProps> = ({ onNext, onBack, updateData, userData }) => {
  const [formData, setFormData] = useState({
    residencyCountry: userData?.residencyCountry || '',
    nationality: userData?.nationality || '',
    firstName: userData?.firstName || '',
    lastName: userData?.lastName || '',
    dobYear: userData?.dob ? userData.dob.split('-')[0] : '',
    dobMonth: userData?.dob ? userData.dob.split('-')[1] : '',
    dobDay: userData?.dob ? userData.dob.split('-')[2] : '',
  });

  const [address, setAddress] = useState({
    line1: userData?.address?.line1 || '',
    city: userData?.address?.city || '',
    postalCode: userData?.address?.postalCode || '',
  });

  const [errors, setErrors] = useState<{ [key: string]: boolean }>({});
  const [formError, setFormError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear errors when user types
    if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: false }));
    }
    if (formError) setFormError(null);
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: false }));
    }
    if (formError) setFormError(null);
  };

  const MIN_AGE = 18;

  const validateAge = (year: string, month: string, day: string): boolean => {
    const y = parseInt(year);
    const m = parseInt(month);
    const d = parseInt(day);
    if (!y || !m || !d) return false;
    
    // Basic date validity
    if (m < 1 || m > 12) return false;
    if (d < 1 || d > 31) return false;
    
    const dob = new Date(y, m - 1, d);
    if (dob.getFullYear() !== y || dob.getMonth() !== m - 1 || dob.getDate() !== d) return false;

    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const currentM = today.getMonth() - dob.getMonth();
    if (currentM < 0 || (currentM === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age >= MIN_AGE;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { firstName, lastName, dobYear, dobMonth, dobDay, nationality, residencyCountry } = formData;
    
    const newErrors: { [key: string]: boolean } = {};
    let hasError = false;

    // Check personal info
    if (!residencyCountry) newErrors.residencyCountry = true;
    if (!nationality) newErrors.nationality = true;
    if (!firstName) newErrors.firstName = true;
    if (!lastName) newErrors.lastName = true;
    if (!dobYear) newErrors.dobYear = true;
    if (!dobMonth) newErrors.dobMonth = true;
    if (!dobDay) newErrors.dobDay = true;

    // Check address
    if (!address.line1) newErrors.line1 = true;
    if (!address.city) newErrors.city = true;
    if (!address.postalCode) newErrors.postalCode = true;

    if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setFormError("Please fill in all personal information fields.");
        return;
    }

    if (!validateAge(dobYear, dobMonth, dobDay)) {
        setErrors({ dobYear: true, dobMonth: true, dobDay: true });
        setFormError(`Please enter a valid date of birth (Must be ${MIN_AGE}+).`);
        return;
    }

    const dob = `${dobYear}-${dobMonth.padStart(2, '0')}-${dobDay.padStart(2, '0')}`;

    if (updateData) {
        updateData({
            firstName,
            lastName,
            dob,
            nationality,
            residencyCountry,
            address: {
                ...address,
                country: residencyCountry
            }
        });
    }
    onNext();
  };

  // Mock Countries with flags
  const countries = [
    { code: 'FR', name: 'France', flag: '🇫🇷' },
    { code: 'DE', name: 'Germany (Deutschland)', flag: '🇩🇪' },
    { code: 'US', name: 'United States', flag: '🇺🇸' },
    { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
    { code: 'JP', name: 'Japan', flag: '🇯🇵' },
    { code: 'KR', name: 'South Korea', flag: '🇰🇷' },
  ];

  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div className="animate-in fade-in slide-in-from-right-8 duration-500 rounded-3xl border border-white/10 bg-surface/10 p-8 md:p-10 shadow-2xl backdrop-blur-md">
        
        <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-white">Basic Information</h1>
            <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
            </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          
          {/* Residence */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-300">Residence</label>
            <div className="relative">
                <select 
                    name="residencyCountry"
                    value={formData.residencyCountry}
                    onChange={handleChange}
                    className={`w-full appearance-none rounded-xl border bg-input py-3.5 px-4 text-white placeholder-gray-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all cursor-pointer ${errors.residencyCountry ? 'border-red-500' : 'border-white/10'}`}
                >
                    <option value="" disabled>Select Country</option>
                    {countries.map(c => (
                        <option key={c.code} value={c.code}>{c.flag} {c.name}</option>
                    ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
            </div>
          </div>

          {/* Nationality */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-300">Nationality</label>
            <div className="relative">
                <select 
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleChange}
                    className={`w-full appearance-none rounded-xl border bg-input py-3.5 px-4 text-white placeholder-gray-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all cursor-pointer ${errors.nationality ? 'border-red-500' : 'border-white/10'}`}
                >
                    <option value="" disabled>Select Country</option>
                    {countries.map(c => (
                        <option key={c.code} value={c.code}>{c.flag} {c.name}</option>
                    ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
            </div>
          </div>

          {/* Names */}
          <div className="space-y-4">
            <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300">Given / First Name</label>
                <input 
                    name="firstName"
                    type="text" 
                    value={formData.firstName}
                    onChange={handleChange}
                    className={`w-full rounded-xl border bg-input py-3.5 px-4 text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all ${errors.firstName ? 'border-red-500' : 'border-white/10'}`}
                />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300">Surname / Last Name</label>
                <input 
                    name="lastName"
                    type="text" 
                    value={formData.lastName}
                    onChange={handleChange}
                    className={`w-full rounded-xl border bg-input py-3.5 px-4 text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all ${errors.lastName ? 'border-red-500' : 'border-white/10'}`}
                />
            </div>
          </div>

          {/* DOB */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-300">Date of Birth (Year/Month/Day)</label>
            <div className="grid grid-cols-3 gap-3">
                <input 
                    name="dobYear"
                    type="number"
                    placeholder="YYYY" 
                    value={formData.dobYear}
                    onChange={handleChange}
                    className={`w-full rounded-xl border bg-input py-3.5 px-4 text-white placeholder-gray-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-center ${errors.dobYear ? 'border-red-500' : 'border-white/10'}`}
                    maxLength={4}
                />
                 <input 
                    name="dobMonth"
                    type="number"
                    placeholder="MM" 
                    value={formData.dobMonth}
                    onChange={handleChange}
                    className={`w-full rounded-xl border bg-input py-3.5 px-4 text-white placeholder-gray-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-center ${errors.dobMonth ? 'border-red-500' : 'border-white/10'}`}
                    maxLength={2}
                    max={12}
                />
                 <input 
                    name="dobDay"
                    type="number"
                    placeholder="DD" 
                    value={formData.dobDay}
                    onChange={handleChange}
                    className={`w-full rounded-xl border bg-input py-3.5 px-4 text-white placeholder-gray-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-center ${errors.dobDay ? 'border-red-500' : 'border-white/10'}`}
                    maxLength={2}
                    max={31}
                />
            </div>
            {(errors.dobYear || errors.dobMonth || errors.dobDay) && (
                 <p className="text-sm font-medium text-red-500 animate-in fade-in slide-in-from-top-1 duration-200">
                     Please enter a valid day
                 </p>
            )}
          </div>

          {/* Address Section */}
          <div className="pt-4 border-t border-white/5 space-y-4">
            <h3 className="text-lg font-bold text-white">Residential Address</h3>
            <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300">Address Line 1</label>
                <input 
                    name="line1"
                    type="text" 
                    placeholder="Street, number"
                    value={address.line1}
                    onChange={handleAddressChange}
                    className={`w-full rounded-xl border bg-input py-3.5 px-4 text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all ${errors.line1 ? 'border-red-500' : 'border-white/10'}`}
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-300">City</label>
                    <input 
                        name="city"
                        type="text" 
                        value={address.city}
                        onChange={handleAddressChange}
                        className={`w-full rounded-xl border bg-input py-3.5 px-4 text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all ${errors.city ? 'border-red-500' : 'border-white/10'}`}
                    />
                </div>
                 <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-300">Postal Code</label>
                    <input 
                        name="postalCode"
                        type="text" 
                        value={address.postalCode}
                        onChange={handleAddressChange}
                        className={`w-full rounded-xl border bg-input py-3.5 px-4 text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all ${errors.postalCode ? 'border-red-500' : 'border-white/10'}`}
                    />
                </div>
            </div>
          </div>

          {formError && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-center gap-3 text-red-400 animate-in fade-in slide-in-from-bottom-2">
                <AlertCircle size={20} className="flex-shrink-0" />
                <span className="text-sm font-medium">{formError}</span>
            </div>
          )}

          <div className="pt-2">
            <p className="text-xs text-gray-500 mb-4 text-center">By continuing, you agree that the above captured personal data is accurate.</p>
            <Button 
                type="submit" 
                fullWidth 
                className="bg-yellow-700 hover:bg-yellow-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg"
            >
                Continue
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
