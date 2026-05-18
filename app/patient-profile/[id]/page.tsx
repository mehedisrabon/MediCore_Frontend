
"use client";

import { useEffect, useState, use, JSX } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "../../components/header";
import Footer from "../../components/footer";

export default function PatientProfile({ params }: any): JSX.Element {

  const resolvedParams = use(params);
  const id = resolvedParams.id;

  const router = useRouter();

  const [patient, setPatient] = useState<any>(null);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [myPatientId, setMyPatientId] = useState<string>("");

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/login");
      return;
    }

    const storedId = localStorage.getItem("patientId");
    if (storedId) setMyPatientId(storedId);

    fetchPatient(token);
  }, []);

  async function fetchPatient(token: string): Promise<void> {
    try {
      const response = await axios.get(
        `http://localhost:8000/patient/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setPatient(response.data);
    } catch (error) {
      console.error(error);
      setError("Failed to fetch patient details.");
    }
  }

  async function deletePatient(): Promise<void> {
    const confirmed = confirm("Are you sure you want to delete your account? This cannot be undone.");
    if (!confirmed) return;

    try {
      const token = localStorage.getItem("access_token");
      await axios.delete(`http://localhost:8000/patient/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      localStorage.removeItem("access_token");
      localStorage.removeItem("patientId");
      localStorage.removeItem("patientName");

      setSuccess("Account deleted successfully.");
      setPatient(null);

      setTimeout(() => router.push("/"), 1500);

    } catch (error) {
      console.error(error);
      setError("Failed to delete account.");
    }
  }

  const isMyProfile = String(myPatientId) === String(id);

  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 py-12 px-5">
        <div className="max-w-3xl mx-auto">

          <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">

            <div className="flex items-center justify-between mb-6">
              <h1 className="text-4xl font-black text-blue-600">
                Patient Profile
              </h1>
              {isMyProfile && (
                <span className="bg-blue-100 text-blue-600 text-sm font-bold px-3 py-1 rounded-full">
                  MY PROFILE
                </span>
              )}
            </div>

            {error && (
              <p className="bg-red-100 text-red-600 px-4 py-3 rounded-lg font-semibold mb-4">
                {error}
              </p>
            )}

            {success && (
              <p className="bg-green-100 text-green-600 px-4 py-3 rounded-lg font-semibold mb-4">
                {success}
              </p>
            )}

            {patient && (
              <div className="space-y-4">

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <span className="text-2xl">🧑‍⚕️</span>
                  <div>
                    <p className="text-sm text-slate-500 font-semibold">Full Name</p>
                    <p className="text-lg font-black text-slate-800">{patient.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <span className="text-2xl">🎂</span>
                  <div>
                    <p className="text-sm text-slate-500 font-semibold">Age</p>
                    <p className="text-lg font-bold text-slate-800">{patient.age} years old</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <span className="text-2xl">📧</span>
                  <div>
                    <p className="text-sm text-slate-500 font-semibold">Email</p>
                    <p className="text-lg font-bold text-slate-800">{patient.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <span className="text-2xl">⚧️</span>
                  <div>
                    <p className="text-sm text-slate-500 font-semibold">Gender</p>
                    <p className="text-lg font-bold text-slate-800 capitalize">{patient.gender}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="text-sm text-slate-500 font-semibold">Phone Number</p>
                    <p className="text-lg font-bold text-slate-800">{patient.phoneNumber}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4">
                  {isMyProfile && (
                    <>
                      <Link href={`/patient-update/${id}`}>
                        <button className="bg-blue-600 text-white px-5 py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                          Update Profile
                        </button>
                      </Link>
                      <button
                        onClick={deletePatient}
                        className="bg-red-500 text-white px-5 py-3 rounded-lg font-bold hover:bg-red-600 transition"
                      >
                        Delete Account
                      </button>
                    </>
                  )}
                  <Link href="/dashboard">
                    <button className="border border-slate-300 px-5 py-3 rounded-lg font-semibold hover:bg-slate-100 transition">
                      Back to Dashboard
                    </button>
                  </Link>
                </div>

              </div>
            )}

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}

