"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppState } from "@/hooks/useAppState";
import { HealthReport } from "@/types/health";
import DashboardCard from "@/components/DashboardCard";
import {
  Search,
  Activity,
  HeartPulse,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  FileText,
  Calendar,
  Sparkles,
  Info
} from "lucide-react";

const PRESET_SYMPTOMS = [
  { name: "Fever", category: "General" },
  { name: "Fatigue", category: "General" },
  { name: "Headache", category: "General" },
  { name: "Dry Cough", category: "Respiratory" },
  { name: "Shortness of Breath", category: "Respiratory" },
  { name: "Chest Pain", category: "Cardiac" },
  { name: "Heartburn", category: "Digestive" },
  { name: "Stomach Bloating", category: "Digestive" },
  { name: "Sore Throat", category: "Respiratory" },
  { name: "Muscle Aches", category: "General" },
  { name: "Nausea", category: "Digestive" },
  { name: "Dizziness", category: "General" },
];

export default function SymptomCheckerPage() {
  const router = useRouter();
  const { addReport, profile } = useAppState();
  
  const [step, setStep] = useState(1);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [severity, setSeverity] = useState<"Mild" | "Moderate" | "Severe">("Mild");
  const [duration, setDuration] = useState("3-5 days");
  const [additionalNotes, setAdditionalNotes] = useState("");
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<HealthReport | null>(null);

  const toggleSymptom = (name: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]
    );
  };

  const handleStartAnalysis = () => {
    setIsAnalyzing(true);
    setStep(4);
    
    // Simulate AI diagnostic run
    setTimeout(() => {
      setIsAnalyzing(false);
      
      // Determine simulated diagnosis based on symptoms
      let condition = "Influenza-like Illness (Common Flu)";
      let riskLevel: "Low" | "Medium" | "High" = "Medium";
      let medicines = [
        { name: "Acetaminophen", dosage: "500mg", frequency: "Every 6 hours as needed for fever" },
        { name: "Warm Saline Gargles", dosage: "Twice daily", frequency: "Morning & Night" }
      ];
      let recommendations = [
        "Stay hydrated. Drink plenty of warm water or broth.",
        "Ensure full bed rest for the next 48 hours.",
        "Monitor blood oxygen levels twice daily."
      ];

      if (selectedSymptoms.includes("Chest Pain") || selectedSymptoms.includes("Shortness of Breath")) {
        condition = "Potential Cardiovascular Strain or Respiratory Angina";
        riskLevel = "High";
        medicines = [
          { name: "Aspirin", dosage: "81mg", frequency: "Chew one tablet immediately" },
          { name: "Oxygen Therapy support", dosage: "As needed", frequency: "Seek immediate emergency response" }
        ];
        recommendations = [
          "Seek IMMEDIATE clinical evaluation or emergency dispatch support.",
          "Restrict all physical exertion; rest sitting upright.",
          "Keep emergency contacts and Sarah Carter notified."
        ];
      } else if (selectedSymptoms.includes("Heartburn") || selectedSymptoms.includes("Stomach Bloating")) {
        condition = "Gastroesophageal Reflux (Acid Reflux)";
        riskLevel = "Low";
        medicines = [
          { name: "Antacid Chewables", dosage: "1000mg", frequency: "As needed after meals" },
          { name: "Famotidine", dosage: "20mg", frequency: "Once daily before dinner" }
        ];
        recommendations = [
          "Avoid lying flat for at least 2 hours after food intake.",
          "Limit acidic, chocolate, and carbonated items.",
          "Sip cold chamomile tea to soothe throat lining."
        ];
      }

      const newReport: HealthReport = {
        id: `REP-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toISOString().split("T")[0],
        riskLevel,
        summary: `Triage analysis for symptoms (${selectedSymptoms.join(", ")}) indicating probable ${condition}. Symptom severity is graded as ${severity} over a period of ${duration}.`,
        symptoms: selectedSymptoms,
        recommendations,
        medicines,
      };

      setAnalysisResult(newReport);
      setStep(5);
    }, 2500);
  };

  const handleSaveReport = () => {
    if (analysisResult) {
      addReport(analysisResult);
      router.push("/dashboard/reports");
    }
  };

  const handleReset = () => {
    setStep(1);
    setSelectedSymptoms([]);
    setSeverity("Mild");
    setDuration("3-5 days");
    setAdditionalNotes("");
    setAnalysisResult(null);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Progress Tracker bar */}
      {step < 5 && (
        <div className="flex justify-between items-center px-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center space-x-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  step === s
                    ? "bg-blue-600 text-white font-extrabold"
                    : step > s
                    ? "bg-emerald-500 text-white"
                    : "bg-gray-100 dark:bg-slate-800 text-gray-400"
                }`}
              >
                {s}
              </div>
              <span className={`text-xs font-bold ${step === s ? "text-blue-600 dark:text-blue-400" : "text-gray-400"}`}>
                {s === 1 ? "Select Symptoms" : s === 2 ? "Severity & Time" : "Medical Details"}
              </span>
              {s < 3 && <div className="h-0.5 w-12 bg-gray-200 dark:bg-slate-800"></div>}
            </div>
          ))}
        </div>
      )}

      {/* Step 1: Select Symptoms */}
      {step === 1 && (
        <DashboardCard hoverEffect={false} className="space-y-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center space-x-2">
              <Search className="h-5 w-5 text-blue-500" />
              <span>What symptoms are you experiencing?</span>
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Select all options that describe your current physiological state.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {PRESET_SYMPTOMS.map((sym) => {
              const isSelected = selectedSymptoms.includes(sym.name);
              return (
                <button
                  key={sym.name}
                  onClick={() => toggleSymptom(sym.name)}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between h-24 ${
                    isSelected
                      ? "bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400"
                      : "border-gray-100 dark:border-slate-800/80 hover:bg-gray-50 dark:hover:bg-slate-900"
                  }`}
                >
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{sym.category}</span>
                  <span className="text-sm font-semibold text-gray-800 dark:text-white">{sym.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-4 border-t border-gray-100 dark:border-slate-800/80">
            <button
              onClick={() => setStep(2)}
              disabled={selectedSymptoms.length === 0}
              className="flex items-center space-x-1.5 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-xl hover:opacity-95 shadow-md shadow-blue-500/10 disabled:opacity-50 disabled:pointer-events-none"
            >
              <span>Continue</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </DashboardCard>
      )}

      {/* Step 2: Severity and Duration */}
      {step === 2 && (
        <DashboardCard hoverEffect={false} className="space-y-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center space-x-2">
              <Activity className="h-5 w-5 text-blue-500" />
              <span>Describe the Severity and Duration</span>
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              This helps the AI evaluate immediate urgency.
            </p>
          </div>

          <div className="space-y-6">
            {/* Severity Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Overall Severity
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(["Mild", "Moderate", "Severe"] as const).map((sev) => (
                  <button
                    key={sev}
                    type="button"
                    onClick={() => setSeverity(sev)}
                    className={`py-3 rounded-2xl border text-center text-sm font-bold transition-all ${
                      severity === sev
                        ? sev === "Severe"
                          ? "bg-red-500/10 border-red-500 text-red-600 dark:text-red-400"
                          : sev === "Moderate"
                          ? "bg-amber-500/10 border-amber-500 text-amber-600 dark:text-amber-400"
                          : "bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400"
                        : "border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-900"
                    }`}
                  >
                    {sev}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                How long has this been occurring?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {["Less than 24h", "1-2 days", "3-5 days", "1+ week"].map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => setDuration(dur)}
                    className={`py-3 rounded-2xl border text-center text-xs font-bold transition-all ${
                      duration === dur
                        ? "bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400"
                        : "border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-900"
                    }`}
                  >
                    {dur}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-6 border-t border-gray-100 dark:border-slate-800/80">
            <button
              onClick={() => setStep(1)}
              className="flex items-center space-x-1 px-4 py-2 border border-gray-100 dark:border-slate-800 text-gray-600 dark:text-gray-400 text-sm font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-slate-900"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => setStep(3)}
              className="flex items-center space-x-1.5 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-xl hover:opacity-95 shadow-md shadow-blue-500/10"
            >
              <span>Continue</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </DashboardCard>
      )}

      {/* Step 3: Medical Details */}
      {step === 3 && (
        <DashboardCard hoverEffect={false} className="space-y-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center space-x-2">
              <HeartPulse className="h-5 w-5 text-blue-500" />
              <span>Confirm Medical Background</span>
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Verify pre-existing records to improve analysis accuracy.
            </p>
          </div>

          <div className="space-y-4">
            {/* Auto-filled details reminder */}
            <div className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-950/40 p-4 rounded-2xl flex items-start space-x-3">
              <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-blue-800 dark:text-blue-300">Synchronized Profile Records</p>
                <p className="text-[10px] text-blue-600/80 dark:text-blue-400/80 leading-relaxed mt-0.5">
                  Pre-existing conditions (<strong>{profile.conditions.join(", ")}</strong>) and allergies (<strong>{profile.allergies.join(", ")}</strong>) have been retrieved from your secure profile and appended to the AI request.
                </p>
              </div>
            </div>

            {/* Additional notes input */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Additional Context or Specific Notes
              </label>
              <textarea
                rows={4}
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="List any details, like blood pressure readings or recent travels..."
                className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex justify-between pt-6 border-t border-gray-100 dark:border-slate-800/80">
            <button
              onClick={() => setStep(2)}
              className="flex items-center space-x-1 px-4 py-2 border border-gray-100 dark:border-slate-800 text-gray-600 dark:text-gray-400 text-sm font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-slate-900"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
            <button
              onClick={handleStartAnalysis}
              className="flex items-center space-x-1.5 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-xl hover:opacity-95 shadow-md shadow-blue-500/10"
            >
              <Sparkles className="h-4.5 w-4.5 animate-spin" style={{ animationDuration: "3s" }} />
              <span>Run AI Triage Checker</span>
            </button>
          </div>
        </DashboardCard>
      )}

      {/* Step 4: AI Analysis Loading */}
      {step === 4 && (
        <DashboardCard hoverEffect={false} className="flex flex-col items-center justify-center py-20 text-center space-y-6">
          <div className="relative w-20 h-20 flex items-center justify-center">
            {/* Spinning ring */}
            <div className="absolute inset-0 rounded-full border-4 border-gray-100 dark:border-slate-800"></div>
            <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>
            <Sparkles className="h-8 w-8 text-blue-500 animate-pulse" />
          </div>
          <div className="space-y-1 max-w-sm">
            <p className="text-lg font-bold text-gray-800 dark:text-white">AI Assistant is Analyzing</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Evaluating clinical history, cross-checking allergies against medications, and mapping condition risks.
            </p>
          </div>
        </DashboardCard>
      )}

      {/* Step 5: Diagnostic Results */}
      {step === 5 && analysisResult && (
        <DashboardCard hoverEffect={false} className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 dark:border-slate-800 pb-4 gap-3">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Report Ref: {analysisResult.id}</p>
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white mt-0.5">Triage Diagnostic Report</h2>
            </div>
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full ${
                analysisResult.riskLevel === "High"
                  ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 animate-pulse"
                  : analysisResult.riskLevel === "Medium"
                  ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                  : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
              }`}
            >
              {analysisResult.riskLevel} Risk Condition
            </span>
          </div>

          {/* Warning notice for High risk */}
          {analysisResult.riskLevel === "High" && (
            <div className="bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-950/40 p-4 rounded-2xl flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-red-800 dark:text-red-300">Urgent Alert</p>
                <p className="text-[10px] text-red-600/80 dark:text-red-400/80 leading-relaxed mt-0.5">
                  Cardiac or respiratory strain requires direct evaluation. Consider clicking the <strong>SOS dispatch button</strong> above or heading to Mercy General Hospital.
                </p>
              </div>
            </div>
          )}

          {/* Condition Summary */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Clinical Summary</h4>
            <p className="text-sm text-gray-700 dark:text-slate-300 leading-relaxed bg-gray-50 dark:bg-slate-900/50 p-4 rounded-2xl">
              {analysisResult.summary}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Recommendations */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Recommended Actions</h4>
              <ul className="space-y-2">
                {analysisResult.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs text-gray-600 dark:text-slate-400">
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Suggested medicines */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Suggested Relief Over-The-Counter</h4>
              <div className="space-y-2">
                {analysisResult.medicines.map((med, idx) => (
                  <div key={idx} className="bg-slate-900 dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 p-3 rounded-2xl">
                    <p className="text-xs font-extrabold text-gray-800 dark:text-white">{med.name} • <span className="font-semibold text-gray-400">{med.dosage}</span></p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{med.frequency}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row justify-between pt-6 border-t border-gray-100 dark:border-slate-800/80 gap-3">
            <button
              onClick={handleReset}
              className="flex items-center justify-center space-x-1 px-4 py-2.5 border border-gray-100 dark:border-slate-800 text-gray-600 dark:text-gray-400 text-xs font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-slate-900 transition-colors"
            >
              <span>Check New Symptoms</span>
            </button>
            <div className="flex gap-2 w-full sm:w-auto">
              <button
                onClick={() => router.push("/dashboard/hospitals")}
                className="flex-1 sm:flex-none justify-center items-center py-2.5 px-4 rounded-xl border border-gray-100 dark:border-slate-800 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-900 transition-colors"
              >
                Find Hospitals
              </button>
              <button
                onClick={handleSaveReport}
                className="flex-1 sm:flex-none justify-center items-center py-2.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold hover:opacity-95 shadow-md shadow-blue-500/10 active:scale-95 transition-all"
              >
                Save to Reports
              </button>
            </div>
          </div>
        </DashboardCard>
      )}
    </div>
  );
}
