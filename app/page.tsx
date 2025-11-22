import { Header } from "@/components/header"
import { HeroAltar } from "@/components/hero-altar"
import { Offering } from "@/components/offering"
import { Connection } from "@/components/connection"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-white selection:bg-gold-200 selection:text-gold-900">
      {/* Ambient Light / The Glory */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] rounded-full bg-gold-100/40 blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-sky-100/40 blur-[100px] animate-pulse-slow delay-1000" />
      </div>

      <div className="relative z-10">
        <Header />

        <div className="container mx-auto px-4 space-y-24 pb-24">
          <HeroAltar />
          <Offering />
          <Connection />
        </div>

        <Footer />
      </div>
    </main>
  )
}
