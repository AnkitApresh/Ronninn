"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();

    router.push("/login");
  };

  const dashboardLink =
    user?.role === "candidate"
      ? "/candidate/dashboard"
      : user?.role === "employer"
      ? "/employer/dashboard"
      : "/admin/dashboard";

  return (
    <nav
      className="
      sticky
      top-0
      z-50
      backdrop-blur-lg
      bg-black/70
      border-b
      border-white/10
      "
    >
      <div
        className="
        max-w-6xl
        mx-auto
        px-6
        py-4
        flex
        items-center
        justify-between
        "
      >
        {/* Logo */}

        <Link href="/">
          <h1
            className="
            text-2xl
            font-bold
            text-white
            "
          >
            <span className="text-purple-500">
              R
            </span>
            onninn
          </h1>
        </Link>

        {/* Right Side */}

        <div
          className="
          flex
          items-center
          gap-3
          "
        >
          {user ? (
            <>
              {/* User Info */}

              <div
                className="
                hidden
                md:block
                text-right
                mr-3
                "
              >
                <p
                  className="
                  text-white
                  font-medium
                  "
                >
                  {user.fullName || user.name}
                </p>

                <p
                  className="
                  text-xs
                  text-gray-500
                  capitalize
                  "
                >
                  {user.role}
                </p>
              </div>

              {/* Dashboard */}

              <Link href={dashboardLink}>
                <button
                  className={`
                  px-4
                  py-2
                  rounded-xl
                  transition

                  ${
                    pathname.includes(
                      "dashboard"
                    )
                      ? "bg-purple-600 text-white"
                      : "border border-gray-700 hover:border-purple-500"
                  }
                  `}
                >
                  Dashboard
                </button>
              </Link>

              {/* Settings */}

              <Link href="/settings">
                <button
                  className={`
                  px-4
                  py-2
                  rounded-xl
                  transition

                  ${
                    pathname.includes(
                      "settings"
                    )
                      ? "bg-purple-600 text-white"
                      : "border border-gray-700 hover:border-purple-500"
                  }
                  `}
                >
                  Settings
                </button>
              </Link>

              {/* Logout */}

              <button
                onClick={handleLogout}
                className="
                px-4
                py-2
                rounded-xl
                bg-red-600
                hover:bg-red-700
                transition
                "
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login">
                <button
                  className="
                  px-4
                  py-2
                  border
                  border-gray-700
                  rounded-xl
                  hover:border-purple-500
                  transition
                  "
                >
                  Login
                </button>
              </Link>

              <Link href="/signup">
                <button
                  className="
                  px-4
                  py-2
                  rounded-xl
                  bg-purple-600
                  hover:bg-purple-700
                  transition
                  "
                >
                  Sign Up
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}