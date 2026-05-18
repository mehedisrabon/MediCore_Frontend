
"use client";

import { useEffect, useState, use } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Header from "../../components/header";
import Footer from "../../components/footer";

export default function PatientAppointments({ params }: any) {
  const { id } = use(params);
  const router = useRouter();

  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchAppointments(token);
  }, []);

  async function fetchAppointments(token: string) {
    try {
      const response = await axios.get(
        `http://localhost:8000/patient/${id}/appointments`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // Backend returns the patient object with appointments array
      setAppointments(response.data.appointments || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 px-6 py-10">
        <div className="max-w-7xl mx-auto">

          <div className="mb-10">
            <h1 className="text-5xl font-black text-blue-600">My Appointments</h1>
            <p className="mt-2 text-slate-600">Your scheduled appointment history</p>
          </div>

          {loading && (
            <p className="text-slate-500 text-center mt-10">Loading appointments...</p>
          )}

          {error && (
            <div className="bg-red-100 text-red-600 px-4 py-3 rounded-lg">{error}</div>
          )}

          {!loading && appointments.length === 0 && !error && (
            <div className="bg-white rounded-2xl shadow p-8 text-center max-w-md mx-auto">
              <div className="text-5xl mb-4">📅</div>
              <p className="text-slate-600 font-semibold">No appointments found</p>
            </div>
          )}

          {!loading && appointments.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {appointments.map((item: any) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:-translate-y-1 transition"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">👨‍⚕️</span>
                      <div>
                        <p className="text-xs text-slate-400 font-semibold uppercase">Doctor</p>
                        <p className="text-slate-800 font-bold">{item.doctorName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">📅</span>
                      <div>
                        <p className="text-xs text-slate-400 font-semibold uppercase">Date</p>
                        <p className="text-slate-700 font-semibold">{item.date}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}
