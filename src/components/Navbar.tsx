/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Activity, LogOut, Sun, Moon, User as UserIcon, ShieldAlert } from "lucide-react";
import { User } from "../types.js";

interface NavbarProps {
  currentUser: User | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  onOpenAuth: (mode: "login" | "register") => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Navbar({
  currentUser,
  activeTab,
  setActiveTab,
  onLogout,
  onOpenAuth,
  darkMode,
  setDarkMode,
}: NavbarProps) {
  const navItems = [
    { id: "home", label: "Scanner" },
    { id: "diseases", label: "Skin Conditions" },
    { id: "about", label: "About CNN" },
    { id: "faq", label: "FAQ" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setActiveTab("home")}
          >
            <div className="p-2 bg-indigo-600 text-white rounded-lg group-hover:scale-105 transition-transform duration-200 shadow-sm shadow-indigo-600/20">
              <Activity className="h-5 w-5" id="nav-logo" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-900 dark:text-white">
              Derm<span className="text-indigo-600 dark:text-indigo-400">AI</span> <span className="text-indigo-600 dark:text-indigo-400 font-medium text-sm align-super">Diagnostics</span>
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === item.id
                    ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 font-semibold"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
            
            {currentUser && (
              <button
                id="nav-tab-dashboard"
                onClick={() => setActiveTab("dashboard")}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === "dashboard"
                    ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 font-semibold"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                Analytics Dashboard
              </button>
            )}
          </nav>

          {/* Right Action Menu */}
          <div className="flex items-center space-x-3">
            {/* Dark/Light mode toggle */}
            <button
              id="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-lg transition-colors duration-200"
              aria-label="Toggle system theme"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Authentication Buttons */}
            {currentUser ? (
              <div className="flex items-center space-x-3">
                <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-900 rounded-full">
                  <UserIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    {currentUser.name}
                  </span>
                </div>
                <button
                  id="btn-logout"
                  onClick={onLogout}
                  className="flex items-center space-x-1.5 px-3.5 py-2 border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-medium transition-all duration-200"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  id="btn-nav-login"
                  onClick={() => onOpenAuth("login")}
                  className="px-3.5 py-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-sm font-medium transition-colors duration-150"
                >
                  Login
                </button>
                <button
                  id="btn-nav-register"
                  onClick={() => onOpenAuth("register")}
                  className="px-4 py-2 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:shadow-indigo-600/10 transition-all duration-200"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
