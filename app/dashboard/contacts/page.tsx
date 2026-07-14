"use client";

import React, { useState } from "react";
import { useAppState } from "@/hooks/useAppState";
import { EmergencyContact } from "@/types/health";
import { useForm } from "react-hook-form";
import DashboardCard from "@/components/DashboardCard";
import {
  Users,
  Phone,
  MessageSquare,
  MessageCircle,
  Plus,
  Trash2,
  Edit2,
  X,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";

export default function ContactsPage() {
  const { contacts, addContact, updateContact, deleteContact } = useAppState();
  
  // Modals visibility states
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<EmergencyContact | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      relationship: "",
      phone: "",
      email: "",
      notes: "",
    },
  });

  const onAddSubmit = (data: any) => {
    addContact({
      name: data.name,
      relationship: data.relationship,
      phone: data.phone,
      email: data.email || undefined,
      notes: data.notes || undefined,
    });
    setIsAddOpen(false);
    reset();
  };

  const handleEditClick = (c: EmergencyContact) => {
    setEditingContact(c);
  };

  const onEditSubmit = (data: any) => {
    if (editingContact) {
      updateContact(editingContact.id, {
        name: data.name,
        relationship: data.relationship,
        phone: data.phone,
        email: data.email || undefined,
        notes: data.notes || undefined,
      });
      setEditingContact(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Add Contact Modal Dialog */}
      {isAddOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 dark:bg-slate-950 rounded-3xl border border-gray-100 dark:border-slate-800 p-6 max-w-md w-full space-y-6 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="font-extrabold text-gray-900 dark:text-white text-base">Add Emergency Contact</h3>
              <button
                onClick={() => setIsAddOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 dark:hover:bg-slate-900"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onAddSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Contact Name</label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    placeholder="Sarah Carter"
                    className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.name && <p className="text-[9px] text-red-500 font-bold">{errors.name.message}</p>}
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Relationship</label>
                  <input
                    {...register("relationship", { required: "Relationship is required" })}
                    placeholder="Spouse"
                    className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.relationship && <p className="text-[9px] text-red-500 font-bold">{errors.relationship.message}</p>}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Phone Number</label>
                <input
                  {...register("phone", { required: "Phone is required" })}
                  placeholder="+1 (555) 987-6543"
                  className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.phone && <p className="text-[9px] text-red-500 font-bold">{errors.phone.message}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Email Address (Optional)</label>
                <input
                  {...register("email")}
                  placeholder="sarah@mail.com"
                  type="email"
                  className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Notes (Optional)</label>
                <textarea
                  {...register("notes")}
                  placeholder="Cardiac ward authorization, backup keys..."
                  rows={2}
                  className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold hover:opacity-95 shadow-md"
              >
                Save Contact
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Edit Contact Modal Dialog */}
      {editingContact && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 dark:bg-slate-950 rounded-3xl border border-gray-100 dark:border-slate-800 p-6 max-w-md w-full space-y-6 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="font-extrabold text-gray-900 dark:text-white text-base">Edit Emergency Contact</h3>
              <button
                onClick={() => setEditingContact(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 dark:hover:bg-slate-900"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                onEditSubmit({
                  name: formData.get("name") as string,
                  relationship: formData.get("relationship") as string,
                  phone: formData.get("phone") as string,
                  email: formData.get("email") as string,
                  notes: formData.get("notes") as string,
                });
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Contact Name</label>
                  <input
                    name="name"
                    defaultValue={editingContact.name}
                    required
                    className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Relationship</label>
                  <input
                    name="relationship"
                    defaultValue={editingContact.relationship}
                    required
                    className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Phone Number</label>
                <input
                  name="phone"
                  defaultValue={editingContact.phone}
                  required
                  className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Email Address</label>
                <input
                  name="email"
                  defaultValue={editingContact.email || ""}
                  type="email"
                  className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Notes</label>
                <textarea
                  name="notes"
                  defaultValue={editingContact.notes || ""}
                  rows={2}
                  className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold hover:opacity-95 shadow-md"
              >
                Apply Changes
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white">Emergency Contacts Directory</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Priority contacts notified instantly during active SOS mode broadcasting.
          </p>
        </div>
        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center space-x-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:opacity-95 shadow-md shadow-blue-500/10 active:scale-95 transition-all self-stretch sm:self-auto justify-center"
        >
          <Plus className="h-4 w-4" />
          <span>Add Contact</span>
        </button>
      </div>

      {/* Warning notice */}
      <div className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-950/40 p-4 rounded-2xl flex items-start space-x-3">
        <AlertTriangle className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-bold text-blue-800 dark:text-blue-300">SOS Integration</p>
          <p className="text-[10px] text-blue-600/80 dark:text-blue-400/80 leading-relaxed mt-0.5">
            During an active SOS broadcast trigger, each contact below is notified with a customized SMS, WhatsApp coordinate card, and profile summary automatically. Ensure phone numbers carry accurate country codes.
          </p>
        </div>
      </div>

      {/* Contacts Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contacts.map((c) => {
          // Clean phone digits for wa.me link
          const cleanPhone = c.phone.replace(/[^\d+]/g, "");

          return (
            <DashboardCard key={c.id} className="flex flex-col justify-between hover:border-blue-500/20 min-h-[220px]">
              <div>
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm">
                      {c.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gray-800 dark:text-white leading-snug">{c.name}</h3>
                      <p className="text-[10px] text-gray-400 mt-0.5">{c.relationship}</p>
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => handleEditClick(c)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-gray-50 dark:hover:bg-slate-900"
                      title="Edit Contact"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => deleteContact(c.id)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                      title="Delete Contact"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5 text-xs text-gray-500 dark:text-gray-400">
                  <p>📞 {c.phone}</p>
                  {c.email && <p>✉️ {c.email}</p>}
                  {c.notes && <p className="italic text-[10px] text-gray-400 mt-1 leading-relaxed">"{c.notes}"</p>}
                </div>
              </div>

              {/* Action Buttons: Phone, WhatsApp, SMS */}
              <div className="grid grid-cols-3 gap-2 mt-6">
                <a
                  href={`tel:${c.phone}`}
                  className="flex items-center justify-center py-2 bg-blue-500/10 hover:bg-blue-500/15 text-blue-600 rounded-xl text-xs font-bold transition-all"
                  title="Call Phone"
                >
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href={`https://wa.me/${cleanPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center py-2 bg-emerald-500/10 hover:bg-emerald-500/15 text-emerald-600 rounded-xl text-xs font-bold transition-all"
                  title="Send WhatsApp"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={`sms:${c.phone}`}
                  className="flex items-center justify-center py-2 bg-purple-500/10 hover:bg-purple-500/15 text-purple-600 rounded-xl text-xs font-bold transition-all"
                  title="Send SMS"
                >
                  <MessageSquare className="h-4 w-4" />
                </a>
              </div>
            </DashboardCard>
          );
        })}
      </div>
    </div>
  );
}
