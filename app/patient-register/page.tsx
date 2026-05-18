
"use client";

import { useState, FormEvent, JSX } from "react";
import { z } from "zod";
import Link from "next/link";
import axios from "axios";
import Header from "../components/header";
import Footer from "../components/footer";

const patientSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  age: z.number({ invalid_type_error: "Age is required" }).min(1, "Age must be at least 1"),
  email: z
    .string()
    .email("Invalid email address")
    .regex(/@aiub\.edu$/, "Email must end with @aiub.edu"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter"),
  gender: z.enum(["male", "female"], { errorMap: () => ({ message: "Select a valid gender" }) }),
  phoneNumber: z
    .string()
    .regex(/^[0-9]+$/, "Phone number must contain only numbers")
    .min(1, "Phone number is required"),
});

export default function PatientRegisterPage(): JSX.Element {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");
    setFieldErrors({});

    const result = patientSchema.safeParse({
      name, age: Number(age), email, password, gender, phoneNumber,
    });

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
    await axios.post("http://localhost:8000/patient", result.data);
      setSuccess(true);
    } catch (error: any) {
      setServerError(
        error.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gradient-to-br from-[#eef7ff] to-[#dbeeff] flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center">

            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h2 className="text-2xl font-black text-slate-900">Registration Successful!</h2>
            <p className="mt-2 text-slate-500">Your account has been created. You can now log in.</p>

            <div className="mt-8 flex flex-col gap-3">
              <Link href="/login" className="bg-blue-600 text-white px-6 py-3 rounded font-bold hover:bg-blue-700 transition-colors text-center">
                Go to Login
              </Link>
              <Link href="/" className="border-2 border-slate-300 text-slate-600 px-6 py-3 rounded font-bold hover:bg-slate-50 transition-colors text-center">
                Back to Home
              </Link>
            </div>

          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gradient-to-br from-[#eef7ff] to-[#dbeeff] flex items-center justify-center px-4 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-10 max-w-lg w-full">

          <h1 className="text-3xl font-black text-slate-900">Patient Registration</h1>
          <p className="mt-1 text-slate-500 text-sm">Create your MediCore account to get started.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe"
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              {fieldErrors.name && <p className="mt-1 text-xs text-red-500">{fieldErrors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Age</label>
              <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="25"
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              {fieldErrors.age && <p className="mt-1 text-xs text-red-500">{fieldErrors.age}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@aiub.edu"
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              {fieldErrors.email && <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 6 chars, one uppercase"
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              {fieldErrors.password && <p className="mt-1 text-xs text-red-500">{fieldErrors.password}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Gender</label>
              <select value={gender} onChange={(e) => setGender(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              {fieldErrors.gender && <p className="mt-1 text-xs text-red-500">{fieldErrors.gender}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number</label>
              <input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="01XXXXXXXXX"
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              {fieldErrors.phoneNumber && <p className="mt-1 text-xs text-red-500">{fieldErrors.phoneNumber}</p>}
            </div>

            {serverError && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3">
                {serverError}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? "Registering..." : "Create Account"}
            </button>

          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-600 font-semibold hover:underline">Login here</Link>
          </p>

        </div>
      </main>

      <Footer />
    </>
  );
}

