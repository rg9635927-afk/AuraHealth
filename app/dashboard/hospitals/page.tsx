"use client";

import React, { useState } from "react";
import { Hospital } from "@/types/health";
import HospitalCard from "@/components/HospitalCard";
import DashboardCard from "@/components/DashboardCard";
import { Search, Map, PhoneCall, Route, Navigation, Compass, AlertCircle } from "lucide-react";

const MOCK_HOSPITALS: Hospital[] = [
  {
    id: "hosp-1",
    name: "Mercy General Hospital",
    distance: "1.2 miles",
    rating: 4.8,
    address: "100 Medical Plaza Dr, East Cityville",
    phone: "+1 (555) 777-1000",
    lat: 160,
    lng: 150,
    busyLevel: "Low",
  },
  {
    id: "hosp-2",
    name: "St. Jude Memorial Clinic",
    distance: "2.8 miles",
    rating: 4.6,
    address: "404 Health Center Ave, North Gate",
    phone: "+1 (555) 777-2200",
    lat: 280,
    lng: 90,
    busyLevel: "High",
  },
  {
    id: "hosp-3",
    name: "City Urgent Care Center",
    distance: "4.1 miles",
    rating: 4.3,
    address: "78 Broad St, West Crossing",
    phone: "+1 (555) 777-3300",
    lat: 90,
    lng: 260,
    busyLevel: "Moderate",
  },
];

