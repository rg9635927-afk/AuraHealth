"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppState } from "@/hooks/useAppState";
import HealthCard from "@/components/HealthCard";
import EmergencyButton from "@/components/EmergencyButton";
import DashboardCard from "@/components/DashboardCard";
import {
  Activity,
  Heart,
  Droplet,
  ArrowRight,
  ShieldCheck,
  Phone,
  FileText,
  TrendingUp,
  Download,
  AlertCircle
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const { profile, reports, contacts } = useAppState();

  // Simulated chart data
  const heartRateData = [
    { name: "Mon", value: 68 },
    { name: "Tue", value: 74 },
    { name: "Wed", value: 71 },
    { name: "Thu", value: 75 },
    { name: "Fri", value: 69 },
    { name: "Sat", value: 73 },
    { name: "Sun", value: 72 },
  ];

  const oxygenData = [
    { name: "Mon", value: 97 },
    { name: "Tue", value: 98 },
    { name: "Wed", value: 98 },
    { name: "Thu", value: 97 },
    { name: "Fri", value: 99 },
    { name: "Sat", value: 98 },
    { name: "Sun", value: 98 },
  ];

  const bpData = [
    { name: "Mon", value: 124 },
    { name: "Tue", value: 122 },
    { name: "Wed", value: 121 },
    { name: "Thu", value: 119 },
    { name: "Fri", value: 123 },
    { name: "Sat", value: 120 },
    { name: "Sun", value: 120 },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gradient-to-r from-blue-600/5 to-purple-600/5 dark:from-blue-600/10 dark:to-purple-600/10 border border-blue-500/10 dark:border-blue-500/20 p-6 rounded-3xl gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white">
            Hello, {profile.name.split(" ")[0]}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Welcome back to AuraHealth. Your vital metrics look stable today, and your contacts are synced.
          </p>
        </div>
        <Link
          href="/dashboard/symptom-checker"
          className="flex items-center space-x-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:opacity-95 shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-95 transition-all self-stretch md:self-auto text-center justify-center shrink-0"
        >
          <span>Diagnose Symptoms</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Grid: SOS Button & Health Score & Contacts info */}
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* SOS Panel */}
        <div className="lg:col-span-4 flex flex-col h-full justify-between">
          <EmergencyButton />
        </div>

        {/* Health Score Panel */}
        <DashboardCard className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Health Wellness Score</h3>
            <div className="flex items-center space-x-6 mt-6">
              {/* Circular health score representation */}
              <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r="48"
                    stroke="rgba(139, 92, 246, 0.1)"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r="48"
                    stroke="url(#purpleBlueGrad)"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 48}
                    strokeDashoffset={(2 * Math.PI * 48) * (1 - 85 / 100)}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="purpleBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute text-center">
                  <span className="text-3xl font-black text-gray-900 dark:text-white">85</span>
                  <span className="text-[10px] text-gray-400 font-bold block">/100</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="inline-flex items-center space-x-1 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-0.5 rounded-full text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                  <TrendingUp className="h-3 w-3" />
                  <span>Good Status</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                  Your baseline cardiac data shows stable resting levels. Mild hypertension symptoms are managed.
                </p>
              </div>
            </div>
          </div>
          <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80 mt-6 text-xs text-gray-400 flex items-center space-x-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>Profile details are 100% HIPAA compliant and encrypted.</span>
          </div>
        </DashboardCard>

        {/* Primary Contact panel */}
        <DashboardCard className="lg:col-span-3 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Primary Responder</h3>
            {contacts.length > 0 ? (
              <div className="space-y-3 pt-2">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-base">
                  {contacts[0].name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-white">{contacts[0].name}</p>
                  <p className="text-[10px] text-gray-400">{contacts[0].relationship} • Primary</p>
                </div>
                <a
                  href={`tel:${contacts[0].phone}`}
                  className="flex items-center justify-center space-x-1.5 py-2 w-full rounded-xl bg-blue-500/10 text-blue-600 hover:bg-blue-500/15 text-xs font-bold transition-all"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call {contacts[0].name.split(" ")[0]}</span>
                </a>
              </div>
            ) : (
              <p className="text-xs text-gray-400">No emergency contacts configured.</p>
            )}
          </div>
          <Link
            href="/dashboard/contacts"
            className="text-xs font-bold text-blue-600 hover:text-blue-500 mt-4 block"
          >
            Manage emergency book →
          </Link>
        </DashboardCard>
      </div>

      {/* Health Vitals Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <HealthCard
          title="Heart Rate"
          value="72 BPM"
          subtext="Resting average"
          icon={Heart}
          trend={{ value: 4.2, isPositive: true }}
          chartData={heartRateData}
          color="blue"
        />
        <HealthCard
          title="Blood Oxygen"
          value="98%"
          subtext="Peripheral saturation"
          icon={Activity}
          trend={{ value: 0.5, isPositive: true }}
          chartData={oxygenData}
          color="emerald"
        />
        <HealthCard
          title="Systolic BP"
          value="120 mmHg"
          subtext="Systolic average"
          icon={Droplet}
          trend={{ value: 1.2, isPositive: false }}
          chartData={bpData}
          color="purple"
        />
      </div>

      {/* Recent Health Reports */}
      <DashboardCard hoverEffect={false}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-base font-extrabold text-gray-800 dark:text-white">Recent AI Health Reports</h3>
          <Link
            href="/dashboard/reports"
            className="text-xs font-bold text-blue-600 hover:text-blue-500"
          >
            View all logs →
          </Link>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-slate-800/80">
          {reports.map((rep) => (
            <div key={rep.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-start space-x-3">
                <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400 shrink-0">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-gray-800 dark:text-white">{rep.id}</span>
                    <span
                      className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        rep.riskLevel === "High"
                          ? "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300"
                          : rep.riskLevel === "Medium"
                          ? "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                          : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                      }`}
                    >
                      {rep.riskLevel} Risk
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-xl truncate sm:max-w-2xl">
                    {rep.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {rep.symptoms.map((s, idx) => (
                      <span key={idx} className="text-[9px] px-2 py-0.5 rounded bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 font-medium">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
                <span className="text-xs text-gray-400 font-semibold">{rep.date}</span>
                <Link
                  href={`/dashboard/reports?id=${rep.id}`}
                  className="flex items-center justify-center space-x-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-lg transition-colors w-full sm:w-auto text-center"
                >
                  <Download className="h-3 w-3" />
                  <span>Download</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>
    </div>
  );
}
