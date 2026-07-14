"use client";

import React from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import DashboardCard from "./DashboardCard";

interface HealthCardProps {
  title: string;
  value: string | number;
  subtext?: string;
  icon: React.ComponentType<any>;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  chartData?: { name: string; value: number }[];
  color?: "blue" | "purple" | "rose" | "emerald";
}

export default function HealthCard({
  title,
  value,
  subtext,
  icon: Icon,
  trend,
  chartData,
  color = "blue",
}: HealthCardProps) {
  const colorMap = {
    blue: {
      text: "text-blue-500",
      bg: "bg-blue-50 dark:bg-blue-950/30",
      stroke: "#3b82f6",
      fill: "rgba(59, 130, 246, 0.1)",
    },
    purple: {
      text: "text-purple-500",
      bg: "bg-purple-50 dark:bg-purple-950/30",
      stroke: "#8b5cf6",
      fill: "rgba(139, 92, 246, 0.1)",
    },
    rose: {
      text: "text-rose-500",
      bg: "bg-rose-50 dark:bg-rose-950/30",
      stroke: "#ef4444",
      fill: "rgba(239, 68, 68, 0.1)",
    },
    emerald: {
      text: "text-emerald-500",
      bg: "bg-emerald-50 dark:bg-emerald-950/30",
      stroke: "#10b981",
      fill: "rgba(16, 185, 129, 0.1)",
    },
  };

  const scheme = colorMap[color];

  return (
    <DashboardCard className="flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</p>
          <p className="text-3xl font-extrabold text-gray-900 dark:text-white mt-1">{value}</p>
          {subtext && <p className="text-[10px] text-gray-400 mt-0.5">{subtext}</p>}
        </div>
        <div className={`p-3 rounded-2xl ${scheme.bg} ${scheme.text} shrink-0`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      {trend && (
        <div className="flex items-center space-x-1.5 mb-4">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${
              trend.isPositive
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                : "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400"
            }`}
          >
            {trend.isPositive ? (
              <ArrowUpRight className="h-3 w-3 mr-0.5" />
            ) : (
              <ArrowDownRight className="h-3 w-3 mr-0.5" />
            )}
            {trend.value}%
          </span>
          <span className="text-[10px] text-gray-400 font-medium">vs last week</span>
        </div>
      )}

      {/* Mini Trend Line Chart using Recharts */}
      {chartData && (
        <div className="w-full h-24 mt-auto">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
              <defs>
                <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={scheme.stroke} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={scheme.stroke} stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <Tooltip
                contentStyle={{
                  background: "rgba(15, 23, 42, 0.9)",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "10px",
                  color: "#fff",
                }}
                labelFormatter={() => ""}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke={scheme.stroke}
                strokeWidth={2}
                fillOpacity={1}
                fill={`url(#gradient-${color})`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </DashboardCard>
  );
}
