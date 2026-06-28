"use client";

import Navbar from "@/components/Navbar";

export default function DashboardPage() {

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  return (

    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <div className="p-10">

        <h1 className="text-5xl font-bold mb-6">
          Dashboard
        </h1>

        <div className="
          bg-[#050816]
          border
          border-purple-500/20
          rounded-3xl
          p-8
          max-w-xl
        ">

          <h2 className="text-3xl font-semibold mb-4">
            Welcome, {user.fullName}
          </h2>

          <p className="text-gray-400 mb-2">
            Email: {user.email}
          </p>

          <p className="text-gray-400">
            Role: {user.role}
          </p>

        </div>

      </div>

    </div>
  );
}