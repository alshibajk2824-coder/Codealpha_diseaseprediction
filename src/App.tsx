/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar.tsx";
import PredictionTab from "./components/PredictionTab.tsx";
import DiseaseInfoTab from "./components/DiseaseInfoTab.tsx";
import AboutTab from "./components/AboutTab.tsx";
import FAQTab from "./components/FAQTab.tsx";
import DashboardTab from "./components/DashboardTab.tsx";
import AuthModal from "./components/AuthModal.tsx";
import { AppApi } from "./lib/api.ts";
import { User } from "./types.ts";
import { Activity, ShieldAlert, Heart, Info, ArrowRight } from "lucide-react";

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>("home");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: "login" | "register" }>({
    isOpen: false,
    mode: "login",
  });
  
  // State to trigger statistical updates down in sub-tabs
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);

  // Authenticate user on mount
  useEffect(() => {
    const user = AppApi.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  // Sync dark mode class with HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleLogout = () => {
    AppApi.logout();
    setCurrentUser(null);
    setActiveTab("home");
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setRefreshTrigger((prev) => prev + 1);
  };

  const handlePredictionSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col transition-colors duration-300">
      {/* Navigation */}
      <Navbar
        currentUser={currentUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        onOpenAuth={(mode) => setAuthModal({ isOpen: true, mode })}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Tab 1: Home/Scanner Tab */}
        {activeTab === "home" && (
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="text-center max-w-3xl mx-auto space-y-6 pt-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 rounded-full text-xs font-semibold border border-indigo-100 dark:border-indigo-900/60">
                <Activity className="h-3.5 w-3.5 animate-pulse text-indigo-500" />
                <span>Next-Gen Medical Vision AI</span>
              </div>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-slate-900 dark:text-white leading-tight">
                AI Skin Disease <br />
                <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                  Detection & Screening
                </span>
              </h1>
              <p className="text-slate-600 dark:text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
                Scan lesion photographs with our trained CNN architecture and Gemini Multimodal systems to analyze Acne, Eczema, Psoriasis, and Ringworm instantly.
              </p>
              
              {!currentUser && (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    id="btn-hero-register"
                    onClick={() => setAuthModal({ isOpen: true, mode: "register" })}
                    className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600 text-white font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg hover:shadow-indigo-600/10"
                  >
                    <span>Create Free Account</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    id="btn-hero-learn"
                    onClick={() => setActiveTab("diseases")}
                    className="w-full sm:w-auto px-6 py-3 border border-slate-200 dark:border-gray-800 hover:bg-slate-100 dark:hover:bg-gray-900 text-slate-700 dark:text-gray-300 font-semibold rounded-xl text-sm transition"
                  >
                    Browse Skin Conditions
                  </button>
                </div>
              )}
            </div>

            {/* AI Image Scanner Section */}
            <div id="ai-scanner-section" className="border-t border-gray-200 dark:border-gray-850 pt-10">
              <PredictionTab
                currentUser={currentUser}
                onOpenAuth={(mode) => setAuthModal({ isOpen: true, mode })}
                onSuccessPrediction={handlePredictionSuccess}
              />
            </div>

            {/* Features section (Supported Diseases Grid) */}
            <div className="space-y-6 pt-10 border-t border-gray-100 dark:border-gray-900">
              <div className="text-center space-y-2">
                <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white">Supported Classification Categories</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Diseases supported by the custom TensorFlow CNN core.</p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { name: "Acne", desc: "Papules, pustules, comedones" },
                  { name: "Eczema", desc: "Dry, severe itching patches" },
                  { name: "Psoriasis", desc: "Demarcated silver scales" },
                  { name: "Ringworm", desc: "Circular scaly red border" },
                  { name: "Healthy Skin", desc: "Eudermic epidermal state" }
                ].map((dis) => (
                  <div
                    key={dis.name}
                    className="bg-white dark:bg-gray-950 border border-slate-100 dark:border-slate-900 hover:border-indigo-500/25 dark:hover:border-indigo-500/40 p-4 rounded-xl shadow-xs hover:shadow-md transition-all text-center cursor-pointer"
                    onClick={() => {
                      setActiveTab("diseases");
                    }}
                  >
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-white">{dis.name}</h4>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">{dis.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Skin Conditions / Disease Info Tab */}
        {activeTab === "diseases" && <DiseaseInfoTab />}

        {/* Tab 3: About CNN Technology */}
        {activeTab === "about" && <AboutTab />}

        {/* Tab 4: FAQ */}
        {activeTab === "faq" && <FAQTab />}

        {/* Tab 6: Dashboard Tab */}
        {activeTab === "dashboard" && (
          <DashboardTab
            currentUser={currentUser}
            refreshTrigger={refreshTrigger}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-950 text-gray-500 py-6 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <div className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <span className="font-bold text-slate-900 dark:text-white">DermAI Scanning Hub</span>
            </div>
            <p className="text-gray-400 dark:text-gray-500">
              &copy; {new Date().getFullYear()} DermAI. Built in modern full-stack TypeScript.
            </p>
          </div>
        </div>
      </footer>

      {/* Auth Modal popup */}
      {authModal.isOpen && (
        <AuthModal
          initialMode={authModal.mode}
          onClose={() => setAuthModal({ isOpen: false, mode: "login" })}
          onSuccess={handleLoginSuccess}
        />
      )}
    </div>
  );
}
