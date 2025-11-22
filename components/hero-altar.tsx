"use client"

import { motion } from "framer-motion"

export function HeroAltar() {
  return (
    <section className="pt-32 md:pt-40 flex flex-col items-center">
      <motion.div
        className="w-full max-w-5xl mx-auto relative group"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Divine Glow behind the video */}
        <div className="absolute -inset-4 bg-gold-400/20 blur-3xl rounded-[30px] group-hover:bg-gold-400/30 transition-all duration-1000" />

        {/* The Altar / Video Container */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl shadow-gold-500/20 border-[3px] border-gold-400/50 ring-1 ring-white/20 z-10">
          <iframe
            className="w-full h-full object-cover rounded-xl border-4 border-amber-400/30 shadow-[0_0_40px_-10px_rgba(251,191,36,0.6)]"
            src="https://www.youtube.com/embed/ScXs7L0vhZ4?autoplay=1&mute=1&controls=0&rel=0&loop=1&playlist=ScXs7L0vhZ4"
            title="Sunday Service Stream"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />

          {/* Offline / Placeholder State (Optional - can be hidden when live) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/10">
            {/* This would be visible if the iframe is empty or loading */}
          </div>
        </div>

        {/* The Ticker */}
        <div className="mt-6 mx-auto max-w-3xl overflow-hidden rounded-full bg-white/40 backdrop-blur-md border border-white/50 shadow-lg shadow-sky-500/5 relative">
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white/80 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white/80 to-transparent z-10" />

          <div className="flex overflow-x-hidden py-3">
            <div className="animate-marquee whitespace-nowrap flex items-center gap-8 text-sm font-medium text-slate-600 tracking-wide">
              <span className="mx-4">Welcome to our Online Experience</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
              <span className="mx-4">We are glad you are here</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
              <span className="mx-4">Worship through Giving details below</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
              <span className="mx-4">Service begins at 10:00 AM EAT</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
              <span className="mx-4">Jesus is Lord</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
