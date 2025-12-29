"use client"

import MobileMenu from "@/components/MobileMenu"

export default function Navbar() {
  return (
    <header className="flex items-center justify-between p-4">
      <h1 className="font-bold text-lg">MyApp</h1>
      <MobileMenu />
    </header>
  )
}
