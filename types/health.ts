export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  email?: string;
  notes?: string;
}

export interface Medication {
  name: string;
  dosage: string;
  frequency: string;
}

export interface HealthReport {
  id: string;
  date: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  summary: string;
  symptoms: string[];
  recommendations: string[];
  medicines: Medication[];
}

export interface Hospital {
  id: string;
  name: string;
  distance: string;
  rating: number;
  address: string;
  phone: string;
  lat: number;
  lng: number;
  busyLevel: 'Low' | 'Moderate' | 'High';
}

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
  isReport?: boolean;
  reportData?: HealthReport;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  bloodGroup: string;
  dob: string;
  gender: string;
  allergies: string[];
  medications: string[];
  conditions: string[];
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelation: string;
}

export interface AppSettings {
  darkMode: boolean;
  language: 'English' | 'Spanish' | 'Hindi' | 'French';
  notifications: boolean;
  biometricLogin: boolean;
  locationAccess: boolean;
}
