import React, { useState } from 'react';
import { Button } from './Button';
import { StepProps } from '../types';
import { ArrowLeft } from 'lucide-react';

export const StepKYCAddress: React.FC<StepProps> = ({ onNext, onBack, updateData, userData }) => {
  const [address, setAddress] = useState({
    line1: userData?.address?.line1 || '',
    line2: userData?.address?.line2 || '',
    city: userData?.address?.city || '',
    state: userData?.address?.state || '',
    postalCode: userData?.address?.postalCode || '',
    country: userData?.address?.country || userData?.residencyCountry || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (updateData) {
        updateData({ address });
    }
    onNext();
  };

  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-500 max-w-[520px] mx-auto">
      <div className="bg-surface border border-white/5 rounded-2xl shadow-2xl p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Residential Address</h2>
            <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
            </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-400 ml-1" htmlFor="line1">Address Line 1</label>
                <input 
                    id="line1"
                    name="line1"
                    type="text" 
                    required
                    value={address.line1}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-input py-3 px-4 text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                    placeholder="Street address, P.O. box"
                />
            </div>

            <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-400 ml-1" htmlFor="line2">Address Line 2 (Optional)</label>
                <input 
                    id="line2"
                    name="line2"
                    type="text" 
                    value={address.line2}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-input py-3 px-4 text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                    placeholder="Apartment, suite, unit, building, floor"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 ml-1" htmlFor="city">City</label>
                    <input 
                        id="city"
                        name="city"
                        type="text" 
                        required
                        value={address.city}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/10 bg-input py-3 px-4 text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                    />
                </div>
                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 ml-1" htmlFor="state">State / Region</label>
                    <input 
                        id="state"
                        name="state"
                        type="text" 
                        required
                        value={address.state}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/10 bg-input py-3 px-4 text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 ml-1" htmlFor="postalCode">Postal Code</label>
                    <input 
                        id="postalCode"
                        name="postalCode"
                        type="text" 
                        required
                        value={address.postalCode}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/10 bg-input py-3 px-4 text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                    />
                </div>
                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 ml-1" htmlFor="country">Country</label>
                    <select 
                        id="country"
                        name="country"
                        required
                        value={address.country}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/10 bg-input py-3 px-4 text-white placeholder-gray-600 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all appearance-none"
                    >
                        <option value="" disabled>Select Country</option>
                        <option value="US">United States</option>
                        <option value="GB">United Kingdom</option>
                        <option value="CA">Canada</option>
                        <option value="DE">Germany</option>
                        <option value="FR">France</option>
                        <option value="JP">Japan</option>
                        <option value="KR">South Korea</option>
                    </select>
                </div>
            </div>

            <div className="pt-2">
                <Button type="submit" fullWidth>Next Step</Button>
            </div>
        </form>
      </div>
    </div>
  );
};
