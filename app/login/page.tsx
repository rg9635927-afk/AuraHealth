"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { HeartPulse, Mail, Lock, ShieldCheck, Heart, Sparkles } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: any) => {
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 1500);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-stretch bg-slate-900 dark:bg-slate-950 font-sans">
      {/* Left Column: Premium Purple & Blue Gradient + Medical Illustration Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-tr from-indigo-900 via-purple-900 to-blue-900 text-white relative overflow-hidden items-center justify-center p-16">
        {/* Animated background stars/dots */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent"></div>
        <div className="absolute top-10 left-10 flex items-center space-x-2">
          <HeartPulse className="h-6 w-6 text-blue-400" />
          <span className="font-extrabold text-xl tracking-wider text-blue-400">AuraHealth</span>
        </div>

        {/* Medical illustration: Styled HTML/SVG Network of health nodes */}
        <div className="relative z-10 w-full max-w-md space-y-12">
          <div className="relative h-64 flex items-center justify-center">
            {/* Pulsating background ring */}
            <div className="absolute w-56 h-56 rounded-full bg-blue-500/10 border border-blue-500/20 animate-ping" style={{ animationDuration: "3s" }}></div>
            <div className="absolute w-44 h-44 rounded-full bg-purple-500/15 border border-purple-500/20 animate-pulse-slow"></div>

            {/* Central Heartbeat Node */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-28 h-28 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-2xl shadow-blue-500/30 flex items-center justify-center text-white"
            >
              <Heart className="h-12 w-12 fill-white animate-pulse" />
            </motion.div>

            {/* Floating Satellite Health Nodes */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-4 left-12 bg-slate-900/10 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-2xl flex items-center space-x-2 text-xs font-semibold"
            >
              <Sparkles className="h-4.5 w-4.5 text-blue-400" />
              <span>AI Symptom Checker</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute bottom-4 right-10 bg-slate-900/10 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-2xl flex items-center space-x-2 text-xs font-semibold"
            >
              <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" />
              <span>SOS Encrypted Dispatches</span>
            </motion.div>
          </div>

          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight">Clinical Assistant Ready</h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Access emergency medical triage tools, verified guides, and active contact alert triggers in one unified, secure platform.
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Login Card Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-12 py-16">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Brand Logo */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-2">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2.5 rounded-2xl text-white shadow-lg lg:hidden mb-2">
              <HeartPulse className="h-6 w-6" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">Welcome back</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your details to access your secure AuraHealth portal.
            </p>
          </div>

          {/* Social Sign In */}
          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-3 bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl py-3 px-4 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {/* Google Vector Icon */}
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.579-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.227-3.104C18.281 1.214 15.534 0 12.24 0 5.58 0 0 5.37 0 12s5.58 12 12.24 12c6.96 0 11.57-4.89 11.57-11.79 0-.795-.085-1.4-.195-1.925H12.24z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Separator Divider */}
          <div className="flex items-center space-x-3">
            <div className="flex-1 h-px bg-gray-100 dark:bg-slate-800"></div>
            <span className="text-xs text-gray-400 font-semibold uppercase">Or email sign in</span>
            <div className="flex-1 h-px bg-gray-100 dark:bg-slate-800"></div>
          </div>

          {/* Email Login Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              {/* Email Input */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                  <input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    placeholder="name@company.com"
                    type="email"
                    disabled={isLoading}
                    className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 disabled:opacity-50"
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-red-500 font-bold mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Password Input */}
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Password
                  </label>
                  <a href="#" className="text-xs font-bold text-blue-600 hover:text-blue-500">
                    Forgot?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                  <input
                    {...register("password", {
                      required: "Password is required",
                      minLength: { value: 6, message: "Must be at least 6 characters" },
                    })}
                    placeholder="••••••••"
                    type="password"
                    disabled={isLoading}
                    className="w-full bg-slate-900 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 disabled:opacity-50"
                  />
                </div>
                {errors.password && (
                  <p className="text-xs text-red-500 font-bold mt-1">{errors.password.message}</p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3.5 rounded-2xl shadow-xl shadow-blue-500/15 hover:shadow-blue-500/25 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <span>Access Portal</span>
              )}
            </button>
          </form>

          {/* Medical Portal Hint */}
          <div className="text-center">
            <p className="text-xs text-gray-400">
              Not registered?{" "}
              <Link href="/login" className="font-bold text-blue-600 hover:text-blue-500">
                Register clinical profile
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
