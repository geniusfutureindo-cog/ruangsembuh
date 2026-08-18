import Link from "next/link";
import { Button } from "../ui/button";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-serif text-2xl font-bold text-teal-600">
            ruangsembuh.id
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link href="/layanan" className="hover:text-teal-600 transition-colors">Layanan</Link>
            <Link href="/psikolog" className="hover:text-teal-600 transition-colors">Psikolog</Link>
            <Link href="/artikel" className="hover:text-teal-600 transition-colors">Artikel</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="hidden sm:inline-flex">Masuk</Button>
          </Link>
          <Link href="/booking">
            <Button>Buat Janji</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
