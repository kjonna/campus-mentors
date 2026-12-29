
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function RegisterPage() {
  const [role, setRole] = useState("student");

  function handleSubmit(event) {
    event.preventDefault();
    alert("Registration form submitted!");
  }

  return (
    <main className="min-h-screen bg-[#faf8f3] text-[#292b26]">

      {/* HEADER */}
      <header className="flex items-center justify-between bg-white px-6 md:px-16 py-5 border-b border-[#e9e3d9]">

        <h1 className="text-2xl font-bold">
          <span className="bg-[#b83e30] text-white rounded-lg px-2 py-1 mr-2">
            ✦
          </span>
          CampusMentor
        </h1>

        <p className="hidden md:block text-xs font-semibold">
          MENTORSHIP FOR STUDENTS
        </p>

        <p className="text-sm">
          Already a member?
          <Link href="/login" className="ml-2 text-[#b83e30] font-bold">
            Log in →
          </Link>
        </p>

      </header>

      {/* MAIN CONTENT */}
      <section className="max-w-6xl mx-auto px-5 py-10 md:py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">

          {/* LEFT: REGISTRATION FORM */}
          <div className="bg-white border border-[#e9e3d9] rounded-2xl p-6 md:p-8">

            <p className="text-xs font-bold text-[#b83e30] mb-2">
              GET STARTED
            </p>

            <h2 className="text-4xl font-serif mb-2">
              Create your account
            </h2>

            <p className="text-sm text-[#68685f] mb-6">
              Join as a student looking for guidance or as a
              professional ready to mentor.
            </p>

            <form onSubmit={handleSubmit}>

              {/* ROLE SELECTION */}
              <label className="block text-sm font-semibold mb-3">
                I&apos;m joining as a...
              </label>

              <div className="flex flex-wrap gap-2 mb-6">

                <button
                  type="button"
                  onClick={() => setRole("student")}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold border ${role === "student"
                    ? "bg-[#fbe4de] border-[#fbe4de] text-[#b83e30]"
                    : "bg-white border-[#e9e3d9]"
                    }`}
                >
                  Student / mentee
                </button>

                <button
                  type="button"
                  onClick={() => setRole("mentor")}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold border ${role === "mentor"
                    ? "bg-[#fbe4de] border-[#fbe4de] text-[#b83e30]"
                    : "bg-white border-[#e9e3d9]"
                    }`}
                >
                  Professional / mentor
                </button>

              </div>

              {/* FULL NAME */}
              <label className="block text-sm font-semibold mb-2">
                Full name
              </label>

              <input
                type="text"
                placeholder="Your name"
                required
                className="w-full border border-[#e9e3d9] rounded-lg p-3 text-sm mb-4 focus:outline-none focus:border-[#b83e30]"
              />

              {/* EMAIL */}
              <label className="block text-sm font-semibold mb-2">
                Email address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                required
                className="w-full border border-[#e9e3d9] rounded-lg p-3 text-sm mb-4 focus:outline-none focus:border-[#b83e30]"
              />

              {/* PASSWORD */}
              <label className="block text-sm font-semibold mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Create a password"
                minLength={12}
                required
                className="w-full border border-[#e9e3d9] rounded-lg p-3 text-sm focus:outline-none focus:border-[#b83e30]"
              />

              <p className="text-xs text-[#68685f] mt-3 mb-4">
                Use at least 12 characters.
              </p>

              {/* TERMS */}
              <label className="flex items-start gap-2 text-xs mb-5">
                <input type="checkbox" required className="mt-0.5" />
                <span>
                  I agree to the Terms of Use and Community Guidelines.
                </span>
              </label>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full bg-[#b83e30] hover:bg-[#9e3328] text-white font-semibold text-sm py-3 rounded-lg"
              >
                Create account
              </button>

            </form>

            <p className="text-sm text-[#b83e30] font-semibold mt-5">
              Already have an account? <Link href="/login" className="ml-2 text-[#b83e30] font-bold">
                Log in →
              </Link>
            </p>

          </div>

          {/* RIGHT: PROMOTIONAL SECTION */}
          <div className="overflow-hidden rounded-2xl bg-[#293b30]">

            <div className="p-7 md:p-8 text-white">

              <p className="text-xs font-semibold text-[#ded6c7] mb-3">
                MENTOR / MENTORSHIP
              </p>

              <h2 className="text-3xl md:text-4xl font-serif leading-tight mb-3">
                Good advice changes
                what feels possible.
              </h2>

              <p className="text-sm text-[#e0e5df]">
                Talk to a professional who&apos;s been where you are.
              </p>

            </div>

            <Image
              src="/images/mentorship.svg"
              alt="A student talking with a mentor"
              width={768}
              height={576}
              sizes="(min-width: 768px) 50vw, 100vw"
              unoptimized
              className="w-full h-64 md:h-72 object-cover"
            />

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-[#efede5] px-6 md:px-16 py-8">

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-5 text-xs">

          <p className="font-bold">
            FIELDGUIDE / CAREER MENTORSHIP
          </p>

          <div className="flex gap-5">
            <a href="#">Help center</a>
            <a href="#">Safety & reporting</a>
            <a href="#">Privacy</a>
          </div>

        </div>

      </footer>

    </main>
  );
}
