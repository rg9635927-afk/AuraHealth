"use client";

import React, { useState } from "react";
import { useAppState } from "@/hooks/useAppState";
import { useForm } from "react-hook-form";
import DashboardCard from "@/components/DashboardCard";
import {
  User,
  ShieldCheck,
  Heart,
  BriefcaseMedical,
  Plus,
  X,
  AlertCircle
} from "lucide-react";

export default function ProfilePage() {
  const { profile, updateProfile } = useAppState();
  const [successMsg, setSuccessMsg] = useState("");

  // Allergy & Meds adding inputs
  const [newAllergy, setNewAllergy] = useState("");
  const [newMed, setNewMed] = useState("");
  const [newCondition, setNewCondition] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: profile.name,
      email: profile.email,
      phone: profile.phone,
      dob: profile.dob,
      gender: profile.gender,
      bloodGroup: profile.bloodGroup,
      emergencyContactName: profile.emergencyContactName,
      emergencyContactPhone: profile.emergencyContactPhone,
      emergencyContactRelation: profile.emergencyContactRelation,
    },
  });

  const onSubmit = (data: any) => {
    updateProfile(data);
    setSuccessMsg("Profile details updated successfully!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const removeAllergy = (idx: number) => {
    const updated = profile.allergies.filter((_, i) => i !== idx);
    updateProfile({ allergies: updated });
  };

  const addAllergy = () => {
    if (newAllergy.trim() && !profile.allergies.includes(newAllergy.trim())) {
      updateProfile({ allergies: [...profile.allergies, newAllergy.trim()] });
      setNewAllergy("");
    }
  };

  const removeMed = (idx: number) => {
    const updated = profile.medications.filter((_, i) => i !== idx);
    updateProfile({ medications: updated });
  };

  const addMed = () => {
    if (newMed.trim() && !profile.medications.includes(newMed.trim())) {
      updateProfile({ medications: [...profile.medications, newMed.trim()] });
      setNewMed("");
    }
  };

  const removeCondition = (idx: number) => {
    const updated = profile.conditions.filter((_, i) => i !== idx);
    updateProfile({ conditions: updated });
  };

  const addCondition = () => {
    if (newCondition.trim() && !profile.conditions.includes(newCondition.trim())) {
      updateProfile({ conditions: [...profile.conditions, newCondition.trim()] });
      setNewCondition("");
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white">Emergency Medical Profile</h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Configure vital metrics, pre-existing conditions, and allergies for clinical triage.
        </p>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 p-4 rounded-2xl flex items-center space-x-3 text-xs text-emerald-700 dark:text-emerald-400 font-bold">
          <ShieldCheck className="h-4.5 w-4.5" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Avatar Card & Vitals Quick View */}
        <div className="lg:col-span-4 space-y-6">
          <DashboardCard hoverEffect={false} className="text-center p-6 space-y-6">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 text-white font-extrabold text-3xl flex items-center justify-center shadow-lg">
                {profile.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <h2 className="text-base font-black text-gray-900 dark:text-white mt-4">{profile.name}</h2>
              <p className="text-[10px] text-gray-400 mt-0.5">{profile.email}</p>
            </div>

            {/* Quick blood info block */}
            <div className="bg-red-50/50 dark:bg-red-950/20 border border-red-100 dark:border-red-950/40 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Heart className="h-5 w-5 text-red-500 fill-red-500" />
                <div className="text-left">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Blood Group</p>
                  <p className="text-xs font-bold text-gray-800 dark:text-white">{profile.bloodGroup}</p>
                </div>
              </div>
              <span className="text-2xl font-black text-red-500">{profile.bloodGroup.slice(0, 2)}</span>
            </div>

            {/* Security tag */}
            <div className="bg-gray-50 dark:bg-slate-900/60 p-4 rounded-2xl flex items-start space-x-2 text-[10px] text-gray-500 leading-relaxed text-left">
              <ShieldCheck className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
              <span>
                Your health data is encrypted client-side in localStorage and dispatched to contacts only during active SOS situations.
              </span>
            </div>
          </DashboardCard>
        </div>

        {/* Right Column: Editable forms & tags */}
        <div className="lg:col-span-8 space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Personal Details */}
            <DashboardCard hoverEffect={false} className="space-y-4">
              <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Personal Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Full Name</label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.name && <p className="text-[9px] text-red-500 font-bold">{errors.name.message}</p>}
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Phone Number</label>
                  <input
                    {...register("phone", { required: "Phone is required" })}
                    className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.phone && <p className="text-[9px] text-red-500 font-bold">{errors.phone.message}</p>}
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Date of Birth</label>
                  <input
                    {...register("dob", { required: "DOB is required" })}
                    type="date"
                    className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Gender</label>
                  <select
                    {...register("gender")}
                    className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </DashboardCard>

            {/* Medical Info & Dynamic Tags */}
            <DashboardCard hoverEffect={false} className="space-y-6">
              <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Clinical Details</h3>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Blood group */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Select Blood Group</label>
                  <select
                    {...register("bloodGroup")}
                    className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="A-Positive">A-Positive (A+)</option>
                    <option value="A-Negative">A-Negative (A-)</option>
                    <option value="B-Positive">B-Positive (B+)</option>
                    <option value="B-Negative">B-Negative (B-)</option>
                    <option value="AB-Positive">AB-Positive (AB+)</option>
                    <option value="AB-Negative">AB-Negative (AB-)</option>
                    <option value="O-Positive">O-Positive (O+)</option>
                    <option value="O-Negative">O-Negative (O-)</option>
                  </select>
                </div>
              </div>

              {/* Dynamic tag additions for Allergies, Meds, Conditions */}
              <div className="space-y-4 border-t border-gray-100 dark:border-slate-800/80 pt-4">
                {/* Allergies list */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Known Allergies</label>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.allergies.map((alg, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center space-x-1 px-3 py-1 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-xl text-xs font-semibold border border-red-100 dark:border-red-950/30"
                      >
                        <span>{alg}</span>
                        <button type="button" onClick={() => removeAllergy(idx)} className="hover:text-red-800">
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-2 max-w-sm mt-2">
                    <input
                      type="text"
                      value={newAllergy}
                      onChange={(e) => setNewAllergy(e.target.value)}
                      placeholder="e.g. Aspirin, Soy..."
                      className="bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs focus:outline-none w-full"
                    />
                    <button
                      type="button"
                      onClick={addAllergy}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-gray-700 dark:text-gray-300"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Medications list */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Current Medications</label>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.medications.map((med, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center space-x-1 px-3 py-1 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 rounded-xl text-xs font-semibold border border-blue-100 dark:border-blue-950/30"
                      >
                        <span>{med}</span>
                        <button type="button" onClick={() => removeMed(idx)} className="hover:text-blue-800">
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-2 max-w-sm mt-2">
                    <input
                      type="text"
                      value={newMed}
                      onChange={(e) => setNewMed(e.target.value)}
                      placeholder="e.g. Metformin 500mg..."
                      className="bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs focus:outline-none w-full"
                    />
                    <button
                      type="button"
                      onClick={addMed}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-gray-700 dark:text-gray-300"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Pre-existing conditions list */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Pre-existing Conditions</label>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.conditions.map((con, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center space-x-1 px-3 py-1 bg-purple-50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400 rounded-xl text-xs font-semibold border border-purple-100 dark:border-purple-950/30"
                      >
                        <span>{con}</span>
                        <button type="button" onClick={() => removeCondition(idx)} className="hover:text-purple-800">
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-2 max-w-sm mt-2">
                    <input
                      type="text"
                      value={newCondition}
                      onChange={(e) => setNewCondition(e.target.value)}
                      placeholder="e.g. Asthma, Arrhythmia..."
                      className="bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs focus:outline-none w-full"
                    />
                    <button
                      type="button"
                      onClick={addCondition}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-gray-700 dark:text-gray-300"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </DashboardCard>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold hover:opacity-95 shadow-md shadow-blue-500/10 active:scale-95 transition-all"
              >
                Save Profile
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
