"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, HeartPulse, Search, MapPin, PhoneCall, FileSpreadsheet } from "lucide-react";

export default function Features() {
  const featureList = [
    {
      id: 1,
      title: "AI Symptom Checker",
      desc: "Perform multi-step triage with our medical AI. Select symptoms, input severity levels, and receive clinical risk predictions and next-step recommendations.",
      icon: Search,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      title: "Instant SOS Broadcast",
      desc: "Activate the SOS button to instantly notify your emergency contacts via SMS, WhatsApp, and email, complete with your live GPS location coordinate card.",
      icon: PhoneCall,
      gradient: "from-rose-500 to-orange-500",
    },
    {
      id: 3,
      title: "Verified First Aid Library",
      desc: "Access immediate instruction cards for burns, CPR, fractures, snake bites, heat stroke, choking, bleeding, and electric shock without needing page loading.",
      icon: HeartPulse,
      gradient: "from-purple-500 to-indigo-500",
    },
    {
      id: 4,
      title: "Nearby Hospital Tracker",
      desc: "Locate matching critical care facilities in real-time. Review travel distance, hospital ratings, status, and get instant call links and directions.",
      icon: MapPin,
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      id: 5,
      title: "Dynamic Health Reports",
      desc: "Review your detailed medical triage logs. Generates summaries, risk levels, prescribed actions, and medicines with options to download reports.",
      icon: FileSpreadsheet,
      gradient: "from-cyan-500 to-indigo-500",
    },
    {
      id: 6,
      title: "Encrypted Health Profile",
      desc: "Keep blood groups, medications, allergies, and contacts secure. AuraHealth encrypts your profile client-side for absolute privacy.",
      icon: ShieldCheck,
      gradient: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <section id="features" className="py-24 bg-gray-50/50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            A Complete Medical Toolkit
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Features Designed to Save Lives
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            AuraHealth equips you with critical care AI and real-time medical tools so you can act immediately when seconds count.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureList.map((feat, i) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass dark:bg-slate-900/60 p-8 rounded-3xl relative overflow-hidden group hover:border-blue-500/20 dark:hover:border-blue-500/30 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/5"
            >
              {/* Decorative gradient corner */}
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${feat.gradient} opacity-5 group-hover:opacity-10 rounded-bl-[100px] transition-opacity duration-300`}></div>

              {/* Icon Container */}
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feat.gradient} text-white flex items-center justify-center mb-6 shadow-md shadow-blue-500/5 group-hover:scale-110 transition-transform duration-300`}>
                <feat.icon className="h-6 w-6" />
              </div>

              {/* Title & Desc */}
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                {feat.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
