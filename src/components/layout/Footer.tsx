import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="font-serif text-2xl font-bold text-white mb-4 block">
            ruangsembuh.id
          </Link>
          <p className="text-sm max-w-sm mb-6 text-slate-400">
            Platform layanan psikologi profesional yang membantu Anda menemukan keseimbangan dan kesehatan mental yang lebih baik.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Layanan</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/layanan" className="hover:text-teal-400 transition-colors">Konseling Individu</Link></li>
            <li><Link href="/layanan" className="hover:text-teal-400 transition-colors">Konseling Pasangan</Link></li>
            <li><Link href="/layanan" className="hover:text-teal-400 transition-colors">Asesmen Psikologi</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Perusahaan</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/tentang" className="hover:text-teal-400 transition-colors">Tentang Kami</Link></li>
            <li><Link href="/psikolog" className="hover:text-teal-400 transition-colors">Tim Psikolog</Link></li>
            <li><Link href="/artikel" className="hover:text-teal-400 transition-colors">Artikel & Edukasi</Link></li>
            <li><Link href="/kontak" className="hover:text-teal-400 transition-colors">Hubungi Kami</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-sm text-center text-slate-500">
        &copy; {new Date().getFullYear()} ruangsembuh.id. All rights reserved.
      </div>
    </footer>
  );
}
