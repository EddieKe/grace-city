"use client"

import { motion } from "framer-motion"
import { MessageCircle, Heart, ArrowRight } from "lucide-react"

export function Connection() {
  return (
    <section className="space-y-10">
      <div className="text-center space-y-2">
        <motion.h2
          className="font-serif text-3xl md:text-4xl font-bold text-slate-900"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Connect & Pray
        </motion.h2>
        <p className="text-slate-500">We are here to stand with you in faith.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8 max-w-3xl mx-auto">
        {/* Prayer Request */}
        <motion.a
          href="https://wa.me/?text=Hi%20Pastor,%20I%20would%20like%20to%20send%20a%20prayer%20request..."
          target="_blank"
          rel="noopener noreferrer"
          className="group relative overflow-hidden rounded-2xl bg-white/40 backdrop-blur-lg border border-white/50 p-6 hover:bg-white/60 transition-all"
          whileHover={{ y: -4 }}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-indigo-50 text-indigo-600 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-800">Send Prayer Request</h3>
              <p className="text-sm text-slate-500 mt-1">Chat directly with our Pastor</p>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
          </div>
        </motion.a>

        {/* Testimony */}
        <motion.a
          href="https://wa.me/?text=Hi,%20I%20want%20to%20share%20a%20testimony..."
          target="_blank"
          rel="noopener noreferrer"
          className="group relative overflow-hidden rounded-2xl bg-white/40 backdrop-blur-lg border border-white/50 p-6 hover:bg-white/60 transition-all"
          whileHover={{ y: -4 }}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-rose-50 text-rose-600 group-hover:scale-110 transition-transform">
              <Heart className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-800">Share a Testimony</h3>
              <p className="text-sm text-slate-500 mt-1">Tell us what God has done</p>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-rose-500 group-hover:translate-x-1 transition-all" />
          </div>
        </motion.a>
      </div>
    </section>
  )
}
