"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

const MobileMenu: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false)

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setMobileMenuOpen(true)}
        aria-label="Open menu"
        className="md:hidden p-2 rounded-xl text-blue-600 hover:bg-blue-100 transition"
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Overlay + Fullscreen Menu */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-500 ease-[cubic-bezier(.4,0,.2,1)]
        ${mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        {/* Overlay */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="absolute inset-0 backdrop-blur-md"
          style={{ background: "linear-gradient(135deg, #020617, #1e3a8a)" }}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-full transform transition-transform duration-500
          ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
          style={{
            background: "linear-gradient(135deg, #0f172a, #2563eb, #38bdf8)",
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-black/10">
            <h2 className="text-xl font-bold text-gray-900">Navigation</h2>

            <button
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="p-2 rounded-xl hover:bg-black/10 transition"
            >
              <X className="h-7 w-7 text-gray-900" />
            </button>
          </div>

          {/* Menu Links */}
          <nav className="flex flex-col items-center justify-center gap-8 h-full -mt-20 text-gray-900">
            <a href="/" className="text-2xl font-semibold hover:text-blue-700 transition" onClick={() => setMobileMenuOpen(false)}>
              Home
            </a>
            <a href="/about" className="text-2xl font-semibold hover:text-blue-700 transition" onClick={() => setMobileMenuOpen(false)}>
              About
            </a>
            <a href="/services" className="text-2xl font-semibold hover:text-blue-700 transition" onClick={() => setMobileMenuOpen(false)}>
              Services
            </a>
            <a href="/contact" className="text-2xl font-semibold hover:text-blue-700 transition" onClick={() => setMobileMenuOpen(false)}>
              Contact
            </a>
          </nav>
        </div>
      </div>
    </>
  )
}

export default MobileMenu
