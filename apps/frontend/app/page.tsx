"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-blue-50 to-amber-50 px-6 py-10 overflow-hidden">

      {/* Background effects */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-blue-300/30 blur-3xl rounded-full animate-pulse" />
      <div className="absolute bottom-[-140px] right-[-140px] w-[380px] h-[380px] bg-amber-300/30 blur-3xl rounded-full animate-pulse" />

      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full gap-6">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Image
            src="/logo.jpeg"
            alt="Prisha Consulting"
            width={200}
            height={200}
            priority
            className="rounded-2xl shadow-2xl"
          />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold text-[#082B67]"
        >
          Prisha Consulting
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-2xl font-semibold text-amber-600"
        >
          Building Future-Ready Businesses
        </motion.p>

        {/* Description card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/70 backdrop-blur-md border border-gray-200 shadow-xl rounded-2xl p-6"
        >
          <p className="text-gray-700 text-sm md:text-base leading-7">
            We deliver innovative consulting, technology, and digital transformation
            solutions that help businesses scale smarter, faster, and more efficiently.
          </p>
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-600 to-amber-500 text-white font-medium shadow-lg animate-pulse">
            Launching Soon...
          </div>
        </motion.div>

        {/* Email section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="pt-2"
        >
          <p className="text-gray-600 text-sm">
            Support & Business Inquiries
          </p>

          <a
            href="mailto:priya@prishaconsulting.in"
            className="text-blue-700 font-semibold hover:underline text-base"
          >
            priya@prishaconsulting.in
          </a>
        </motion.div>

        {/* Footer (NOW NORMAL FLOW - NO OVERLAP) */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-xs text-gray-500 pt-6"
        >
          © {new Date().getFullYear()} Prisha Consulting. All rights reserved.
        </motion.p>

      </div>
    </main>
  );
}