"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

export function Sidebar() {
  const pathname = usePathname();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const fetchRole = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Fetch role from profiles table
        const { data } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();
        if (data) {
          setRole(data.role);
        }
      }
    };
    fetchRole();
  }, []);

  const patientLinks = [
    { name: "Beranda", href: "/dashboard/patient" },
    { name: "Riwayat Sesi", href: "/dashboard/patient/history" },
    { name: "Pengaturan", href: "/dashboard/patient/settings" },
  ];

  const adminLinks = [
    { name: "Overview", href: "/dashboard/admin" },
    { name: "Verifikasi Pembayaran", href: "/dashboard/admin/payments" },
    { name: "Kelola Layanan", href: "/dashboard/admin/services" },
  ];

  const psychologistLinks = [
    { name: "Jadwal Saya", href: "/dashboard/psychologist" },
    { name: "Rekam Medis", href: "/dashboard/psychologist/emr" },
  ];

  let links = patientLinks;
  if (role === "admin") links = adminLinks;
  if (role === "psychologist") links = psychologistLinks;

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen fixed">
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <Link href="/" className="font-serif text-xl font-bold text-white">
          ruangsembuh.id
        </Link>
      </div>
      <nav className="flex-1 py-6 px-4 space-y-2">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`block px-4 py-2.5 rounded-xl transition-colors ${
                isActive
                  ? "bg-teal-900/50 text-teal-400 font-medium"
                  : "hover:bg-slate-800 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-800">
        <Button variant="ghost" className="w-full text-slate-300 hover:text-white hover:bg-slate-800 justify-start" onClick={handleLogout}>
          Keluar
        </Button>
      </div>
    </div>
  );
}
