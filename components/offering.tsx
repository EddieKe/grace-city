"use client"

import { motion } from "framer-motion"
import { Smartphone, Globe, CreditCard, Check, Copy } from "lucide-react"
import { toast } from "sonner"

export function Offering() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast("Paybill Copied!", {
      description: "May God Bless You.",
      icon: <Check className="w-4 h-4 text-emerald-500" />,
      duration: 3000,
      style: {
        background: "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(229, 231, 235, 0.5)",
      },
    })
  }

  return (
    <section id="giving" className="space-y-12">
      <div className="text-center space-y-4">
        <motion.h2
          className="font-serif text-3xl md:text-5xl font-bold text-slate-900"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Worship Through Giving
        </motion.h2>
        <motion.div
          className="h-1 w-24 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto"
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* M-Pesa Card */}
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-white/60 backdrop-blur-xl border border-white/60 shadow-2xl shadow-emerald-900/5 group"
          whileHover={{ scale: 1.02, y: -5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="absolute top-0 right-0 p-32 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-colors duration-500" />

          <div className="p-8 md:p-10 flex flex-col h-full items-center text-center space-y-6 relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center border border-emerald-100 shadow-inner">
              <Smartphone className="w-8 h-8 text-emerald-600" strokeWidth={1.5} />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-800">M-Pesa Paybill</h3>
              <p className="text-sm text-slate-500">Giving within Kenya</p>
            </div>

            <div className="w-full py-6 bg-white/50 rounded-xl border border-emerald-100/50 space-y-1">
              <div className="text-xs uppercase tracking-widest text-slate-400 font-medium">Business No.</div>
              <div className="text-4xl font-mono font-bold text-emerald-700 tracking-tight">247247</div>
              <div className="text-sm text-slate-500 pt-1">
                Account: <span className="font-semibold text-slate-700">Offering</span>
              </div>
            </div>

            <button
              onClick={() => copyToClipboard("247247")}
              className="w-full mt-auto py-4 px-6 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white font-semibold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:brightness-110 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <Copy className="w-4 h-4" />
              <span>Copy Paybill Number</span>
            </button>
          </div>
        </motion.div>

        {/* International Giving Card */}
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-white/60 backdrop-blur-xl border border-white/60 shadow-2xl shadow-blue-900/5 group"
          whileHover={{ scale: 1.02, y: -5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="absolute top-0 left-0 p-32 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors duration-500" />

          <div className="p-8 md:p-10 flex flex-col h-full items-center text-center space-y-6 relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center border border-blue-100 shadow-inner">
              <Globe className="w-8 h-8 text-blue-600" strokeWidth={1.5} />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-800">International Giving</h3>
              <p className="text-sm text-slate-500">Diaspora & Global Family</p>
            </div>

            <div className="w-full py-6 flex flex-col items-center justify-center space-y-4 flex-grow">
              <p className="text-slate-600 max-w-[240px]">
                Secure, fast, and reliable giving via PayPal or Credit/Debit Card.
              </p>
              <div className="flex gap-3 opacity-70">
                <CreditCard className="w-6 h-6 text-slate-400" />
                <div className="h-6 w-px bg-slate-200" />
                <span className="font-bold text-slate-400 italic">PayPal</span>
              </div>
            </div>

            <a
              href="https://paypal.me"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white font-semibold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:brightness-110 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <Globe className="w-4 h-4" />
              <span>Give Securely</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
