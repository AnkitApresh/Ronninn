"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

import Navbar from "@/components/Navbar";

import {
  getUser,
  isAuthenticated,
  logout,
} from "@/lib/auth";

export default function EmployerDashboard() {

  const router = useRouter();

  useEffect(() => {

    const authenticated = isAuthenticated();

    const user = getUser();

    if (!authenticated || !user) {

      router.push("/login");

      return;
    }

    if (user.role !== "employer") {

      router.push("/login");

      return;
    }

  }, [router]);

  const user = getUser();

  if (!user) {

    return null;
  }

  return (

    <main className="min-h-screen bg-black text-white">

      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="flex items-center justify-between mb-10">

          <div>

            <h1 className="text-5xl font-bold mb-3">
              Employer Dashboard
            </h1>

            <p className="text-gray-400">
              Welcome back, {user.fullName}
            </p>

          </div>

          <button
            onClick={logout}
            className="bg-red-500/20 border border-red-500 text-red-400 px-5 py-3 rounded-xl hover:bg-red-500 hover:text-white transition"
          >
            Logout
          </button>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-[#050816] border border-purple-500/20 rounded-3xl p-8">

            <h2 className="text-2xl font-semibold mb-3">
              Job Posts
            </h2>

            <p className="text-gray-400">
              Create and manage job listings.
            </p>

          </div>

          <div className="bg-[#050816] border border-purple-500/20 rounded-3xl p-8">

            <h2 className="text-2xl font-semibold mb-3">
              AI Screening
            </h2>

            <p className="text-gray-400">
              Analyze candidate matches instantly.
            </p>

          </div>

          <div className="bg-[#050816] border border-purple-500/20 rounded-3xl p-8">

            <h2 className="text-2xl font-semibold mb-3">
              Interviews
            </h2>

            <p className="text-gray-400">
              Schedule and review interviews.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}