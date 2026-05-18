
"use client";

import { useState, FormEvent, JSX } from "react";
import { z } from "zod";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import Header from "../../components/header";
import Footer from "../../components/footer";

const appointmentSchema = z.object({
  doctorName: z.string().min(3, "Doctor name must be at least 3 characters"),
  date: z.string().min(1, "Date is required"),
});

export default function TakeAppointment(): JSX.Element {

  const params = useParams();
  const id = params.id as string;

  const [doctorName, setDoctorName] = useState<string>("");
  const [date, setDate] = useState<string>("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setServerError("");
    setFieldErrors({});
    setSuccess("");

    const result = appointmentSchema.safeParse({ doctorName, date });

    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as string;
        if (!errors[field]) errors[field] = issue.message;
      });
      setFieldErrors(errors);
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("access_token");
      await axios.post(
        `http://localhost:8000/patient/${id}/appointment`,
        { doctorName, date },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setSuccess("Appointment booked successfully!");
      setDoctorName("");
      setDate("");

    } catch (error: any) {
      console.error(error);
      setServerError(
        error.response?.data?.message || "Failed to book appointment."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gradient-to-br from-[#eef7ff] to-[#dbeeff] flex items-center justify-center px-4 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-10 max-w-lg w-full">

          <h1 className="text-3xl font-black text-slate-900">Book Appointment</h1>
          <p className="mt-1 text-slate-500 text-sm">
            Enter doctor name and preferred date to book your appointment.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Doctor Name</label>
              <input
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                placeholder="Dr. Ahmed Reza"
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {fieldErrors.doctorName && (
                <p className="mt-1 text-xs text-red-500">{fieldErrors.doctorName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Appointment Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {fieldErrors.date && (
                <p className="mt-1 text-xs text-red-500">{fieldErrors.date}</p>
              )}
            </div>

            {serverError && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3">
                {serverError}
              </div>
            )}

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-600 text-sm rounded-lg px-4 py-3">
                {success}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Booking..." : "Book Appointment"}
            </button>

          </form>

          <div className="mt-6 flex flex-col gap-3">
            <Link
              href={`/patient-appointments/${id}`}
              className="text-center text-blue-600 font-semibold hover:underline text-sm"
            >
              View My Appointments →
            </Link>
            <Link
              href="/dashboard"
              className="text-center text-slate-500 hover:underline text-sm"
            >
              Back to Dashboard
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}