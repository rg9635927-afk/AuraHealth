"use client";

import React from "react";
import { Message } from "@/types/health";
import { Sparkles, User, ChevronRight, FileText, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

interface ChatBubbleProps {
  message: Message;
  onViewReportClick?: (reportId: string) => void;
}

export default function ChatBubble({ message, onViewReportClick }: ChatBubbleProps) {
  const isUser = message.sender === "user";

  // Light-weight Markdown-like renderer for basic syntax (**bold**, *italics*, \n breaks, lists)
  const renderTextContent = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      // Check for bullet list
      if (line.startsWith("- ") || line.startsWith("* ")) {
        return (
          <li key={idx} className="ml-4 list-disc mb-1 text-sm leading-relaxed">
            {formatBoldItalic(line.substring(2))}
          </li>
        );
      }
      // Check for numbered list
      const numMatch = line.match(/^(\d+)\.\s(.*)/);
      if (numMatch) {
        return (
          <li key={idx} className="ml-4 list-decimal mb-1 text-sm leading-relaxed">
            {formatBoldItalic(numMatch[2])}
          </li>
        );
      }
      // Default paragraph
      return (
        <p key={idx} className="mb-2 text-sm leading-relaxed">
          {formatBoldItalic(line)}
        </p>
      );
    });
  };

  const formatBoldItalic = (str: string) => {
    const parts = str.split(/(\*\*.*?\*\*|\*.*?\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index} className="font-extrabold">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("*") && part.endsWith("*")) {
        return <em key={index} className="italic">{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex w-full items-start space-x-3 my-4 ${isUser ? "justify-end" : "justify-start"}`}
    >
      {/* Assistant Avatar */}
      {!isUser && (
        <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white shadow-md shadow-blue-500/10 shrink-0">
          <Sparkles className="h-4 w-4" />
        </div>
      )}

      {/* Bubble Container */}
      <div className={`max-w-[75%] flex flex-col space-y-1.5`}>
        {/* Timestamp */}
        <span className={`text-[9px] text-gray-400 font-medium px-1 ${isUser ? "self-end" : "self-start"}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>

        {/* Message Bubble Body */}
        <div
          className={`px-4 py-3 rounded-2xl shadow-sm ${
            isUser
              ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-tr-none"
              : "bg-slate-900 dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 text-gray-800 dark:text-slate-200 rounded-tl-none"
          }`}
        >
          {renderTextContent(message.text)}

          {/* Embedded Report block (if available) */}
          {message.isReport && message.reportData && (
            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-purple-500" />
                  <span className="text-xs font-bold text-gray-800 dark:text-white">AI Health Assessment</span>
                </div>
                <span
                  className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                    message.reportData.riskLevel === "High"
                      ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
                      : message.reportData.riskLevel === "Medium"
                      ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                      : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                  }`}
                >
                  {message.reportData.riskLevel} Risk
                </span>
              </div>

              {message.reportData.riskLevel === "High" && (
                <div className="bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-950/40 p-2 rounded-xl flex items-start space-x-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 text-red-500 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-red-700 dark:text-red-400 font-medium">
                    This risk level suggests immediate clinical attention. Call nearby hospitals or emergency dispatch.
                  </p>
                </div>
              )}

              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                {message.reportData.summary}
              </p>

              <button
                onClick={() => onViewReportClick?.(message.reportData!.id)}
                className="flex items-center justify-center space-x-1 py-1.5 w-full bg-slate-100 dark:bg-slate-800/80 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                <span>View Full Report</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 flex items-center justify-center border border-gray-200 dark:border-slate-700 shrink-0">
          <User className="h-4 w-4" />
        </div>
      )}
    </motion.div>
  );
}
