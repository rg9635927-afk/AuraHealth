"use client";

import React from "react";
import { Hospital } from "@/types/health";
import { Star, MapPin, Phone, Compass, AlertCircle } from "lucide-react";
import DashboardCard from "./DashboardCard";

interface HospitalCardProps {
  hospital: Hospital;
  onDirectionsClick?: (hospital: Hospital) => void;
  onCallClick?: (hospital: Hospital) => void;
}

export default function HospitalCard({
  hospital,
  onDirectionsClick,
  onCallClick,
}: HospitalCardProps) {
  const busyConfig = {
    Low: {
      text: "Open • Low Wait",
      style: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400",
    },
    Moderate: {
      text: "Normal Activity",
      style: "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400",
    },
    High: {
      text: "Busy • Long Wait",
      style: "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400",
    },
  };

  const status = busyConfig[hospital.busyLevel];

  return (
    <DashboardCard className="flex flex-col h-full hover:border-blue-500/20">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-bold text-gray-900 dark:text-white text-base leading-snug truncate pr-2">
          {hospital.name}
        </h3>
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${status.style}`}>
          {status.text}
        </span>
      </div>

      <div className="flex items-center space-x-1.5 text-xs text-gray-400 mb-4">
        <div className="flex items-center text-amber-500">
          <Star className="h-3.5 w-3.5 fill-amber-500 mr-0.5" />
          <span className="font-bold text-gray-700 dark:text-gray-300">{hospital.rating}</span>
        </div>
        <span>•</span>
        <div className="flex items-center">
          <MapPin className="h-3.5 w-3.5 mr-0.5 text-gray-400" />
          <span>{hospital.distance} away</span>
        </div>
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-400 mb-6 flex-1 leading-relaxed">
        {hospital.address}
      </p>

      <div className="grid grid-cols-2 gap-3 mt-auto">
        <button
          onClick={() => onCallClick?.(hospital)}
          className="flex justify-center items-center space-x-1.5 py-2.5 rounded-xl border border-gray-100 dark:border-slate-800 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-900 transition-colors"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Call Desk</span>
        </button>
        <button
          onClick={() => onDirectionsClick?.(hospital)}
          className="flex justify-center items-center space-x-1.5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-semibold hover:opacity-95 shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-95 transition-all"
        >
          <Compass className="h-3.5 w-3.5" />
          <span>Directions</span>
        </button>
      </div>
    </DashboardCard>
  );
}
