
import Link from "next/link";
import Header from "./components/header";
import Footer from "./components/footer";

export default function HomePage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-white text-slate-900">

        {/* HERO */}
        <section className="min-h-[720px] bg-gradient-to-br from-[#eef7ff] to-[#dbeeff] flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
            <div className="max-w-3xl">

              <p className="text-blue-600 font-semibold text-lg">
                MediCore Hospital
              </p>

              <h1 className="text-5xl font-black leading-tight mt-3">
                Your health, <span className="text-blue-600">managed</span> with care
              </h1>

              <p className="mt-6 text-slate-600 text-lg">
                Register as a patient or log in to access your dashboard,
                manage appointments, and view your medical profile securely.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/login"
                  className="bg-blue-600 text-white px-6 py-3 rounded font-bold hover:bg-blue-700 text-center transition-colors"
                >
                  Patient Login
                </Link>
                <Link
                  href="/patient-register"
                  className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded font-bold hover:bg-blue-50 text-center transition-colors"
                >
                  Register Now
                </Link>
              </div>

            </div>
          </div>
        </section>

        {/* INFO SECTION */}
        <section className="px-6 py-20 max-w-7xl mx-auto text-center">

       
          <p className="mt-3 text-slate-600 max-w-xl mx-auto">
            MediCore provides a safe and secure portal for patients to manage
            their appointments, view medical records, and stay connected with
            their healthcare team — all in one place.
          </p>

        </section>

      </main>

      <Footer />
    </>
  );
}



