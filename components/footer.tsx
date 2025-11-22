export function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-white py-12 mt-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-30" />

      {/* Ambient glow in footer */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-blue-900/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="text-center md:text-left">
          <p className="font-serif text-lg text-gold-200">Grace City Online</p>
          <p className="text-slate-400 text-sm mt-1">© 2025 All rights reserved.</p>
        </div>

        <div className="text-center md:text-right">
          <p className="text-xs text-slate-600 hover:text-slate-500 transition-colors">
            Digital Ministry by Kingdom Tech
          </p>
        </div>
      </div>
    </footer>
  )
}
