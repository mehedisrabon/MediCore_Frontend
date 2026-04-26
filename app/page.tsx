import Header from "./components/header";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Header />
      <Navbar />

      <main>
        <h1>Welcome Patient</h1>
        <p>Register to manage your appointments and profile.</p>

        <br />

        <Link href="/patient-register">Register Now</Link>
      </main>

      <Footer />
    </>
  );
}