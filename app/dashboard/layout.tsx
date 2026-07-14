"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { useAppState } from "@/hooks/useAppState";
import {
  HeartPulse,
  LayoutDashboard,
  Search,
  MessageSquare,
  HeartPulse as FirstAidIcon,
  MapPin,
  FileSpreadsheet,
  Users,
  User,
  Settings,
  Bell,
  Sun,
  Moon,
  Menu,
  X,
  AlertOctagon,
  LogOut
} from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { sosActive, cancelSos, settings, updateSettings, profile } = useAppState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Symptoms", href: "/dashboard/symptom-checker", icon: Search },
    { name: "AI Chat", href: "/dashboard/chat", icon: MessageSquare },
    { name: "First Aid", href: "/dashboard/first-aid", icon: FirstAidIcon },
    { name: "Hospitals", href: "/dashboard/hospitals", icon: MapPin },
    { name: "Reports", href: "/dashboard/reports", icon: FileSpreadsheet },
    { name: "Contacts", href: "/dashboard/contacts", icon: Users },
    { name: "Profile", href: "/dashboard/profile", icon: User },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen flex bg-gray-50/30 dark:bg-[#090d16] transition-colors duration-300">
      {/* Permanent Desktop Sidebar */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-grow flex flex-col min-w-0 md:pl-64">
        {/* Urgent Pulsating SOS Alert Banner */}
        {sosActive && (
          <div className="bg-red-600 text-white px-4 py-2 text-center text-xs font-bold flex items-center justify-center space-x-3 z-50 sticky top-0 animate-pulse border-b border-red-700 shadow-lg">
            <AlertOctagon className="h-4 w-4 animate-bounce" />
            <span>
              EMERGENCY SOS BROADCAST ACTIVE • Gps coordinates, vitals & blood type ({profile.bloodGroup}) dispatched.
            </span>
            <button
              onClick={cancelSos}
              className="bg-slate-900 text-red-700 hover:bg-red-50 px-3 py-1 rounded-lg text-[10px] font-black uppercase transition-colors"
            >
              Cancel SOS
            </button>
          </div>
        )}

        {/* Dashboard Header */}
        <header className="h-16 glass-premium border-b border-gray-100 dark:border-slate-900 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6">
          {/* Left: Mobile menu toggle or Page Title */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1 text-gray-500 hover:text-blue-500 hover:bg-gray-100 dark:hover:bg-slate-900 rounded-lg focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
            <div className="hidden sm:block">
              <span className="text-xs text-gray-400 font-bold tracking-wider uppercase">Portal</span>
              <h2 className="text-sm font-black text-gray-800 dark:text-white capitalize">
                {pathname.split("/").pop() || "Overview"}
              </h2>
            </div>
            <div className="sm:hidden flex items-center space-x-1">
              <HeartPulse className="h-5 w-5 text-blue-500" />
              <span className="font-extrabold text-sm tracking-tight text-blue-500">Aura</span>
            </div>
          </div>

          {/* Right: Quick actions (Vitals flag, Dark toggle, Profile avatar) */}
          <div className="flex items-center space-x-4">
            {/* Quick blood info */}
            <div className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-xs font-bold border border-red-100 dark:border-red-950/30">
              <span className="text-[10px] uppercase font-bold tracking-wider">Group:</span>
              <span>{profile.bloodGroup}</span>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => updateSettings({ darkMode: !settings.darkMode })}
              className="p-2 rounded-xl text-gray-400 hover:text-blue-500 hover:bg-gray-50 dark:hover:bg-slate-900/50 transition-colors"
            >
              {settings.darkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            {/* Notifications Bell */}
            <button className="p-2 rounded-xl text-gray-400 hover:text-blue-500 hover:bg-gray-50 dark:hover:bg-slate-900/50 relative">
              <Bell className="h-4.5 w-4.5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500 ring-2 ring-white dark:ring-[#090d16]"></span>
            </button>

            {/* User Profile Avatar Link */}
            <Link
              href="/dashboard/profile"
              className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 text-white font-bold flex items-center justify-center text-xs"
            >
              {profile.name.split(" ").map(n => n[0]).join("")}
            </Link>
          </div>
        </header>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-gray-100 dark:border-slate-900 bg-slate-900 dark:bg-slate-950 p-4 space-y-2 flex flex-col z-30 shadow-lg">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-xl text-sm font-semibold ${
                    isActive
                      ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                      : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-900"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                router.push("/");
              }}
              className="flex items-center space-x-3 px-3 py-2 w-full rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
            >
              <LogOut className="h-5 w-5" />
              <span>Sign Out</span>
            </button>
          </div>
        )}

        {/* Main View Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-24 md:pb-8">
          {children}
        </main>
      </div>

      {/* Floating Mobile Bottom Navigation bar (Native feel) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/80 dark:bg-slate-950/80 backdrop-blur-lg border-t border-gray-100 dark:border-slate-900 flex justify-around py-2 px-1">
        <Link
          href="/dashboard"
          className={`flex flex-col items-center p-1.5 ${
            pathname === "/dashboard" ? "text-blue-600 dark:text-blue-400" : "text-gray-400"
          }`}
        >
          <LayoutDashboard className="h-5 w-5" />
          <span className="text-[9px] mt-0.5 font-bold">Overview</span>
        </Link>
        <Link
          href="/dashboard/symptom-checker"
          className={`flex flex-col items-center p-1.5 ${
            pathname === "/dashboard/symptom-checker" ? "text-blue-600 dark:text-blue-400" : "text-gray-400"
          }`}
        >
          <Search className="h-5 w-5" />
          <span className="text-[9px] mt-0.5 font-bold">Symptoms</span>
        </Link>
        <Link
          href="/dashboard/chat"
          className={`flex flex-col items-center p-1.5 ${
            pathname === "/dashboard/chat" ? "text-blue-600 dark:text-blue-400" : "text-gray-400"
          }`}
        >
          <MessageSquare className="h-5 w-5" />
          <span className="text-[9px] mt-0.5 font-bold">AI Chat</span>
        </Link>
        <Link
          href="/dashboard/first-aid"
          className={`flex flex-col items-center p-1.5 ${
            pathname === "/dashboard/first-aid" ? "text-blue-600 dark:text-blue-400" : "text-gray-400"
          }`}
        >
          <FirstAidIcon className="h-5 w-5" />
          <span className="text-[9px] mt-0.5 font-bold">First Aid</span>
        </Link>
        <Link
          href="/dashboard/contacts"
          className={`flex flex-col items-center p-1.5 ${
            pathname === "/dashboard/contacts" ? "text-blue-600 dark:text-blue-400" : "text-gray-400"
          }`}
        >
          <Users className="h-5 w-5" />
          <span className="text-[9px] mt-0.5 font-bold">SOS Contacts</span>
        </Link>
      </div>
    </div>
  );
}
