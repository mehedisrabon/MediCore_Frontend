
"use client";

import { useEffect, useState, use, FormEvent, JSX } from "react";
import * as z from "zod";
import axios from "axios";
import { useRouter } from "next/navigation";
import Header from "../../components/header";
import Footer from "../../components/footer";

const updateSchema = z.object({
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

export default function PatientUpdate({ params }: any): JSX.Element {

  const resolvedParams = use(params);
  const id = resolvedParams.id;

  const router = useRouter();

  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [newPasswordOnly, setNewPasswordOnly] = useState<string>("");

  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [unauthorized, setUnauthorized] = useState<boolean>(false);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/login");
      return;
    }

    const myId = localStorage.getItem("patientId");
    if (String(myId) !== String(id)) {
      setUnauthorized(true);
      return;
    }

    fetchPatient(token);
  }, [id]);

  async function fetchPatient(token: string): Promise<void> {
    try {
      const response = await axios.get(
        `http://localhost:8000/patient/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = response.data;
      setName(data.name);
      setAge(String(data.age));
      setEmail(data.email);
      setGender(data.gender);
      setPhoneNumber(data.phoneNumber);

    } catch (error) {
      console.error(error);
      setError("Failed to fetch patient details.");
    }
  }

  async function handleUpdate(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setError("");
    setSuccess("");

    const result = updateSchema.safeParse({
      name, age: Number(age), email, password, gender, phoneNumber,
    });

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    try {
      const token = localStorage.getItem("access_token");
      await axios.put(
        `http://localhost:8000/patient/${id}`,
        result.data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      localStorage.setItem("patientName", name);
      setSuccess("Profile updated successfully.");
      setPassword("");

    } catch (error) {
      console.error(error);
      setError("Failed to update profile.");
    }
  }

  async function handlePatchPassword(): Promise<void> {
    setError("");
    setSuccess("");

    if (newPasswordOnly.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      const token = localStorage.getItem("access_token");
      await axios.patch(
        `http://localhost:8000/patient/${id}`,
        { password: newPasswordOnly },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setSuccess("Password updated successfully.");
      setNewPasswordOnly("");
    } catch (error) {
      setError("Failed to update password.");
    }
  }

  if (unauthorized) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-xl p-10 text-center max-w-md">
            <div className="text-6xl mb-4">🚫</div>
            <h1 className="text-3xl font-black text-red-600">Access Denied</h1>
            <p className="text-slate-600 mt-4">You can only update your own profile.</p>
            <div className="mt-6 flex justify-center gap-4">
              <a href="/dashboard">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                  Go to Dashboard
                </button>
              </a>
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

      <main className="min-h-screen bg-slate-100 py-12 px-4">
        <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8 border border-slate-200">

          <div className="text-center mb-8">
            <h1 className="text-4xl font-black text-slate-800">Update My Profile</h1>
            <p className="text-slate-500 mt-2">Modify your information and save your updates</p>
          </div>

          <form onSubmit={handleUpdate} className="space-y-6">

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">{error}</div>
            )}

            {success && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">{success}</div>
            )}

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
              <input
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Age</label>
              <input
                type="number"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter your age"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
              <input
                type="email"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@aiub.edu"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">New Password</label>
              <input
                type="password"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 chars, one uppercase"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Gender</label>
              <select
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition bg-white"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
              <input
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="01XXXXXXXXX"
              />
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700 shadow-lg shadow-blue-600/30"
              >
                Update Profile
              </button>
              <a href={`/patient-profile/${id}`}>
                <button type="button" className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100">
                  View My Profile
                </button>
              </a>
              <a href="/dashboard">
                <button type="button" className="rounded-lg border border-blue-600 px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white">
                  Back to Dashboard
                </button>
              </a>
            </div>

          </form>

          {/* PATCH - Quick Password Update */}
          <div className="border-t border-slate-200 mt-8 pt-8">
            <h2 className="text-lg font-bold text-slate-700 mb-1">Quick Password Update</h2>
            <p className="text-sm text-slate-500 mb-4">Only updates your password without touching other fields.</p>
            <div className="flex gap-3">
              <input
                type="password"
                className="flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition"
                value={newPasswordOnly}
                onChange={(e) => setNewPasswordOnly(e.target.value)}
                placeholder="Enter new password (min 6 chars)"
              />
              <button
                type="button"
                onClick={handlePatchPassword}
                className="rounded-lg bg-yellow-500 px-5 py-3 font-bold text-white hover:bg-yellow-600 transition"
              >
                Update Password
              </button>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
