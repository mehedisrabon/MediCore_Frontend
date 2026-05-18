
"use client";

import { useState, FormEvent, JSX } from "react";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import Header from "../components/header";
import Footer from "../components/footer";

const loginSchema = z.object({
  email: z
    .string()
    .email("Invalid email address")
    .regex(/@aiub\.edu$/, "Email must end with @aiub.edu"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export default function LoginPage(): JSX.Element {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");
    setFieldErrors({});

    const result = loginSchema.safeParse({ email, password });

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
      const response = await axios.post(
        "http://localhost:8000/auth/login",
        result.data
      );

      const data = response.data;

      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("patientId", String(data.id));
      localStorage.setItem("patientName", data.name);

      router.push("/dashboard");

    } catch (error: any) {
      setServerError(
        error.response?.data?.message || "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gradient-to-br from-[#eef7ff] to-[#dbeeff] flex items-center justify-center px-4 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full">

          <h1 className="text-3xl font-black text-slate-900">Patient Login</h1>
          <p className="mt-1 text-slate-500 text-sm">
            Welcome back. Sign in to access your portal.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@aiub.edu"
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {fieldErrors.email && (
                <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {fieldErrors.password && (
                <p className="mt-1 text-xs text-red-500">{fieldErrors.password}</p>
              )}
            </div>

            {serverError && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3">
                {serverError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Login"}
            </button>

          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link href="/patient-register" className="text-blue-600 font-semibold hover:underline">
              Register here
            </Link>
          </p>

        </div>
      </main>

      <Footer />
    </>
  );
}
