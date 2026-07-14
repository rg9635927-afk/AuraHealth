"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export default function DashboardCard({
  children,
  className,
  hoverEffect = true,
}: DashboardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={hoverEffect ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={cn(
        "glass rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-slate-800/80 transition-all duration-300 relative overflow-hidden",
        hoverEffect && "hover:shadow-md hover:shadow-blue-500/5 hover:border-blue-500/10",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
