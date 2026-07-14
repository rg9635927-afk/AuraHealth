"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, ClipboardList, Hospital, Star } from "lucide-react";

export default function Stats() {
  const statsList = [
    {
      id: 1,
      label: "Active Users protected",
      value: "500K+",
      icon: Users,
      color: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20",
    },
    {
      id: 2,
      label: "AI Triage Diagnostics",
      value: "2.4M+",
      icon: ClipboardList,
      color: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20",
    },
    {
      id: 3,
      label: "Partner Hospitals",
      value: "1,200+",
      icon: Hospital,
      color: "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20",
    },
    {
      id: 4,
      label: "Average User Rating",
      value: "4.9/5",
      icon: Star,
      color: "text-amber-500 bg-amber-50 dark:bg-amber-900/10",
    },
  ];

  return (
    <section className="py-12 bg-slate-900 dark:bg-slate-950 border-y border-gray-100 dark:border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {statsList.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left space-y-3 md:space-y-0 md:space-x-4 p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-slate-900/50 transition-colors"
            >
              <div className={`p-3 rounded-xl ${stat.color} flex items-center justify-center shrink-0`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                  {stat.value}
                </p>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mt-0.5">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
