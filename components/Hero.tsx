"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, Heart, Sparkles, Activity, FileText, ArrowRight } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  } as const;

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } },
  } as const;

  return (
    <div className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-white dark:from-slate-900/30 dark:via-slate-950 dark:to-slate-950">
      {/* Decorative Grid Patterns and Blurred Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/20 dark:bg-blue-600/10 rounded-full filter blur-3xl -z-10 animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-400/20 dark:bg-purple-600/10 rounded-full filter blur-3xl -z-10 animate-float"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col justify-center space-y-8"
          >
            {/* Tagline */}
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 px-3.5 py-1.5 rounded-full w-fit">
              <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                Next-Gen AI Emergency Care
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Instant AI Health Guidance. <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                Anytime. Anywhere.
              </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p variants={itemVariants} className="text-lg text-gray-600 dark:text-gray-300 max-w-xl">
              An intelligent clinical triage assistant designed for emergencies. Check symptoms, locate nearby hospitals, access verified first-aid instructions, and keep emergency contacts notified instantly.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:space-x-4 space-y-3 sm:space-y-0">
              <Link
                href="/dashboard/symptom-checker"
                className="group flex justify-center items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-8 py-3.5 rounded-2xl shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-200 active:scale-95 text-center"
              >
                <span>Check Symptoms AI</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/dashboard"
                className="flex justify-center items-center space-x-2 border border-gray-200 dark:border-gray-800 bg-slate-900/70 dark:bg-slate-900/50 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-800 dark:text-gray-200 font-semibold px-8 py-3.5 rounded-2xl transition-colors text-center"
              >
                <span>Launch App</span>
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div variants={itemVariants} className="pt-4 flex items-center space-x-6 border-t border-gray-100 dark:border-gray-900 w-fit">
              <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500 dark:text-gray-400">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-700"></div>
              <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500 dark:text-gray-400">
                <Heart className="h-5 w-5 text-rose-500 fill-rose-500 animate-pulse" />
                <span>Over 10,000+ Lives Protected</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column Visual Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 50 }}
            className="lg:col-span-5 relative flex justify-center items-center"
          >
            {/* Main Mockup Card representing a Phone or Web Portal */}
            <div className="w-80 h-[580px] bg-slate-900 rounded-[48px] p-3 shadow-2xl border-4 border-slate-800 dark:border-slate-700 relative overflow-hidden">
              {/* Camera Notch */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full z-20 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800 mr-8"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-800"></div>
              </div>

              {/* Phone Content Screen */}
              <div className="w-full h-full bg-slate-900 dark:bg-slate-950 rounded-[40px] pt-12 px-4 pb-4 overflow-y-auto space-y-4 text-left select-none relative scrollbar-none">
                {/* Simulated Header */}
                <div className="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-slate-800">
                  <div>
                    <p className="text-[10px] text-gray-400">Welcome back</p>
                    <p className="text-xs font-bold text-gray-800 dark:text-white">Alex Carter</p>
                  </div>
                  <div className="bg-red-100 dark:bg-red-950 text-red-500 p-2 rounded-xl text-xs font-bold animate-pulse">
                    SOS
                  </div>
                </div>

                {/* Simulated AI Assistant Speech */}
                <div className="bg-blue-50/70 dark:bg-blue-950/20 p-3 rounded-2xl border border-blue-100/50 dark:border-blue-950/50 space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-[10px] text-white font-bold">
                      AI
                    </div>
                    <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">Aura Assistant</span>
                  </div>
                  <p className="text-[10px] leading-relaxed text-gray-600 dark:text-slate-300">
                    "Based on your symptoms (fever, dry cough), I recommend resting and monitoring oxygen levels. Rest and take paracetamol. Should I contact your cardiologist Dr. Chen?"
                  </p>
                </div>

                {/* Simulated Triage Status Card */}
                <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-semibold text-gray-500">Triage Risk:</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300 font-bold">Medium Risk</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 h-1.5 rounded-full overflow-hidden">
                    <div className="w-2/3 bg-amber-500 h-full rounded-full"></div>
                  </div>
                </div>

                {/* Active Emergency Contacts list */}
                <div className="space-y-2">
                  <p className="text-[10px] font-bold text-gray-400">Emergency Contacts</p>
                  <div className="bg-slate-900 dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 p-2.5 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold">Sarah Carter</p>
                      <p className="text-[9px] text-gray-400">Spouse • Primary</p>
                    </div>
                    <div className="flex space-x-1.5">
                      <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                        <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold">💬</span>
                      </div>
                      <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">📞</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Nearby Hospital card */}
                <div className="bg-slate-900 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-2.5 rounded-xl space-y-1.5">
                  <div className="flex justify-between items-start">
                    <p className="text-[11px] font-bold">Mercy General Hospital</p>
                    <span className="text-[8px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400 font-semibold">Open</span>
                  </div>
                  <div className="flex justify-between items-center text-[9px] text-gray-400">
                    <span>📍 1.2 miles away</span>
                    <span>⭐ 4.8 Rating</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Floating Widgets */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -left-12 top-16 glass dark:bg-slate-900/80 border border-gray-200 dark:border-slate-800 p-3 rounded-2xl shadow-xl flex items-center space-x-3 max-w-[160px]"
            >
              <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg text-blue-600 dark:text-blue-400">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400">Heart Rate</p>
                <p className="text-xs font-bold text-gray-800 dark:text-white">72 BPM</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -right-8 bottom-24 glass dark:bg-slate-900/80 border border-gray-200 dark:border-slate-800 p-3 rounded-2xl shadow-xl flex items-center space-x-3 max-w-[170px]"
            >
              <div className="p-2 bg-purple-100 dark:bg-purple-900/40 rounded-lg text-purple-600 dark:text-purple-400">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400">Diagnosis</p>
                <p className="text-xs font-bold text-gray-800 dark:text-white">Report Generated</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
