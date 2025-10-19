"use client"

import { useRouter } from "next/navigation"

export default function DashboardHeader({ user }) {
  const router = useRouter()

  const handleLogout = () => {
    document.cookie = "token=; path=/; max-age=0"
    router.push("/login")
  }

  return (
    <header className="bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">HealthMate</h1>
          <p className="text-sm opacity-90 mt-1">Your Health Companion</p>
        </div>
        <div className="flex items-center gap-4">
          {user && (
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
              Welcome, {user.name}
            </span>
          )}
          <button
            onClick={handleLogout}
            className="bg-white text-purple-600 hover:bg-purple-100 px-4 py-2 rounded-xl font-semibold transition shadow-md"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}
