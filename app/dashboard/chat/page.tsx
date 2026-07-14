"use client";

import React, { useState, useRef, useEffect } from "react";
import { useAppState } from "@/hooks/useAppState";
import { Message } from "@/types/health";
import ChatBubble from "@/components/ChatBubble";
import DashboardCard from "@/components/DashboardCard";
import {
  Sparkles,
  Send,
  Mic,
  Trash2,
  HelpCircle,
  AlertCircle,
  Volume2,
  VolumeX,
  X
} from "lucide-react";

const QUICK_PROMPTS = [
  "What is the first step of CPR?",
  "How to treat a second-degree burn?",
  "Recommended action for severe snake bite",
  "How to manage high blood pressure?",
];

export default function ChatPage() {
  const { chatMessages, addChatMessage, clearChat, profile } = useAppState();
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  // Voice Recording simulation state
  const [isListening, setIsListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom when new messages arrive
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // 1. Add User Message
    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text,
      timestamp: new Date(),
    };
    addChatMessage(userMsg);
    setInputText("");

    // 2. Trigger Typing animation
    setIsTyping(true);

    // 3. Simulate AI reply based on matching tokens
    setTimeout(() => {
      setIsTyping(false);
      let replyText = "I am processing your query. As an AI health assistant, I can check symptoms, but please consult a clinician in serious cases.";
      
      const query = text.toLowerCase();
      if (query.includes("cpr")) {
        replyText = "Here are the critical **CPR (Cardiopulmonary Resuscitation)** steps:\n\n1. **Call Emergency Services**: Call 911 or dispatch local emergency support immediately.\n2. **Check for Response**: Tap the patient's shoulders and ask loudly, 'Are you okay?'.\n3. **Perform Chest Compressions**: Place hands in the center of the chest and push down 2 inches deep at a rate of 100 to 120 compressions per minute.\n4. **Open Airway & Breathe**: If trained, deliver 2 rescue breaths after every 30 compressions.\n5. **Repeat**: Continue compressions until medical professionals arrive.";
      } else if (query.includes("burn")) {
        replyText = "For treating a **Second-Degree Burn**:\n\n- **Cool Water**: Run cool (not ice cold) water over the burn for 10 to 15 minutes.\n- **Do NOT Pop Blisters**: Intact blisters shield the skin from infection. If they pop, clean gently with mild soap.\n- **Apply Aloe or Gel**: Apply pure aloe vera gel or burn ointment.\n- **Wrap Loosely**: Cover the area loosely with a sterile, non-stick bandage.\n- **Pain Relievers**: Over-the-counter paracetamol/ibuprofen can help reduce pain and swelling.";
      } else if (query.includes("snake")) {
        replyText = "For **Snake Bites** (potential envenomation):\n\n- **STAY CALM**: Panicking increases heart rate, speeding up venom spread.\n- **Do NOT Cut or Suck**: Do not cut the wound or try to suck out venom. This is a dangerous myth.\n- **Keep Immobilized & Low**: Keep the bitten limb completely still and positioned below the level of the heart.\n- **Remove Constrictions**: Take off rings, watches, or tight clothing immediately as swelling will occur.\n- **Seek Antivenom**: Get the victim to a hospital emergency room immediately.";
      } else if (query.includes("blood pressure") || query.includes("hypertension")) {
        replyText = `Based on your profile data, you have reported **${profile.conditions.join(", ")}**. To manage blood pressure:\n\n- **Limit Sodium Intake**: Reduce daily salt to less than 1,500mg.\n- **Aerobic Workouts**: Perform 30 minutes of daily light walks.\n- **Stress Management**: Practice deep breathing or meditation for 10 minutes.\n- **Take Prescribed Meds**: Ensure regular intake of Lisinopril 10mg as listed in your health files.`;
      }

      const assistantMsg: Message = {
        id: Math.random().toString(),
        sender: "assistant",
        text: replyText,
        timestamp: new Date(),
      };
      addChatMessage(assistantMsg);
    }, 1500);
  };

  const startVoiceCapture = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setInputText("What are the first signs of heat stroke?");
    }, 2000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-w-4xl mx-auto">
      {/* Voice listening overlay */}
      {isListening && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex flex-col items-center justify-center z-50 text-white">
          <div className="relative flex items-center justify-center mb-6">
            <div className="absolute w-24 h-24 rounded-full bg-blue-500/20 animate-ping"></div>
            <div className="absolute w-18 h-18 rounded-full bg-blue-500/40 animate-pulse"></div>
            <div className="relative w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white">
              <Mic className="h-6 w-6" />
            </div>
          </div>
          <p className="text-sm font-bold uppercase tracking-wider">Listening...</p>
          <p className="text-xs text-slate-300 mt-1">Speak your question clearly</p>
          <button
            onClick={() => setIsListening(false)}
            className="mt-8 border border-white/20 hover:bg-slate-900/10 px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5"
          >
            <X className="h-4 w-4" />
            <span>Cancel</span>
          </button>
        </div>
      )}

      {/* Chat messages area */}
      <DashboardCard hoverEffect={false} className="flex-1 flex flex-col justify-between overflow-hidden relative">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800/80 pb-4 shrink-0">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-gray-800 dark:text-white">Aura AI Medical Advisor</h2>
              <p className="text-[10px] text-gray-400">HIPAA Compliant Assistant</p>
            </div>
          </div>
          <button
            onClick={clearChat}
            className="p-2 text-gray-400 hover:text-red-500 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-900/50"
            title="Clear Chat History"
          >
            <Trash2 className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Scroll Box */}
        <div className="flex-1 overflow-y-auto px-1 py-4 scrollbar-none space-y-4">
          {chatMessages.map((msg) => (
            <ChatBubble key={msg.id} message={msg} />
          ))}

          {/* AI Typing loader */}
          {isTyping && (
            <div className="flex items-center space-x-2 my-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white shrink-0">
                <Sparkles className="h-4.5 w-4.5 animate-spin" style={{ animationDuration: "4s" }} />
              </div>
              <div className="bg-gray-50 dark:bg-slate-900 px-4 py-3 rounded-2xl rounded-tl-none border border-gray-100 dark:border-slate-800/80 flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: "0ms" }}></span>
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: "300ms" }}></span>
              </div>
            </div>
          )}
          <div ref={scrollRef}></div>
        </div>

        {/* Suggested Quick Prompts Grid */}
        {chatMessages.length === 1 && !isTyping && (
          <div className="px-1 py-4 border-t border-gray-100 dark:border-slate-800/80 shrink-0">
            <p className="text-[10px] font-bold text-gray-400 uppercase mb-2.5 flex items-center space-x-1">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Suggested Medical Questions</span>
            </p>
            <div className="grid sm:grid-cols-2 gap-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSendMessage(prompt)}
                  className="p-2.5 rounded-xl border border-gray-100 dark:border-slate-800 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-slate-900/50 hover:border-blue-500/20 transition-all truncate"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Bar */}
        <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="flex items-center space-x-2"
          >
            {/* Voice Input button */}
            <button
              type="button"
              onClick={startVoiceCapture}
              className="p-3.5 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 text-gray-500 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-slate-900 hover:border-blue-500/10 transition-colors shrink-0"
              title="Voice Speech Search"
            >
              <Mic className="h-4.5 w-4.5" />
            </button>

            {/* TextInput */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask anything about first aid, burns, CPR..."
              className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />

            {/* Submit Send Button */}
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-95 active:scale-95 shadow-md shadow-blue-500/10 disabled:opacity-50 disabled:pointer-events-none transition-all shrink-0"
            >
              <Send className="h-4.5 w-4.5" />
            </button>
          </form>
        </div>
      </DashboardCard>
    </div>
  );
}
