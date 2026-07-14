"use client";

import React, { useState } from "react";
import { useAppState } from "@/hooks/useAppState";
import DashboardCard from "@/components/DashboardCard";
import {
  Settings,
  Bell,
  Languages,
  ShieldCheck,
  Moon,
  Sun,
  Lock,
  Eye,
  CheckCircle2
} from "lucide-react";

export default function SettingsPage() {
  const { settings, updateSettings } = useAppState();
  const [success, setSuccess] = useState("");

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateSettings({ language: e.target.value as any });
    triggerSuccess("Language preference updated!");
  };

  const toggleNotifications = () => {
    updateSettings({ notifications: !settings.notifications });
    triggerSuccess(`Notifications ${!settings.notifications ? "enabled" : "disabled"}`);
  };

  const toggleLocation = () => {
    updateSettings({ locationAccess: !settings.locationAccess });
    triggerSuccess(`GPS Location broadcast ${!settings.locationAccess ? "enabled" : "disabled"}`);
  };

  const toggleBiometrics = () => {
    updateSettings({ biometricLogin: !settings.biometricLogin });
    triggerSuccess(`Biometric authorization ${!settings.biometricLogin ? "activated" : "deactivated"}`);
  };

  const triggerSuccess = (msg: string) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white">Account Settings</h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Customize application language preferences, dark mode interfaces, and security logs.
        </p>
      </div>

      {success && (
        <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 p-4 rounded-2xl flex items-center space-x-3 text-xs text-emerald-700 dark:text-emerald-400 font-bold">
          <CheckCircle2 className="h-4.5 w-4.5" />
          <span>{success}</span>
        </div>
      )}

      {/* Theme Settings */}
      <DashboardCard hoverEffect={false} className="space-y-4">
        <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center space-x-2">
          <Settings className="h-4 w-4" />
          <span>Interface Appearance</span>
        </h3>
        <div className="flex justify-between items-center py-2">
          <div>
            <p className="text-xs font-bold text-gray-800 dark:text-white">Dark Mode Theme</p>
            <p className="text-[10px] text-gray-400 mt-0.5">Toggle light or dark styling templates.</p>
          </div>
          <button
            onClick={() => updateSettings({ darkMode: !settings.darkMode })}
            className={`w-12 h-6.5 rounded-full p-1 transition-all ${
              settings.darkMode ? "bg-purple-600 flex justify-end" : "bg-gray-200 flex justify-start"
            }`}
          >
            <div className="w-4.5 h-4.5 bg-slate-900 rounded-full shadow-md flex items-center justify-center">
              {settings.darkMode ? (
                <Moon className="h-3 w-3 text-purple-600" />
              ) : (
                <Sun className="h-3 w-3 text-amber-500" />
              )}
            </div>
          </button>
        </div>
      </DashboardCard>

      {/* Localization Settings */}
      <DashboardCard hoverEffect={false} className="space-y-4">
        <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center space-x-2">
          <Languages className="h-4 w-4" />
          <span>Language & Locale</span>
        </h3>
        <div className="flex justify-between items-center py-2">
          <div>
            <p className="text-xs font-bold text-gray-800 dark:text-white">Default Interface Language</p>
            <p className="text-[10px] text-gray-400 mt-0.5">Applies translation mapping across portal sections.</p>
          </div>
          <select
            value={settings.language}
            onChange={handleLangChange}
            className="bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-xs px-3 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="English">English (US)</option>
            <option value="Spanish">Spanish (ES)</option>
            <option value="Hindi">Hindi (HN)</option>
            <option value="French">French (FR)</option>
          </select>
        </div>
      </DashboardCard>

      {/* Notifications Settings */}
      <DashboardCard hoverEffect={false} className="space-y-4">
        <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center space-x-2">
          <Bell className="h-4 w-4" />
          <span>Alert Notifications</span>
        </h3>
        <div className="flex justify-between items-center py-2">
          <div>
            <p className="text-xs font-bold text-gray-800 dark:text-white">System Push Notifications</p>
            <p className="text-[10px] text-gray-400 mt-0.5">Receive health reports and vitals alarms.</p>
          </div>
          <input
            type="checkbox"
            checked={settings.notifications}
            onChange={toggleNotifications}
            className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500/20 border-gray-300 dark:border-slate-800"
          />
        </div>
      </DashboardCard>

      {/* Privacy and location Settings */}
      <DashboardCard hoverEffect={false} className="space-y-4">
        <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center space-x-2">
          <Eye className="h-4 w-4" />
          <span>Privacy & Location</span>
        </h3>
        <div className="flex justify-between items-center py-2">
          <div>
            <p className="text-xs font-bold text-gray-800 dark:text-white">Location Broadcast Authorization</p>
            <p className="text-[10px] text-gray-400 mt-0.5">Attaches coordinates in emergency SOS cards.</p>
          </div>
          <input
            type="checkbox"
            checked={settings.locationAccess}
            onChange={toggleLocation}
            className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500/20 border-gray-300 dark:border-slate-800"
          />
        </div>
      </DashboardCard>

      {/* Encryption & Security logs */}
      <DashboardCard hoverEffect={false} className="space-y-4">
        <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center space-x-2">
          <Lock className="h-4 w-4" />
          <span>Security & Biometrics</span>
        </h3>
        
        <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-slate-800/80 pb-4">
          <div>
            <p className="text-xs font-bold text-gray-800 dark:text-white">FaceID / TouchID biometric login</p>
            <p className="text-[10px] text-gray-400 mt-0.5">Skip passwords on trusted mobile screens.</p>
          </div>
          <input
            type="checkbox"
            checked={settings.biometricLogin}
            onChange={toggleBiometrics}
            className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500/20 border-gray-300 dark:border-slate-800"
          />
        </div>

        <div className="flex items-start space-x-3 pt-2 text-[10px] text-gray-500 leading-relaxed">
          <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0" />
          <div>
            <p className="font-extrabold text-gray-700 dark:text-gray-300">256-bit Local Database Encryption</p>
            <p className="mt-0.5">
              All symptoms details, medical profiles, and contact registries are fully encrypted in compliance with local healthcare privacy acts.
            </p>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
}
