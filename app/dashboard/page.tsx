
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "../components/header";
import Footer from "../components/footer";

export default function Dashboard() {
  const router = useRouter();

  const [patientName, setPatientName] = useState<string>("");
  const [patientId, setPatientId] = useState<string>("");

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/login");
      return;
    }

    const name = localStorage.getItem("patientName");
    const id = localStorage.getItem("patientId");

    if (name) setPatientName(name);
    if (id) setPatientId(id);

  }, []);

  function handleLogout(): void {
    localStorage.removeItem("access_token");
    localStorage.removeItem("patientId");
    localStorage.removeItem("patientName");
    router.push("/login");
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 px-6 py-10">
        <div className="max-w-7xl mx-auto">

          {/* TOP WELCOME SECTION */}
          <div className="bg-white shadow-md rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-4">

            <div>
              <h1 className="text-5xl font-black text-blue-600">
                Patient Dashboard
              </h1>
              <p className="text-slate-600 mt-2">
                Welcome back,{" "}
                <span className="font-bold text-slate-800">
                  {patientName || "Loading..."}
                </span>
                . Manage your profile and appointments from here.
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-600 transition shadow-lg shadow-red-500/30"
            >
              Logout
            </button>

          </div>

          {/* DASHBOARD CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 max-w-6xl mx-auto">

            {/* Card 1 - My Profile */}
            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">

              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-3xl">
                🧑‍⚕️
              </div>

              <h2 className="text-xl font-bold mt-4">My Profile</h2>

              <p className="text-slate-600 mt-2">
                View and update your personal information and account details.
              </p>

              <Link
                href={`/patient-profile/${patientId}`}
                className="text-blue-600 font-semibold mt-4 inline-block hover:underline"
              >
                View Profile →
              </Link>

            </div>

            {/* Card 2 - My Appointments */}
            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">

              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl">
                📅
              </div>

              <h2 className="text-xl font-bold mt-4">My Appointments</h2>

              <p className="text-slate-600 mt-2">
                View and manage your scheduled hospital appointments.
              </p>

              <Link
                href={`/patient-appointments/${patientId}`}
                className="text-blue-600 font-semibold mt-4 inline-block hover:underline"
              >
                View Appointments →
              </Link>

            </div>

            {/* Card 3 - Take Appointment */}
            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">

              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-3xl">
                🏥
              </div>

              <h2 className="text-xl font-bold mt-4">Take Appointment</h2>

              <p className="text-slate-600 mt-2">
                Book a new appointment with your preferred doctor.
              </p>

              <Link
                href={`/take-appointment/${patientId}`}
                className="text-blue-600 font-semibold mt-4 inline-block hover:underline"
              >
                Book Now →
              </Link>

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
