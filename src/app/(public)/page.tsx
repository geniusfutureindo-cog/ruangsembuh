import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="bg-teal-50 py-20 px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-slate-800 mb-6 leading-tight">
            Temukan Ketenangan, <br className="hidden sm:block" />
            <span className="text-teal-600">Pulihkan Langkahmu</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            Layanan konseling dan asesmen psikologi profesional yang mudah diakses, aman, dan berpusat pada kesehatan mental Anda.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/booking">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8">Buat Janji Sekarang</Button>
            </Link>
            <Link href="/layanan">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8">Lihat Layanan</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-8">Dipercaya Oleh Ratusan Klien</p>
          <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale">
            {/* Logos or text representations of trust */}
            <div className="text-2xl font-bold font-serif text-slate-300">Klinik Sehat</div>
            <div className="text-2xl font-bold font-serif text-slate-300">Peduli Mental</div>
            <div className="text-2xl font-bold font-serif text-slate-300">Yayasan Jiwa</div>
          </div>
        </div>
      </section>
    </div>
  );
}
