"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

export default function Home() {
  const testimonials = [
    {
      id: 1,
      quote: "AuraHealth saved my father's life. He was experiencing acute breathing issues, and the AI symptom tracker matched him with Mercy Hospital's cardiac team immediately while broadcasting the SOS details.",
      name: "Marcus Vance",
      role: "User since 2025",
      avatar: "MV",
    },
    {
      id: 2,
      quote: "The interactive CPR first-aid guide is absolutely brilliant. I used it when a coworker choked at dinner. The voice guide and step progress bar kept me calm and focused until paramedical staff arrived.",
      name: "Dr. Elena Rostova",
      role: "Clinical Practitioner",
      avatar: "ER",
    },
    {
      id: 3,
      quote: "As someone with type 1 diabetes and severe allergies, having my profile details encrypted and instantly accessible by scanning an emergency screen has given me immense peace of mind.",
      name: "Clara Finch",
      role: "Patient Advocate",
      avatar: "CF",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section (incorporates Mockup) */}
        <Hero />

        {/* Stats Section */}
        <Stats />

        {/* Features Section */}
        <Features />

        {/* Testimonials Section */}
        <section className="py-24 bg- dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
              <h2 className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                Stories of Impact
              </h2>
              <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Trusted by Thousands in Moments of Need
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Hear from patients, families, and healthcare professionals who use AuraHealth as their first line of response.
              </p>
            </div>

            {/* Testimonials Grid */}
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((t, idx) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="glass dark:bg-slate-900/40 p-8 rounded-3xl border border-gray-100 dark:border-slate-800/80 relative flex flex-col justify-between hover:shadow-lg transition-all duration-300"
                >
                  <Quote className="absolute top-6 right-8 h-8 w-8 text-blue-500/10 dark:text-blue-400/5 rotate-180" />
                  <div className="space-y-4">
                    <div className="flex items-center space-x-0.5 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 italic">
                      "{t.quote}"
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 mt-8 border-t border-gray-100 dark:border-slate-800/50 pt-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold flex items-center justify-center text-sm shadow-md">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">{t.name}</p>
                      <p className="text-xs text-gray-400 font-medium">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
