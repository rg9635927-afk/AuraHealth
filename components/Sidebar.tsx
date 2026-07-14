"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppState } from "@/hooks/useAppState";
import {
  LayoutDashboard,
  Search,
  MessageSquare,
  HeartPulse,
  MapPin,
  FileSpreadsheet,
  Users,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  ShieldAlert,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { profile } = useAppState();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Symptom Checker", href: "/dashboard/symptom-checker", icon: Search },
    { name: "AI Health Chat", href: "/dashboard/chat", icon: MessageSquare },
    { name: "First Aid Library", href: "/dashboard/first-aid", icon: HeartPulse },
    { name: "Nearby Hospitals", href: "/dashboard/hospitals", icon: MapPin },
    { name: "Health Reports", href: "/dashboard/reports", icon: FileSpreadsheet },
    { name: "Emergency Contacts", href: "/dashboard/contacts", icon: Users },
    { name: "My Profile", href: "/dashboard/profile", icon: User },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <aside
      className={`hidden md:flex flex-col h-screen fixed left-0 top-0 z-40 bg-slate-900 dark:bg-[#090d16] border-r border-gray-100 dark:border-slate-900 transition-all duration-300 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-gray-50 dark:border-slate-900/50">
        <Link href="/" className="flex items-center space-x-2 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-xl text-white shrink-0">
            <HeartPulse className="h-5 w-5" />
          </div>
          {!isCollapsed && (
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
              AuraHealth
            </span>
          )}
        </Link>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-gray-400 hover:text-blue-500 hover:bg-gray-50 dark:hover:bg-slate-900 p-1 rounded-lg"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* User Short Profile Info */}
      <div className="p-4 border-b border-gray-50 dark:border-slate-900/50">
        <div className="flex items-center space-x-3 overflow-hidden">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 text-white font-bold flex items-center justify-center shrink-0">
            {profile.name.split(" ").map(n => n[0]).join("")}
          </div>
          {!isCollapsed && (
            <div className="min-w-0">
              <p className="text-xs font-bold truncate text-gray-800 dark:text-white">{profile.name}</p>
              <p className="text-[10px] text-gray-400 truncate">{profile.email}</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1.5 scrollbar-none">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                isActive
                  ? "bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600 dark:text-blue-400 border-l-4 border-blue-500 font-bold"
                  : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-900/50 hover:text-gray-950 dark:hover:text-white"
              }`}
            >
              <item.icon
                className={`h-5 w-5 shrink-0 ${
                  isActive
                    ? "text-blue-500 dark:text-blue-400"
                    : "text-gray-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors"
                }`}
              />
              {!isCollapsed && <span className="truncate">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout Action */}
      <div className="p-3 border-t border-gray-50 dark:border-slate-900/50">
        <button
          onClick={() => router.push("/")}
          className="flex items-center space-x-3 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-gray-500 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-950/20 hover:text-red-600 dark:hover:text-red-400 transition-all"
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!isCollapsed && <span className="truncate">Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}
