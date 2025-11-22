"use client"

import { useState } from "react"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { Church, Circle } from "lucide-react"
import Link from "next/link"

export function Header() {
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50)
  })

  const scrollToVideo = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-sm" : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="p-2 rounded-full bg-gold-50 border border-gold-200 group-hover:border-gold-400 transition-colors">
            <Church className="w-6 h-6 text-gold-500" strokeWidth={1.5} />
          </div>
          <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-slate-900">
            GRACE CITY <span className="text-sky-600">ONLINE</span>
          </span>
        </Link>

        <button
          onClick={scrollToVideo}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-white/60 backdrop-blur-md shadow-sm hover:bg-white hover:shadow-md transition-all"
        >
          <div className="relative flex items-center justify-center">
            <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-red-400 opacity-75"></span>
            <Circle className="w-3 h-3 text-red-500 fill-red-500" />
          </div>
          <span className="text-xs md:text-sm font-bold tracking-wider text-slate-700">LIVE SERVICE</span>
        </button>
      </div>
    </motion.header>
  )
}
