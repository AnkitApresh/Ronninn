"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import Navbar from "@/components/Navbar";

import { loginUser } from "@/services/authService";

export default function LoginPage() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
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

      const data = await loginUser(formData);

      localStorage.setItem("user", JSON.stringify(data.user));

      if (data.token) {localStorage.setItem("token",data.token);}

      if (data.user.role === "candidate") {

        router.push("/candidate/dashboard");

      } else if (data.user.role === "employer") {

        router.push("/employer/dashboard");

      } else if (data.user.role === "admin") {

        router.push("/admin/dashboard");
      }

    } catch (error: any) {

      alert(error.message || "Login failed. Please try again.");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-black">

      <Navbar />

      <div className="flex items-center justify-center px-6 pt-20">

        <div className="w-full max-w-md bg-[#050816] border border-purple-500/20 rounded-3xl p-10 shadow-2xl">

          <h1 className="text-5xl font-bold text-white mb-3">
            Welcome Back
          </h1>

          <p className="text-gray-400 mb-10">
            Login to your Ronninn account
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <div>

              <label className="text-gray-300 text-sm block mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="
                  w-full
                  bg-black
                  border
                  border-gray-700
                  rounded-xl
                  px-5
                  py-4
                  text-white
                  outline-none
                  focus:border-purple-500
                "
              />

            </div>

            <div>

              <label className="text-gray-300 text-sm block mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                required
                className="
                  w-full
                  bg-black
                  border
                  border-gray-700
                  rounded-xl
                  px-5
                  py-4
                  text-white
                  outline-none
                  focus:border-purple-500
                "
              />

            </div>

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                bg-gradient-to-r
                from-purple-700
                to-fuchsia-500
                text-white
                py-4
                rounded-xl
                font-semibold
                text-lg
                hover:opacity-90
                transition
              "
            >

              {
                loading
                  ? "Logging in..."
                  : "Login"
              }

            </button>

          </form>

        </div>

      </div>

    </div>
  );
}