"use client";

import React, { useState } from "react";
import DashboardCard from "@/components/DashboardCard";
import {
  HeartPulse,
  Flame,
  Activity,
  Droplet,
  Frown,
  Skull,
  Zap,
  Sun,
  Search,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

const GUIDES = [
  {
    id: "cpr",
    title: "Cardiopulmonary Resuscitation (CPR)",
    category: "Cardiac",
    icon: HeartPulse,
    color: "text-red-500 bg-red-50 dark:bg-red-950/20 border-red-500/10",
    summary: "Cardiopulmonary resuscitation is an emergency procedure that combines chest compressions often with artificial ventilation to preserve brain function.",
    steps: [
      "Check Scene Safety: Ensure the area is safe for both you and the patient.",
      "Check Responsiveness: Tap their shoulder, shout 'Are you okay?'. Check for breathing.",
      "Call Emergency Support: Ask someone to call emergency dispatch and retrieve an AED.",
      "Position Hands: Place the heel of one hand in the center of the chest, other hand on top.",
      "Push Hard & Fast: Perform 30 chest compressions at 100-120 compressions/min, at least 2 inches deep.",
      "Rescue Breaths: If trained, tilt the head, pinch the nose, and deliver 2 rescue breaths. Repeat compressions.",
    ],
  },
  {
    id: "burns",
    title: "Burns (First & Second Degree)",
    category: "Trauma",
    icon: Flame,
    color: "text-orange-500 bg-orange-50 dark:bg-orange-950/20 border-orange-500/10",
    summary: "Quick response for heat-induced skin injuries to limit deeper tissue destruction and alleviate acute pain.",
    steps: [
      "Cool Immediately: Run cool water over the burn for 10-20 minutes. Do not use ice.",
      "Remove Jewelry: Gently slip off rings, bands, or tight items before swelling begins.",
      "Protect Blisters: Do not pop or pierce fluid blisters. Doing so exposes raw skin to pathogens.",
      "Moisturize & Soothe: Spread pure aloe vera gel or mild burn cream over the area.",
      "Bandage Loosely: Use sterile gauze. Keep tension low to avoid tearing tissue.",
      "Manage Pain: Take acetaminophen or ibuprofen for swelling.",
    ],
  },
  {
    id: "fracture",
    title: "Fractures & Bone Splints",
    category: "Orthopedic",
    icon: Activity,
    color: "text-blue-500 bg-blue-50 dark:bg-blue-950/20 border-blue-500/10",
    summary: "Immobilizing suspected bone breaks prevents further nerve, muscle, and vascular tissue damage.",
    steps: [
      "Control Bleeding: Apply pressure with clean gauze if the skin is torn.",
      "Immobilize the Area: Do not attempt to realign the bone. Splint the joint above and below the break.",
      "Apply Ice: Wrap ice in a towel to reduce swelling. Do not apply ice directly to skin.",
      "Treat for Shock: Lay the person flat, elevate feet 12 inches if possible, and cover with a blanket.",
      "Seek Professional Care: Keep the limb still until medical responders evaluate.",
    ],
  },
  {
    id: "bleeding",
    title: "Severe Bleeding Control",
    category: "Trauma",
    icon: Droplet,
    color: "text-rose-500 bg-rose-50 dark:bg-rose-950/20 border-rose-500/10",
    summary: "Stopping blood loss takes absolute priority to prevent hypovolemic shock and system collapse.",
    steps: [
      "Direct Pressure: Place clean cloth/gauze over the wound and apply firm, continuous pressure.",
      "Elevate Limb: Raise the bleeding extremity above heart level if no fracture is suspected.",
      "Add Layering: If blood seeps through, add more gauze on top. Do not remove the initial layer.",
      "Pressure Points: Press the main artery supplying blood to the limb if pressure doesn't suffice.",
      "Apply Tourniquet: For extreme limb wounds, place a tourniquet high and tight, noting the time.",
    ],
  },
  {
    id: "choking",
    title: "Choking (Heimlich Maneuver)",
    category: "Respiratory",
    icon: Frown,
    color: "text-amber-500 bg-amber-50 dark:bg-amber-950/20 border-amber-500/10",
    summary: "Clearing airway obstructions in conscious adults using standardized abdominal thrusts.",
    steps: [
      "Confirm Choking: Ask, 'Are you choking? Can you speak?'. Look for hands clutching the throat.",
      "Position Yourself: Stand behind the person. Wrap your arms around their waist.",
      "Make a Fist: Tuck your thumb in. Place the fist just above the navel, below the breastbone.",
      "Abdominal Thrusts: Grasp your fist with your other hand. Deliver quick, upward, and inward thrusts.",
      "Deliver Back Blows: Alternating 5 back blows with 5 abdominal thrusts can help dislodge.",
      "Unconscious Protocol: If the person passes out, lower them to the floor and start chest compressions.",
    ],
  },
  {
    id: "snake",
    title: "Snake Bite Treatment",
    category: "Toxic",
    icon: Skull,
    color: "text-purple-500 bg-purple-50 dark:bg-purple-950/20 border-purple-500/10",
    summary: "Immediate medical procedures for suspected venomous snake bites to delay venom dissemination.",
    steps: [
      "Stay Calm & Move Away: Move out of the snake's striking range immediately.",
      "Keep Limb Low & Still: Immobilize the bitten limb. Keep it below the level of the heart.",
      "Remove Jewelry: Take off rings, bracelets, and boots. Venom swelling can block circulation.",
      "Clean the Wound: Wash gently with soap and water. Cover with a clean dry dressing.",
      "DO NOT SUCK: Do not use suction, do not cut the bite, and do not apply ice or a tourniquet.",
      "Transport Immediately: Seek nearest clinical facility stocked with antivenom.",
    ],
  },
  {
    id: "electric",
    title: "Electric Shock Protocols",
    category: "Trauma",
    icon: Zap,
    color: "text-yellow-600 bg-yellow-50 dark:bg-yellow-950/20 border-yellow-500/10",
    summary: "Safe isolation and rescue frameworks for victims of high-voltage electric exposure.",
    steps: [
      "Do NOT Touch: Never touch the victim if they are still in contact with the electrical current.",
      "Shut Off Power: Turn off the main breaker or push the wire away using a dry wooden stick.",
      "Assess Vitals: Check for breathing and pulse. If absent, start CPR immediately.",
      "Treat Burns: Cover electrical entrance and exit wounds with clean, dry dressing.",
      "Seek Medical Help: Internal organ damage can occur even if external symptoms seem mild.",
    ],
  },
  {
    id: "heatstroke",
    title: "Heat Stroke Relief",
    category: "Environmental",
    icon: Sun,
    color: "text-amber-600 bg-amber-50 dark:bg-amber-950/20 border-amber-500/10",
    summary: "Rapid cooling procedures for heat stroke (body temperature > 104°F) to prevent brain and organ damage.",
    steps: [
      "Identify Symptoms: High body temp, altered mental state, hot dry skin, rapid pulse, headache.",
      "Move to Cool: Transfer the person to an air-conditioned room or deep shade immediately.",
      "Cool Rapidly: Spray with cool water, fan them, or place ice packs on the neck, armpits, and groin.",
      "Rehydrate Wisely: Only offer cool water if they are fully conscious. Avoid drinks with caffeine/alcohol.",
      "Monitor Breathing: Check vitals continuously until emergency services arrive.",
    ],
  },
];

export default function FirstAidPage() {
  const [selectedGuideId, setSelectedGuideId] = useState<string>("cpr");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredGuides = GUIDES.filter((g) =>
    g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeGuide = GUIDES.find((g) => g.id === selectedGuideId) || GUIDES[0];

  return (
    <div className="space-y-6">
      {/* Title & Search bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white">First Aid Emergency Guides</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Verified immediate care guidelines compiled by clinical advisors.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search first aid topics..."
            className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: List of Guides */}
        <div className="lg:col-span-5 space-y-3 max-h-[calc(100vh-220px)] overflow-y-auto pr-1 scrollbar-none">
          {filteredGuides.map((guide) => {
            const isSelected = selectedGuideId === guide.id;
            return (
              <button
                key={guide.id}
                onClick={() => setSelectedGuideId(guide.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start space-x-3.5 ${
                  isSelected
                    ? "bg-slate-900 dark:bg-slate-900 border-blue-500 shadow-md shadow-blue-500/5"
                    : "bg-slate-900 dark:bg-slate-900/60 border-gray-100 dark:border-slate-800/80 hover:bg-slate-900 dark:hover:bg-slate-900"
                }`}
              >
                <div className={`p-2.5 rounded-xl ${guide.color} border shrink-0`}>
                  <guide.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center space-x-2">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      {guide.category}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-800 dark:text-white mt-0.5 truncate">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">
                    {guide.summary}
                  </p>
                </div>
              </button>
            );
          })}
          {filteredGuides.length === 0 && (
            <p className="text-xs text-gray-400 text-center py-8">No matching first aid guides found.</p>
          )}
        </div>

        {/* Right Column: Detailed View Accordion Steps */}
        <div className="lg:col-span-7">
          <DashboardCard hoverEffect={false} className="h-full flex flex-col justify-between">
            <div className="space-y-6">
              {/* Active Guide Info */}
              <div className="flex items-start space-x-4 border-b border-gray-100 dark:border-slate-800 pb-4">
                <div className={`p-3 rounded-2xl ${activeGuide.color} border shrink-0`}>
                  <activeGuide.icon className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    {activeGuide.category} Care Protocol
                  </span>
                  <h2 className="text-lg font-black text-gray-900 dark:text-white mt-0.5">
                    {activeGuide.title}
                  </h2>
                </div>
              </div>

              {/* Disclaimer reminder */}
              <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 p-3 rounded-xl flex items-start space-x-2 text-[10px] text-amber-800 dark:text-amber-300">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Always ensure scene safety first. If the victim has a life-threatening pulse loss or severe shock, activate the SOS alert immediately or call emergency numbers.
                </p>
              </div>

              {/* Steps checklist */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Step-by-Step Response Checklist
                </h4>
                <div className="space-y-3">
                  {activeGuide.steps.map((step, index) => {
                    const [title, desc] = step.split(":");
                    return (
                      <div key={index} className="flex items-start space-x-3 bg-gray-50/50 dark:bg-slate-900/40 p-3 rounded-xl">
                        <div className="w-5 h-5 rounded-full bg-blue-500/10 dark:bg-blue-400/10 text-blue-600 dark:text-blue-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <div className="text-xs">
                          <strong className="text-gray-800 dark:text-white font-extrabold">{title}</strong>
                          {desc && <span className="text-gray-500 dark:text-gray-400">{desc}</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* AI Assistant query helper shortcuts */}
            <div className="pt-6 border-t border-gray-100 dark:border-slate-800/80 mt-8 flex flex-col sm:flex-row justify-between items-center gap-3">
              <p className="text-[10px] text-gray-400 text-center sm:text-left">
                Need details or have questions about medications? Ask our advisor.
              </p>
              <button
                onClick={() => {
                  // Direct to chat page and let them ask about the active topic
                  localStorage.setItem("chat_seed", `Tell me more details about treating ${activeGuide.title}`);
                  window.location.href = "/dashboard/chat";
                }}
                className="w-full sm:w-auto px-4 py-2 bg-slate-900 dark:bg-slate-900 text-white dark:text-slate-950 text-xs font-bold rounded-xl hover:opacity-90 transition-all text-center"
              >
                Query AI Advisor
              </button>
            </div>
          </DashboardCard>
        </div>
      </div>
    </div>
  );
}
