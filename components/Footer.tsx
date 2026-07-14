"use client";

import React from "react";
import Link from "next/link";
import { HeartPulse, Globe, Activity, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-gray-100 dark:border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12">
          {/* Logo & Description */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-xl text-white">
                <HeartPulse className="h-5 w-5" />
              </div>
              <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                AuraHealth
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400 max-w-sm">
              Securing clinical support when seconds count. AuraHealth links advanced artificial intelligence with vital emergency action frameworks to protect you and your loved ones.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 flex items-center justify-center transition-colors">
                <Globe className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 flex items-center justify-center transition-colors">
                <Activity className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Application</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/dashboard" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/dashboard/symptom-checker" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                  Symptom Checker
                </Link>
              </li>
              <li>
                <Link href="/dashboard/first-aid" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                  First Aid Guide
                </Link>
              </li>
              <li>
                <Link href="/dashboard/hospitals" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                  Find Hospitals
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Info */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Newsletter</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Receive medical guides and wellness reports directly in your inbox.
            </p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-sm px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-full"
              />
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:shadow-lg transition-all active:scale-95 shrink-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer Alert */}
        <div className="border-t border-gray-200/50 dark:border-slate-800/80 py-6 text-center">
          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 p-4 rounded-2xl text-left max-w-4xl mx-auto flex items-start space-x-3">
            <span className="text-xl">⚠️</span>
            <p className="text-xs leading-relaxed text-amber-800 dark:text-amber-300">
              <strong>Medical Disclaimer:</strong> AuraHealth is an AI health assistant built to provide general first-aid guidance and clinical information. It is NOT a substitute for professional medical advice, clinical diagnosis, or emergency dispatch services. In a true life-threatening emergency, please contact 911 (or your local emergency services hotline) immediately.
            </p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-100 dark:border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} AuraHealth Inc. All rights reserved.</p>
          <div className="flex items-center space-x-1">
            <span>Made with</span>
            <Heart className="h-3 w-3 text-red-500 fill-red-500" />
            <span>for a safer tomorrow.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
