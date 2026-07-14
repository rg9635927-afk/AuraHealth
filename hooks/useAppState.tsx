"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { UserProfile, EmergencyContact, HealthReport, AppSettings, Message } from "@/types/health";

interface AppStateContextType {
  profile: UserProfile;
  updateProfile: (profile: Partial<UserProfile>) => void;
  contacts: EmergencyContact[];
  addContact: (contact: Omit<EmergencyContact, "id">) => void;
  updateContact: (id: string, contact: Partial<EmergencyContact>) => void;
  deleteContact: (id: string) => void;
  reports: HealthReport[];
  addReport: (report: HealthReport) => void;
  settings: AppSettings;
  updateSettings: (settings: Partial<AppSettings>) => void;
  sosActive: boolean;
  triggerSos: () => void;
  cancelSos: () => void;
  chatMessages: Message[];
  addChatMessage: (msg: Message) => void;
  clearChat: () => void;
}

const defaultProfile: UserProfile = {
  name: "Alex Carter",
  email: "alex.carter@healthlink.com",
  phone: "+1 (555) 234-5678",
  bloodGroup: "O-Negative",
  dob: "1992-08-14",
  gender: "Male",
  allergies: ["Penicillin", "Peanuts"],
  medications: ["Lisinopril 10mg (Daily)"],
  conditions: ["Mild Hypertension"],
  emergencyContactName: "Sarah Carter",
  emergencyContactPhone: "+1 (555) 987-6543",
  emergencyContactRelation: "Spouse",
};

const defaultContacts: EmergencyContact[] = [
  {
    id: "1",
    name: "Sarah Carter",
    relationship: "Spouse",
    phone: "+1 (555) 987-6543",
    email: "sarah.c@gmail.com",
    notes: "Primary emergency contact. Speaks English & Spanish.",
  },
  {
    id: "2",
    name: "Dr. Robert Chen",
    relationship: "Primary Care Physician",
    phone: "+1 (555) 123-4567",
    email: "r.chen@medcenter.org",
    notes: "Doctor at City General Hospital. Cardiologist.",
  },
  {
    id: "3",
    name: "Michael Carter",
    relationship: "Brother",
    phone: "+1 (555) 876-5432",
    notes: "Backup contact. Lives nearby.",
  },
];

const defaultReports: HealthReport[] = [
  {
    id: "REP-9082",
    date: "2026-07-10",
    riskLevel: "Low",
    summary: "Mild acid reflux and stomach discomfort reported. Likely linked to recent dietary changes. No acute respiratory or cardiac symptoms present.",
    symptoms: ["Heartburn", "Mild Nausea", "Stomach Bloating"],
    recommendations: [
      "Avoid lying down for 2 hours after meals.",
      "Limit spicy, acidic, and fatty foods.",
      "Stay well hydrated with warm water."
    ],
    medicines: [
      { name: "Famotidine", dosage: "20mg", frequency: "Once daily before dinner" },
      { name: "Antacid chewables", dosage: "As needed", frequency: "Max 4 times daily" }
    ],
  },
  {
    id: "REP-4311",
    date: "2026-06-25",
    riskLevel: "Medium",
    summary: "Moderate chest congestion, persistent cough, and a mild fever of 100.8°F. Oxygen levels normal. Advised to rest and monitor symptoms.",
    symptoms: ["Dry Cough", "Fever", "Fatigue", "Runny Nose"],
    recommendations: [
      "Monitor temperature and oxygen saturation levels every 6 hours.",
      "Perform warm saline gargles twice daily.",
      "Isolate and rest until fever resolves for 24 hours."
    ],
    medicines: [
      { name: "Acetaminophen", dosage: "500mg", frequency: "Every 6 hours as needed for fever" },
      { name: "Dextromethorphan syrup", dosage: "10ml", frequency: "Three times daily" }
    ],
  },
];

