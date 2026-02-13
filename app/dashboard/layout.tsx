"use client";

import React, { useState } from "react";
import { LayoutDashboard, LogOut, Users, Menu } from "lucide-react";
import { useRouter } from "next/navigation";
import { ProtectedRoute } from "../lib/auth/ProtectedRoute";
import { useAuth } from "../lib/auth/AuthProvider";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();
  const { user , logout} = useAuth();

  const navItem =
    "flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition text-left";

  return (
    <ProtectedRoute>
      <div className='flex h-screen bg-gray-100 text-gray-900 overflow-hidden'>
        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            className='fixed inset-0 bg-black/40 md:hidden z-40'
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`
            fixed md:relative top-0 left-0 h-full w-64 bg-gray-900 text-white z-50
            transform transition-transform duration-300
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          `}
        >
          <div className='flex flex-col h-full p-6'>
            <button className='text-2xl font-bold mb-10'  onClick={() => router.push("/")}>Softhood</button>

            <nav className='flex flex-col gap-2 flex-1'>
              <button
                className={navItem}
                onClick={() => router.push("/dashboard")}
              >
                <LayoutDashboard size={18} />
                Dashboard
              </button>
            </nav>

            <button
              className='flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600/20 text-red-400 transition'
              onClick={logout}
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </aside>

        {/* Main area */}
        <div className='flex-1 flex flex-col'>
          {/* Header */}
          <header className='flex items-center justify-between bg-white border-b px-6 py-4 shadow-sm'>
            <div className='flex items-center gap-4'>
              <button
                className='md:hidden'
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <Menu />
              </button>
              <h1 className='text-lg font-semibold'>Dashboard</h1>
            </div>

            <div className='flex items-center gap-3 text-gray-700'>
              <Users />
              <span>{ user?.name}</span>
            </div>
          </header>

          {/* Content */}
          <main className='flex-1 overflow-y-auto p-6 bg-gray-50'>
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
