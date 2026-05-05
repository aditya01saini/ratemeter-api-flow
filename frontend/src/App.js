import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ApiKeys from "./pages/ApiKeys";
import Usage from "./pages/Usage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
          <nav className="bg-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex justify-between h-16">
                <div className="flex items-center">
                  <h1 className="text-2xl font-bold text-gray-800">
                    🚀 MeterFlow
                  </h1>
                </div>
                <div className="flex space-x-8">
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `px-3 py-2 rounded-md font-medium ${isActive ? "bg-blue-500 text-white" : "text-gray-700 hover:text-blue-500"}`
                    }
                  >
                    Dashboard
                  </NavLink>
                  <NavLink
                    to="/api-keys"
                    className={({ isActive }) =>
                      `px-3 py-2 rounded-md font-medium ${isActive ? "bg-blue-500 text-white" : "text-gray-700 hover:text-blue-500"}`
                    }
                  >
                    API Keys
                  </NavLink>
                  <NavLink
                    to="/usage"
                    className={({ isActive }) =>
                      `px-3 py-2 rounded-md font-medium ${isActive ? "bg-blue-500 text-white" : "text-gray-700 hover:text-blue-500"}`
                    }
                  >
                    Usage
                  </NavLink>
                </div>
              </div>
            </div>
          </nav>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/api-keys" element={<ApiKeys />} />
            <Route path="/usage" element={<Usage />} />
          </Routes>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
