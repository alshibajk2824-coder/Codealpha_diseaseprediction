/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { X, Lock, Mail, User as UserIcon, AlertCircle, CheckCircle2 } from "lucide-react";
import { AppApi } from "../lib/api.js";
import { User } from "../types.js";

interface AuthModalProps {
  initialMode: "login" | "register";
  onClose: () => void;
  onSuccess: (user: User) => void;
}

export default function AuthModal({ initialMode, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsLoading(true);

    try {
      if (mode === "register") {
        if (!name || !email || !password) {
          setErrorMsg("All fields are required.");
          setIsLoading(false);
          return;
        }
        if (password.length < 6) {
          setErrorMsg("Password must be at least 6 characters.");
          setIsLoading(false);
          return;
        }

        const res = await AppApi.register(name, email, password);
        if (res.success) {
          setSuccessMsg("Registration successful! Logging in...");
          // Auto login after 1 second
          setTimeout(async () => {
            const loginRes = await AppApi.login(email, password);
            if (loginRes.success && loginRes.user) {
              onSuccess(loginRes.user);
              onClose();
            } else {
              setMode("login");
              setIsLoading(false);
            }
          }, 1200);
        } else {
          setErrorMsg(res.message);
          setIsLoading(false);
        }
      } else {
        if (!email || !password) {
          setErrorMsg("Email and password are required.");
          setIsLoading(false);
          return;
        }

        const res = await AppApi.login(email, password);
        if (res.success && res.user) {
          onSuccess(res.user);
          onClose();
        } else {
          setErrorMsg(res.message);
          setIsLoading(false);
        }
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to connect to the authentication server.");
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
      <div className="bg-white dark:bg-gray-950 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden max-w-md w-full shadow-2xl relative">
        {/* Close Button */}
        <button
          id="btn-close-auth-modal"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-lg text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="text-center space-y-2 mb-6">
            <h3 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">
              {mode === "register" ? "Create Account" : "Access Your Portal"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {mode === "register"
                ? "Sign up to track and secure prediction history."
                : "Sign in to review historical scans and metrics."}
            </p>
            {mode === "login" && (
              <div className="p-2 bg-indigo-50 dark:bg-indigo-950/30 text-[11px] text-indigo-600 dark:text-indigo-400 rounded-lg mt-2 text-center font-medium">
                Tip: First time here? Click Register below to create a new account! <br />
                (முதன்முறையாகப் பயன்படுத்துகிறீர்கள் எனில், முதலில் கீழே உள்ள Register-ஐ கிளிக் செய்து கணக்கை உருவாக்கவும்.)
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div className="space-y-1">
                <label htmlFor="auth-name" className="text-xs font-semibold text-slate-600 dark:text-slate-400">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    id="auth-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-gray-950 text-slate-900 dark:text-white rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="auth-email" className="text-xs font-semibold text-slate-600 dark:text-slate-400">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  id="auth-email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john.doe@example.com"
                  className="w-full pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-gray-950 text-slate-900 dark:text-white rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="auth-password" className="text-xs font-semibold text-slate-600 dark:text-slate-400">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  id="auth-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-gray-950 text-slate-900 dark:text-white rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 bg-rose-500/5 border border-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl flex items-start space-x-2 text-xs leading-relaxed">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-start space-x-2 text-xs leading-relaxed">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600 text-white font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg hover:shadow-indigo-600/10 disabled:opacity-50"
            >
              {isLoading ? "Please wait..." : mode === "register" ? "Sign Up" : "Sign In"}
            </button>
          </form>

          {/* Form switch */}
          <div className="mt-6 text-center border-t border-slate-100 dark:border-slate-900 pt-4">
            <button
              id="btn-switch-auth-mode"
              onClick={() => {
                setErrorMsg(null);
                setSuccessMsg(null);
                setMode(mode === "register" ? "login" : "register");
              }}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition"
            >
              {mode === "register"
                ? "Already have an account? Log In"
                : "Need a clinical database account? Register"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