export default function HospitalsPage() {
  const [selectedHospId, setSelectedHospId] = useState<string>("hosp-1");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBusy, setFilterBusy] = useState<"All" | "Low" | "Moderate" | "High">("All");

  const activeHospital = MOCK_HOSPITALS.find((h) => h.id === selectedHospId) || MOCK_HOSPITALS[0];

  const filteredHospitals = MOCK_HOSPITALS.filter((h) => {
    const matchesSearch = h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBusy = filterBusy === "All" || h.busyLevel === filterBusy;
    return matchesSearch && matchesBusy;
  });

  const handleDirections = (h: Hospital) => {
    setSelectedHospId(h.id);
  };

  const handleCall = (h: Hospital) => {
    window.location.href = `tel:${h.phone}`;
  };

  return (
    <div className="space-y-6">
      {/* Title & Search bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white">Emergency Hospitals Finder</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Real-time critical care hospital locations, distance metrics, and wait times.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hospital name..."
              className="w-full sm:w-60 bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
          <select
            value={filterBusy}
            onChange={(e) => setFilterBusy(e.target.value as any)}
            className="bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-xs px-3 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="All">All Wait Levels</option>
            <option value="Low">Low Wait</option>
            <option value="Moderate">Normal Wait</option>
            <option value="High">Busy Wait</option>
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Hospital List */}
        <div className="lg:col-span-5 space-y-4 max-h-[calc(100vh-220px)] overflow-y-auto pr-1 scrollbar-none">
          {filteredHospitals.map((hosp) => {
            const isSelected = selectedHospId === hosp.id;
            return (
              <div
                key={hosp.id}
                onClick={() => setSelectedHospId(hosp.id)}
                className={`cursor-pointer transition-all ${
                  isSelected ? "ring-2 ring-blue-500 rounded-3xl" : ""
                }`}
              >
                <HospitalCard
                  hospital={hosp}
                  onDirectionsClick={handleDirections}
                  onCallClick={handleCall}
                />
              </div>
            );
          })}
          {filteredHospitals.length === 0 && (
            <p className="text-xs text-gray-400 text-center py-8">No matching hospitals located.</p>
          )}
        </div>

        {/* Right Column: Visual Styled Google Maps Placeholder */}
        <div className="lg:col-span-7">
          <DashboardCard hoverEffect={false} className="h-full flex flex-col justify-between p-4 overflow-hidden relative">
            {/* Map Canvas Frame */}
            <div className="relative w-full h-[400px] bg-slate-100 dark:bg-slate-950 rounded-2xl border border-gray-200 dark:border-slate-800/80 overflow-hidden">
              {/* Map grid lines background */}
              <div
                className="absolute inset-0 opacity-15 dark:opacity-5 bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)]"
                style={{ backgroundSize: "30px 30px" }}
              ></div>

              {/* Pulsating user GPS coordinate point */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                <div className="absolute w-12 h-12 bg-blue-500/20 rounded-full animate-ping"></div>
                <div className="absolute w-8 h-8 bg-blue-500/30 rounded-full animate-pulse-slow"></div>
                <div className="w-4.5 h-4.5 bg-blue-600 rounded-full border-2 border-white shadow-md relative z-10"></div>
                <span className="absolute top-6 whitespace-nowrap bg-slate-900/90 text-white text-[8px] font-black px-1.5 py-0.5 rounded-md">
                  You (Alex)
                </span>
              </div>

              {/* Hospital Pin Points */}
              {MOCK_HOSPITALS.map((hosp) => {
                const isActive = activeHospital.id === hosp.id;
                return (
                  <div
                    key={hosp.id}
                    className="absolute transition-transform duration-300"
                    style={{ top: `${hosp.lat}px`, left: `${hosp.lng}px` }}
                  >
                    <button
                      onClick={() => setSelectedHospId(hosp.id)}
                      className={`relative flex items-center justify-center ${
                        isActive ? "scale-125 z-25" : "scale-100 z-10"
                      }`}
                    >
                      <Navigation
                        className={`h-7 w-7 transform rotate-45 ${
                          isActive ? "text-purple-600 fill-purple-600" : "text-gray-400 fill-gray-300 dark:fill-slate-800"
                        }`}
                      />
                      <span className="absolute text-[8px] font-bold text-white mb-1.5">
                        {hosp.id === "hosp-1" ? "1" : hosp.id === "hosp-2" ? "2" : "3"}
                      </span>
                    </button>
                    <span
                      className={`absolute top-7 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-[9px] font-bold px-1.5 py-0.5 rounded-md border ${
                        isActive
                          ? "bg-purple-600 border-purple-500 text-white"
                          : "bg-slate-900 dark:bg-slate-900 border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      {hosp.name.split(" ")[0]}
                    </span>
                  </div>
                );
              })}

              {/* Simulated Route Drawing Path */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Dashed route line from center (user) to active hospital coordinates */}
                <line
                  x1="50%"
                  y1="50%"
                  x2={`${activeHospital.lng + 14}px`}
                  y2={`${activeHospital.lat + 14}px`}
                  stroke="#3b82f6"
                  strokeWidth="3.5"
                  strokeDasharray="6,6"
                  className="animate-[dash_2s_linear_infinite]"
                  style={{
                    strokeLinecap: "round",
                    opacity: 0.75,
                  }}
                />
              </svg>

              {/* Map Floating Controller */}
              <div className="absolute bottom-3 left-3 bg-slate-900/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-gray-100 dark:border-slate-800/80 text-[10px] font-bold text-gray-500 flex items-center space-x-1.5">
                <Compass className="h-4.5 w-4.5 text-blue-500 animate-spin" style={{ animationDuration: "10s" }} />
                <span>GPS LOCK STABLE • 3 satellites</span>
              </div>
            </div>

            {/* Map Actions Footer detail card */}
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-800/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="text-xs">
                <p className="font-extrabold text-gray-800 dark:text-white">Active Route: {activeHospital.name}</p>
                <p className="text-gray-400 mt-0.5">Est. Driving time: <strong>4 mins</strong> via Medical Plaza Dr.</p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={() => handleCall(activeHospital)}
                  className="flex-1 sm:flex-none py-2 px-4 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5 active:scale-95 shadow-md shadow-red-500/10"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Call Emergency</span>
                </button>
              </div>
            </div>
          </DashboardCard>
        </div>
      </div>
    </div>
  );
}
