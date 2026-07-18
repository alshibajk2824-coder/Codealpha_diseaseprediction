/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, Prediction, DashboardStats } from "../types.js";

const getHeaders = () => {
  const token = localStorage.getItem("skin_auth_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { "Authorization": `Bearer ${token}` } : {}),
  };
};

export const AppApi = {
  // --- Auth ---
  async register(name: string, email: string, password: string): Promise<{ success: boolean; message: string; user?: User }> {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    return res.json();
  },

  async login(email: string, password: string): Promise<{ success: boolean; message: string; user?: User }> {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (data.success && data.user) {
      localStorage.setItem("skin_auth_token", data.user.id);
      localStorage.setItem("skin_auth_user", JSON.stringify(data.user));
    }
    return data;
  },

  logout() {
    localStorage.removeItem("skin_auth_token");
    localStorage.removeItem("skin_auth_user");
  },

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem("skin_auth_user");
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
    return null;
  },

  // --- Predictions ---
  async predict(image: string, imageName: string, simulatedDisease?: string): Promise<{ success: boolean; prediction?: Prediction; message?: string }> {
    const res = await fetch("/api/predict", {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ image, imageName, simulatedDisease }),
    });
    return res.json();
  },

  async getHistory(): Promise<{ success: boolean; history?: Prediction[]; message?: string }> {
    const res = await fetch("/api/history", {
      method: "GET",
      headers: getHeaders(),
    });
    return res.json();
  },

  async deletePrediction(id: string): Promise<{ success: boolean; message?: string }> {
    const res = await fetch(`/api/history/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });
    return res.json();
  },

  async getStats(): Promise<{ success: boolean; stats?: DashboardStats; message?: string }> {
    const res = await fetch("/api/stats", {
      method: "GET",
      headers: getHeaders(),
    });
    return res.json();
  }
};
