/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Trash2, TrendingUp, Cpu, Award, RefreshCw, BarChart2, ShieldAlert, CheckCircle } from "lucide-react";
import { Prediction, DashboardStats, User } from "../types.js";
import { AppApi } from "../lib/api.js";

interface DashboardTabProps {
  currentUser: User | null;
  refreshTrigger: number;
}

export default function DashboardTab({ currentUser, refreshTrigger }: DashboardTabProps) {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedReview, setSelectedReview] = useState<Prediction | null>(null);

  const fetchStats = async () => {
    if (!currentUser) return;
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const response = await AppApi.getStats();
      if (response.success && response.stats) {
        setStats(response.stats);
      } else {
        setErrorMsg(response.message || "Failed to load dashboard metrics.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to connect to the database server.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [currentUser, refreshTrigger]);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to permanently delete this scan record from your medical database?")) {
      return;
    }

    try {
      const response = await AppApi.deletePrediction(id);
      if (response.success) {
        // Refresh dashboard
        fetchStats();
      } else {
        alert(response.message || "Failed to delete prediction record.");
      }
    } catch (err) {
      console.error(err);
      alert("Error contacting server to delete prediction.");
    }
  };

  if (!currentUser) {
    return (
      <div className="text-center py-16 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 max-w-xl mx-auto">
        <ShieldAlert className="h-12 w-12 text-indigo-600 dark:text-indigo-400 mx-auto mb-4" />
        <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">Access Restrained</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
          Please log in or register an account to view your medical prediction history, statistical metrics, and network distribution models.
        </p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 space-y-4">
        <RefreshCw className="h-8 w-8 text-indigo-600 dark:text-indigo-400 animate-spin" />
        <span className="text-sm text-slate-500">Loading diagnostic dashboard data...</span>
      </div>
    );
  }

  if (errorMsg || !stats) {
    return (
      <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 rounded-xl max-w-xl mx-auto text-center">
        <p className="font-bold mb-1">Database Error</p>
        <p className="text-sm">{errorMsg || "Unable to load telemetry metrics."}</p>
        <button
          onClick={fetchStats}
          className="mt-3 px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-lg text-xs transition"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  // Calculate highest disease occurrence for display
  const diseaseCounts = Object.entries(stats.diseaseDistribution) as [string, number][];
  const totalScans = stats.totalPredictions;
  const highestOccurrence = diseaseCounts.reduce(
    (max, curr) => (curr[1] > max[1] ? curr : max),
    ["None", 0]
  ) as [string, number];

  return (
    <div className="space-y-8">
      {/* Top Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Total Scans */}
        <div className="bg-white dark:bg-gray-950 border border-slate-100 dark:border-slate-900 p-6 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Total Scans Run</span>
            <span className="text-3xl font-display font-bold text-slate-900 dark:text-white">{totalScans}</span>
          </div>
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <TrendingUp className="h-6 w-6" />
          </div>
        </div>

        {/* Card 2: Highest Case Type */}
        <div className="bg-white dark:bg-gray-950 border border-slate-100 dark:border-slate-900 p-6 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Primary Pathology</span>
            <span className="text-xl font-semibold text-slate-900 dark:text-white truncate max-w-[150px] block">
              {highestOccurrence[1] > 0 ? highestOccurrence[0] : "No Scans"}
            </span>
          </div>
          <div className="p-3 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl">
            <BarChart2 className="h-6 w-6" />
          </div>
        </div>

        {/* Card 3: CNN Accuracy */}
        <div className="bg-white dark:bg-gray-950 border border-slate-100 dark:border-slate-900 p-6 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Classifier Accuracy</span>
            <span className="text-3xl font-display font-bold text-emerald-600 dark:text-emerald-400">
              {stats.modelMetrics.accuracy}%
            </span>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl">
            <Award className="h-6 w-6" />
          </div>
        </div>

        {/* Card 4: CNN Parameters */}
        <div className="bg-white dark:bg-gray-950 border border-slate-100 dark:border-slate-900 p-6 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Model Epochs</span>
            <span className="text-3xl font-display font-bold text-slate-900 dark:text-white">
              {stats.modelMetrics.epochsTrained}
            </span>
          </div>
          <div className="p-3 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <Cpu className="h-6 w-6" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Disease Distribution Visualizer */}
        <div className="lg:col-span-4 bg-white dark:bg-gray-950 border border-slate-100 dark:border-slate-900 p-6 rounded-2xl shadow-sm">
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-6">Classification Breakdown</h3>
          
          {totalScans > 0 ? (
            <div className="space-y-5">
              {diseaseCounts.map(([disease, count]) => {
                const countNum = count as number;
                const percentage = totalScans > 0 ? ((countNum / totalScans) * 100).toFixed(0) : "0";
                let barColor = "bg-indigo-500";
                if (disease === "Healthy Skin") barColor = "bg-emerald-500";
                else if (disease === "Acne") barColor = "bg-amber-500";
                else if (disease === "Psoriasis") barColor = "bg-indigo-600";
                else if (disease === "Ringworm") barColor = "bg-orange-500";

                return (
                  <div key={disease} className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-semibold text-slate-700 dark:text-slate-300 font-sans">
                      <span>{disease}</span>
                      <span>
                        {count} {count === 1 ? "case" : "cases"} ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-gray-900 h-2.5 rounded-full overflow-hidden">
                      <div
                        className={`${barColor} h-full rounded-full transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400 text-sm">
              No classifications performed yet. Run a scan to populate statistics!
            </div>
          )}
        </div>

        {/* Right Side: Prediction History Table */}
        <div className="lg:col-span-8 bg-white dark:bg-gray-950 border border-slate-100 dark:border-slate-900 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div>
            <div className="p-6 border-b border-slate-100 dark:border-slate-900">
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">Dermatological Scan Registry</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Chronological history of processed skin disease predictions.</p>
            </div>

            {stats.recentHistory.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/40 text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400">
                      <th className="p-4">Lesion File</th>
                      <th className="p-4">AI Prediction</th>
                      <th className="p-4">Confidence</th>
                      <th className="p-4">Timestamp</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-900 text-xs">
                    {stats.recentHistory.map((pred) => (
                      <tr key={pred.id} className="hover:bg-indigo-50/20 dark:hover:bg-indigo-950/10 transition">
                        <td className="p-4 font-semibold text-slate-900 dark:text-white truncate max-w-[120px]">
                          {pred.imageName}
                        </td>
                        <td className="p-4 font-bold text-indigo-600 dark:text-indigo-400">
                          {pred.result}
                        </td>
                        <td className="p-4 font-mono font-semibold text-gray-700 dark:text-gray-300">
                          {pred.confidence}%
                        </td>
                        <td className="p-4 text-gray-500 dark:text-gray-400">
                          {new Date(pred.date).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            id={`btn-review-${pred.id}`}
                            onClick={() => setSelectedReview(pred)}
                            className="px-2.5 py-1 text-xs border border-slate-200 dark:border-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 font-semibold rounded-lg transition"
                          >
                            Review
                          </button>
                          <button
                            id={`btn-delete-${pred.id}`}
                            onClick={() => handleDelete(pred.id)}
                            className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 rounded-lg transition inline-flex items-center"
                            aria-label="Delete scan record"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-12 text-center text-gray-400 text-sm">
                No history records in database. Start scanning on the Scanner tab!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
          <div className="bg-white dark:bg-gray-950 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-slate-100 dark:border-slate-900 bg-gradient-to-r from-indigo-500/5 to-blue-500/5 flex justify-between items-center">
              <div>
                <span className="text-xs font-semibold text-indigo-600 uppercase">DermAI Diagnostic Archive</span>
                <h4 className="font-display font-bold text-2xl text-slate-900 dark:text-white">{selectedReview.result}</h4>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold text-slate-500 block">AI Confidence</span>
                <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{selectedReview.confidence}%</span>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Image Preview (reduced size) */}
              {selectedReview.imagePath && (
                <div className="rounded-xl overflow-hidden max-h-48 flex justify-center bg-black">
                  <img src={selectedReview.imagePath} alt="Lesion" className="object-contain max-h-48" />
                </div>
              )}

              {/* Grid Symptoms and Precautions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white mb-2">Primary Symptoms</h5>
                  <ul className="space-y-1">
                    {selectedReview.symptoms.map((s, i) => (
                      <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex items-start space-x-1.5 leading-relaxed">
                        <CheckCircle className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white mb-2">Recommended Precautions</h5>
                  <ul className="space-y-1">
                    {selectedReview.precautions.map((p, i) => (
                      <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex items-start space-x-1.5 leading-relaxed">
                        <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-900 text-right">
              <button
                id="btn-close-review"
                onClick={() => setSelectedReview(null)}
                className="px-4 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-950 font-semibold rounded-xl text-xs hover:opacity-90 transition"
              >
                Close Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
