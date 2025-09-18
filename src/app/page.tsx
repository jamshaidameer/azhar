"use client"

import Image from "next/image"
import Link from "next/link"
import Footer from "./Component/footer"

export default function Home() {
  return (
    <main
      className="relative min-h-screen bg-cover bg-center text-white flex flex-col justify-between"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full flex justify-center space-x-8 py-6 z-20">
        <Link href="/" className="hover:text-blue-400">Home</Link>
        <Link href="/about" className="hover:text-blue-400">About</Link>
        <Link href="/contact" className="hover:text-blue-400">Contact</Link>
      </nav>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 flex-grow justify-center">
        {/* Profile */}
        <Image
          src="/my pic.jpg"
          alt="My Pic"
          width={180}
          height={180}
          className="rounded-full shadow-2xl border-4 border-white"
        />
        <h1 className="text-5xl font-extrabold mt-6 bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
          Jamshaid Ameer
        </h1>
        <p className="text-gray-300 mt-2 text-xl">Creative Frontend Developer</p>

        {/* Glass Cards (About & Contact Only) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-16 w-full max-w-3xl">
          <Link href="/about">
            <div className="backdrop-blur-md bg-white/10 hover:bg-white/20 transition p-8 rounded-2xl shadow-lg cursor-pointer">
              <h2 className="text-2xl font-bold mb-2">About</h2>
              <p className="text-gray-200 text-sm">Learn more about me</p>
            </div>
          </Link>
          <Link href="/contact">
            <div className="backdrop-blur-md bg-white/10 hover:bg-white/20 transition p-8 rounded-2xl shadow-lg cursor-pointer">
              <h2 className="text-2xl font-bold mb-2">Contact</h2>
              <p className="text-gray-200 text-sm">Get in touch</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  )
}
