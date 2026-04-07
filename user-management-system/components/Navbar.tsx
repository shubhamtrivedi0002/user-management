"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold text-indigo-600">
            UserManager
          </Link>
          <div className="flex gap-4">
            <Link
              href="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                pathname === "/"
                  ? "bg-indigo-100 text-indigo-700"
                  : "text-gray-600 hover:text-indigo-600 hover:bg-gray-50"
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/users/add"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                pathname === "/users/add"
                  ? "bg-indigo-100 text-indigo-700"
                  : "text-gray-600 hover:text-indigo-600 hover:bg-gray-50"
              }`}
            >
              Add User
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
