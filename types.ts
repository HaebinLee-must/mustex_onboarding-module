export enum Step {
  Account = 1,
  EmailVerify,
  Password,
  SignupComplete,
  KYCIntro,
  KYCPersonal,
  // KYCAddress removed - merged into Personal
  KYCDocuments,
  KYCPoA, // Optional/EU only
  KYCLiveness,
  Review,
  Dashboard
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode?: string;
  country: string;
}

export interface UserData {
  email: string;
  verificationLevel: 'L0' | 'L1' | 'L2';
  // Personal
  firstName?: string;
  lastName?: string;
  dob?: string;
  nationality?: string;
  residencyCountry?: string;
  // Address
  address?: Address;
  // Docs
  poaDoc?: File;
  documentType?: string; // e.g., 'passport', 'id_card'
  idDocFront?: File;
  idDocBack?: File;
  livenessStatus?: 'pending' | 'completed';
}

export interface StepProps {
  onNext: () => void;
  onBack?: () => void;
  updateData?: (data: Partial<UserData>) => void;
  userData?: UserData;
}
