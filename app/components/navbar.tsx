
"use client";

import Link from "next/link";
import { useEffect, useState, JSX } from "react";

export default function Navbar(): JSX.Element {

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [patientName, setPatientName] = useState<string>("");

  useEffect(() => {

    const token = localStorage.getItem("access_token");
    const name = localStorage.getItem("patientName");

    setIsLoggedIn(!!token);

    if (name) {
      setPatientName(name);
    }

  }, []);

  function handleLogout(): void {

    localStorage.removeItem("access_token");
    localStorage.removeItem("patientId");
    localStorage.removeItem("patientName");
    localStorage.removeItem("patientEmail");

    setIsLoggedIn(false);

    window.location.href = "/login";

  }

  return (

    <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-slate-200">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-wrap items-center justify-between py-4 gap-4">

          {/* Navigation Links */}
          <div className="flex flex-wrap items-center gap-3">

            {/* NOT LOGGED IN */}
            {!isLoggedIn && (
              <>

                <Link
                  href="/"
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-blue-600 hover:text-white"
                >
                  Home
                </Link>

                <Link
                  href="/patient-register"
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-blue-600 hover:text-white"
                >
                  Register
                </Link>

                <Link
                  href="/login"
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-bold text-white transition hover:bg-blue-700 shadow-lg shadow-blue-600/30"
                >
                  Patient Login
                </Link>

              </>
            )}

            {/* LOGGED IN */}
            {isLoggedIn && (
              <>

                <Link
                  href="/dashboard"
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-blue-600 hover:text-white"
                >
                  Dashboard
                </Link>

                <Link
                  href="/patient-register"
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-blue-600 hover:text-white"
                >
                  Register
                </Link>

                <span className="text-sm font-semibold text-slate-600">
                  👋 Welcome, <span className="text-blue-600">{patientName}</span>
                </span>

                <button
                  onClick={handleLogout}
                  className="rounded-lg bg-red-500 px-5 py-2 text-sm font-bold text-white transition hover:bg-red-600 shadow-lg shadow-red-500/30"
                >
                  Logout
                </button>

              </>
            )}

          </div>

        </div>

      </div>

    </nav>
  );
}
