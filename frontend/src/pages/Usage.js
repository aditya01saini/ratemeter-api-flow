import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  RadialBarChart,
  RadialBar,
  ScatterChart,
  Scatter,
  ZAxis,
  ReferenceLine,
} from "recharts";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#8884d8",
  "#82ca9d",
  "#ffc658",
  "#a55eea",
];

const Usage = () => {
  const [usageData, setUsageData] = useState([]);
  const [apiBreakdown, setApiBreakdown] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsage();
  }, []);

  const fetchUsage = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/usage");
      // Enhanced mock data
      const data = Array.from({ length: 30 }, (_, i) => ({
        date: `2024-${String(10 + i).padStart(2, "0")}-01`,
        requests: Math.floor(Math.random() * 1000) + 100,
        revenue: Math.floor(Math.random() * 50) + 10,
        latency: Math.floor(Math.random() * 200) + 50,
        errors: Math.floor(Math.random() * 20),
      }));
      setUsageData(data.reverse());

      setApiBreakdown([
        { name: "PokeAPI", requests: 65, revenue: 45 },
        { name: "Weather", requests: 20, revenue: 30 },
        { name: "Crypto", requests: 10, revenue: 20 },
        { name: "JSONPlaceholder", requests: 5, revenue: 5 },
      ]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              Usage Analytics
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl">
              Deep insights into API consumption, performance & revenue
            </p>
          </div>
          <div className="mt-8 lg:mt-0">
            <button
              onClick={fetchUsage}
              className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-lg rounded-3xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              <span>Refresh Data</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <div className="group bg-gradient-to-br from-blue-500/90 to-blue-600/90 backdrop-blur-xl text-white p-8 rounded-3xl shadow-2xl border border-white/30 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
          <div className="flex items-center mb-2">
            <div className="p-3 bg-white/20 rounded-2xl mr-4">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <p className="text-blue-100 font-semibold">Total Requests</p>
          </div>
          <p className="text-4xl md:text-5xl font-black">
            {usageData.reduce((sum, d) => sum + d.requests, 0).toLocaleString()}
          </p>
        </div>

        <div className="group bg-gradient-to-br from-emerald-500/90 to-emerald-600/90 backdrop-blur-xl text-white p-8 rounded-3xl shadow-2xl border border-white/30 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
          <div className="flex items-center mb-2">
            <div className="p-3 bg-white/20 rounded-2xl mr-4">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <p className="text-emerald-100 font-semibold">Total Revenue</p>
          </div>
          <p className="text-4xl md:text-5xl font-black">
            ${usageData.reduce((sum, d) => sum + d.revenue, 0).toLocaleString()}
          </p>
        </div>

        <div className="group bg-gradient-to-br from-amber-500/90 to-orange-600/90 backdrop-blur-xl text-white p-8 rounded-3xl shadow-2xl border border-white/30 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
          <div className="flex items-center mb-2">
            <div className="p-3 bg-white/20 rounded-2xl mr-4">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM7.858 5.485a6.953 6.953 0 004.284 0A6.951 6.951 0 0017 9c0 3.859-3.141 7-7 7a6.964 6.964 0 01-4.142-1.515 6.967 6.967 0 01-1.515-4.142 6.953 6.953 0 004.285 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <p className="text-amber-100 font-semibold">Avg Latency</p>
          </div>
          <p className="text-4xl md:text-5xl font-black">
            {(usageData.reduce((sum, d) => sum + d.latency, 0) /
              usageData.length) |
              0}
            ms
          </p>
        </div>

        <div className="group bg-gradient-to-br from-rose-500/90 to-red-600/90 backdrop-blur-xl text-white p-8 rounded-3xl shadow-2xl border border-white/30 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
          <div className="flex items-center mb-2">
            <div className="p-3 bg-white/20 rounded-2xl mr-4">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <p className="text-rose-100 font-semibold">Error Rate</p>
          </div>
          <p className="text-4xl md:text-5xl font-black">
            {(
              (usageData.reduce((sum, d) => sum + d.errors, 0) /
                usageData.reduce((sum, d) => sum + d.requests, 0)) *
              100
            ).toFixed(1)}
            %
          </p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
        {/* Main Usage Trend */}
        <div className="lg:col-span-2 xl:col-span-3 bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/50">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold text-gray-800 flex items-center">
              Usage Over Time
              <span className="ml-3 px-4 py-2 bg-gradient-to-r from-emerald-400 to-green-500 text-white text-sm font-semibold rounded-2xl shadow-lg">
                Live Data
              </span>
            </h3>
            <div className="flex space-x-4">
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
                1W
              </button>
              <button className="px-4 py-2 border border-indigo-300 text-indigo-700 bg-indigo-50 rounded-xl font-semibold">
                1M
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
                3M
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={450}>
            <LineChart data={usageData}>
              <defs>
                <linearGradient
                  id="requestsGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
                <linearGradient
                  id="latencyGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="4 4"
                stroke="#f8fafc"
                vertical={false}
              />
              <XAxis dataKey="date" stroke="#64748b" fontSize={13} />
              <YAxis stroke="#64748b" fontSize={13} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="requests"
                stroke="#3B82F6"
                strokeWidth={4}
                dot={false}
                name="Requests"
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#10B981"
                strokeWidth={4}
                dot={false}
                name="Revenue ($)"
              />
              <Line
                type="monotone"
                dataKey="latency"
                stroke="#F59E0B"
                strokeWidth={3}
                strokeDasharray="5 5"
                dot={false}
                name="Latency (ms)"
              />
              <Area
                type="monotone"
                dataKey="errors"
                stroke="#EF4444"
                fill="#EF4444"
                fillOpacity={0.2}
                name="Errors"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* API Breakdown */}
        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/50">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            API Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={apiBreakdown}
                cx="50%"
                cy="50%"
                outerRadius={90}
                dataKey="requests"
                nameKey="name"
                label
              >
                {apiBreakdown.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Hourly Usage */}
        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/50">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            Hourly Requests
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={usageData.slice(0, 24)}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="requests" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Performance Metrics */}
        <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-8 rounded-3xl shadow-xl border border-emerald-200/50">
          <h3 className="text-2xl font-bold text-emerald-800 mb-6">
            Performance Overview
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-emerald-700 font-medium mb-1">
                Success Rate
              </p>
              <div className="flex items-center">
                <div className="w-12 h-3 bg-emerald-400 rounded-full mr-3"></div>
                <span className="text-2xl font-black text-emerald-800">
                  99.2%
                </span>
              </div>
            </div>
            <div>
              <p className="text-sm text-emerald-700 font-medium mb-1">
                P95 Latency
              </p>
              <div className="flex items-center">
                <div className="w-8 h-3 bg-amber-400 rounded-full mr-3"></div>
                <span className="text-2xl font-black text-emerald-800">
                  187ms
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Top APIs Table */}
        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/50">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            Top APIs Today
          </h3>
          <div className="space-y-4">
            {apiBreakdown.map((api, index) => (
              <div
                key={api.name}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-indigo-50 rounded-2xl hover:shadow-md transition-all"
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mr-4">
                    <span className="font-bold text-white text-sm">
                      #{index + 1}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{api.name}</p>
                    <p className="text-sm text-gray-500">${api.revenue}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-2xl text-indigo-600">
                    {api.requests}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Heatmap & Alerts */}
      <div className="max-w-7xl mx-auto mt-12 grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-slate-50 to-blue-50 p-8 rounded-3xl shadow-xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            Live Request Heatmap
          </h3>
          <div className="grid grid-cols-7 gap-2 h-64 bg-white/50 rounded-2xl p-6">
            {Array.from({ length: 35 }).map((_, i) => (
              <div
                key={i}
                className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-green-500 rounded-xl shadow-lg animate-pulse opacity-75"
                style={{ animationDelay: `${i * 100}ms` }}
              />
            ))}
          </div>
          <p className="text-center mt-4 text-sm text-gray-500">
            35 active streams | 2.1 req/s
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-rose-50 border-l-4 border-rose-400 p-6 rounded-2xl shadow-md">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg
                  className="w-8 h-8 text-rose-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-rose-800">
                  Rate limit hit
                </p>
                <p className="mt-1 text-sm text-rose-700">
                  API key exceeded 100 req/min
                </p>
              </div>
            </div>
          </div>
          <div className="bg-emerald-50 border-l-4 border-emerald-400 p-6 rounded-2xl shadow-md">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg
                  className="w-8 h-8 text-emerald-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-emerald-800">
                  New high score!
                </p>
                <p className="mt-1 text-sm text-emerald-700">
                  Record 1,247 requests this month
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Usage;
