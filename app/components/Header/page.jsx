"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">
          🩺 <span className="text-emerald-500">HealthCare+</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium items-center">
          <li>
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
          </li>
          <li>
            <Link href="/services" className="hover:text-blue-600">
              Services
            </Link>
          </li>
          <li>
            <Link href="/doctors" className="hover:text-blue-600">
              Doctors
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-blue-600">
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-blue-600">
              Contact
            </Link>
          </li>
        </ul>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex gap-4">
          <Link
            href="/register"
            className="px-5 py-2 rounded-full border border-blue-500 text-blue-600 font-semibold hover:bg-blue-50 transition"
          >
            Register
          </Link>
          <Link
            href="/appointment"
            className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 to-emerald-400 text-white font-semibold hover:shadow-lg transition"
          >
            Book Appointment
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-2xl">
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4">
          <Link href="/" className="block">
            Home
          </Link>
          <Link href="/services" className="block">
            Services
          </Link>
          <Link href="/doctors" className="block">
            Doctors
          </Link>
          <Link href="/about" className="block">
            About
          </Link>
          <Link href="/contact" className="block">
            Contact
          </Link>

          {/* Mobile CTA Buttons */}
          <div className="flex flex-col gap-2 mt-4">
            <Link
              href="/register"
              className="block text-center px-4 py-2 rounded-full border border-blue-500 text-blue-600 hover:bg-blue-50 transition"
            >
              Register
            </Link>
            <Link
              href="/appointment"
              className="block text-center px-4 py-2 rounded-full bg-blue-600 text-white"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
