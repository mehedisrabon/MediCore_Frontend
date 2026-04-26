"use client";

import { useState, FormEvent, JSX } from "react";
import { z } from "zod";
import Header from "../components/header";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

// Zod schema
const patientSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .min(3, "Name must be at least 3 characters"),

  age: z
    .number()
    .min(1, "Age is required"),

  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address")
    .regex(/@aiub\.edu$/, "Email must be aiub.edu"),

  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Must contain uppercase letter"),

  gender: z
    .string()
    .min(1, "Gender is required"),

  phoneNumber: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^[0-9]+$/, "Only numbers allowed"),
});

export default function PatientRegisterPage(): JSX.Element {
  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");

  const [error, setError] = useState<string>("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    const result = patientSchema.safeParse({
      name,
      age: Number(age),
      email,
      password,
      gender,
      phoneNumber,
    });

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    console.log(result.data);

    // reset form
    setName("");
    setAge("");
    setEmail("");
    setPassword("");
    setGender("");
    setPhoneNumber("");
    setError("");
  };

  return (
    <>
      <Header />
      <Navbar />

      <main>
        <h1>Patient Registration</h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label>Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label>Age</label>
            <input
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <div>
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div>
            <label>Gender</label>
            <input
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            />
          </div>

          <div>
            <label>Phone Number</label>
            <input
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />
          </div>

          {error && <p>{error}</p>}

          <button type="submit">Register</button>
        </form>
      </main>

      <Footer />
    </>
  );
}