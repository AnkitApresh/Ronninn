"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";

import { signupUser } from "@/services/authService";

import { useRouter } from "next/navigation";

export default function SignupPage() {

  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "candidate",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      const data = await signupUser(formData);

      // Save token
      localStorage.setItem("token", data.token);

      // Save user
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      alert("Account created successfully!");

      router.push("/login");

    } catch (error: any) {

      alert(
        error.response?.data?.message ||
        "Something went wrong"
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">

      <Navbar />

      <div className="flex items-center justify-center py-20 px-6">

        <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-3xl p-10 shadow-2xl">

          <h1 className="text-4xl font-bold mb-2">
            Create Account
          </h1>

          <p className="text-gray-400 mb-8">
            Join Ronninn and connect with the future of AI work.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div>
              <label className="block mb-2 text-sm text-gray-400">
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black border border-zinc-700 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-400">
                Email
              </label>

              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black border border-zinc-700 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-400">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black border border-zinc-700 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-400">
                I am a...
              </label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black border border-zinc-700 focus:outline-none focus:border-purple-500"
              >
                <option value="candidate">
                  Candidate
                </option>

                <option value="employer">
                  Employer
                </option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 transition p-4 rounded-xl font-semibold text-lg"
            >
              {
                loading
                  ? "Creating Account..."
                  : "Create Account"
              }
            </button>

          </form>

        </div>

      </div>

    </main>
  );
}