const defaultSettings: AppSettings = {
  darkMode: false,
  language: "English",
  notifications: true,
  biometricLogin: false,
  locationAccess: true,
};

const defaultChatMessages: Message[] = [
  {
    id: "init",
    sender: "assistant",
    text: "Hello! I am your AI Health Assistant. How can I help you today? You can describe any symptoms you are experiencing, ask first aid questions, or query health recommendations.",
    timestamp: new Date(Date.now() - 3600000),
  },
];

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [contacts, setContacts] = useState<EmergencyContact[]>(defaultContacts);
  const [reports, setReports] = useState<HealthReport[]>(defaultReports);
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [sosActive, setSosActive] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<Message[]>(defaultChatMessages);

  // Load from local storage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedProfile = localStorage.getItem("health_profile");
      const storedContacts = localStorage.getItem("health_contacts");
      const storedReports = localStorage.getItem("health_reports");
      const storedSettings = localStorage.getItem("health_settings");
      
      if (storedProfile) setProfile(JSON.parse(storedProfile));
      if (storedContacts) setContacts(JSON.parse(storedContacts));
      if (storedReports) setReports(JSON.parse(storedReports));
      if (storedSettings) {
        const parsedSettings = JSON.parse(storedSettings);
        setSettings(parsedSettings);
        
        // Sync Tailwind CSS Dark Class
        if (parsedSettings.darkMode) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }
    }
  }, []);

  // Update helper functions that save to state and localStorage
  const updateProfile = (updated: Partial<UserProfile>) => {
    setProfile((prev) => {
      const newVal = { ...prev, ...updated };
      localStorage.setItem("health_profile", JSON.stringify(newVal));
      return newVal;
    });
  };

  const addContact = (newContact: Omit<EmergencyContact, "id">) => {
    setContacts((prev) => {
      const newVal = [...prev, { ...newContact, id: Math.random().toString(36).substr(2, 9) }];
      localStorage.setItem("health_contacts", JSON.stringify(newVal));
      return newVal;
    });
  };

  const updateContact = (id: string, updated: Partial<EmergencyContact>) => {
    setContacts((prev) => {
      const newVal = prev.map((c) => (c.id === id ? { ...c, ...updated } : c));
      localStorage.setItem("health_contacts", JSON.stringify(newVal));
      return newVal;
    });
  };

  const deleteContact = (id: string) => {
    setContacts((prev) => {
      const newVal = prev.filter((c) => c.id !== id);
      localStorage.setItem("health_contacts", JSON.stringify(newVal));
      return newVal;
    });
  };

  const addReport = (newReport: HealthReport) => {
    setReports((prev) => {
      const newVal = [newReport, ...prev];
      localStorage.setItem("health_reports", JSON.stringify(newVal));
      return newVal;
    });
  };

  const updateSettings = (updated: Partial<AppSettings>) => {
    setSettings((prev) => {
      const newVal = { ...prev, ...updated };
      localStorage.setItem("health_settings", JSON.stringify(newVal));
      
      // Update Tailwind DOM dark class
      if (newVal.darkMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return newVal;
    });
  };

  const triggerSos = () => {
    setSosActive(true);
  };

  const cancelSos = () => {
    setSosActive(false);
  };

  const addChatMessage = (msg: Message) => {
    setChatMessages((prev) => [...prev, msg]);
  };

  const clearChat = () => {
    setChatMessages([
      {
        id: "init",
        sender: "assistant",
        text: "Hello! I am your AI Health Assistant. How can I help you today? You can describe any symptoms you are experiencing, ask first aid questions, or query health recommendations.",
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <AppStateContext.Provider
      value={{
        profile,
        updateProfile,
        contacts,
        addContact,
        updateContact,
        deleteContact,
        reports,
        addReport,
        settings,
        updateSettings,
        sosActive,
        triggerSos,
        cancelSos,
        chatMessages,
        addChatMessage,
        clearChat,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error("useAppState must be used within an AppStateProvider");
  }
  return context;
};
