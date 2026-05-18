"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [patientName, setPatientName] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const name = localStorage.getItem("patientName");

    setIsLoggedIn(!!token);
    if (name) setPatientName(name);
  }, []);

  function handleLogout(): void {
    localStorage.removeItem("access_token");
    localStorage.removeItem("patientId");
    localStorage.removeItem("patientName");
    localStorage.removeItem("patientEmail");
    router.push("/login");
  }

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">

        {/* BRAND */}
        <Link href="/" className="text-2xl font-black text-blue-600 tracking-tight">
          Medi<span className="text-slate-900">Core</span>
        </Link>

        {/* NAV */}
        <nav className="flex items-center gap-6">

          {/* NOT LOGGED IN */}
          {!isLoggedIn && (
            <>
              <Link href="/" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                Home
              </Link>
              <Link href="/patient-register" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                Register
              </Link>
              <Link
                href="/login"
                className="bg-blue-600 text-white px-4 py-2 rounded font-bold hover:bg-blue-700 transition-colors"
              >
                Login
              </Link>
            </>
          )}

          {/* LOGGED IN */}
          {isLoggedIn && (
            <>
              <Link href="/dashboard" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                Dashboard
              </Link>
              <span className="text-sm font-semibold text-slate-600">
                👋 <span className="text-blue-600">{patientName}</span>
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded font-bold hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30"
              >
                Logout
              </button>
            </>
          )}

        </nav>

      </div>
    </header>
  );
}
