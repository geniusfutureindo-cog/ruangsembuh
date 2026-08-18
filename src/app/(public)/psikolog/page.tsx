import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = {
  title: "Direktori Psikolog - ruangsembuh.id",
  description: "Kenali profil psikolog profesional kami yang siap membantu perjalanan pemulihan Anda.",
};

export const revalidate = 3600; // ISR 1 Hour

export default async function PsikologPage() {
  const supabase = await createClient();
  
  // We need to join profiles and psychologists tables
  const { data: psychologists, error } = await supabase
    .from("psychologists")
    .select(`
      id,
      specialization,
      biography,
      is_active,
      profiles (
        full_name
      )
    `)
    .eq("is_active", true);

  if (error) {
    console.error("Error fetching psychologists:", error);
  }

  // Fallback data
  const displayPsychologists = psychologists && psychologists.length > 0 ? psychologists : [
    {
      id: "1",
      specialization: "Klinis Dewasa, Kecemasan & Depresi",
      biography: "Berpengalaman lebih dari 5 tahun menangani kasus kecemasan umum, depresi, dan isu karir.",
      profiles: { full_name: "Psikolog Sarah, M.Psi., Psikolog" }
    },
    {
      id: "2",
      specialization: "Psikologi Klinis & Hubungan",
      biography: "Fokus pada terapi pasangan, manajemen amarah, dan trauma masa kecil.",
      profiles: { full_name: "Psikolog Budi, M.Psi., Psikolog" }
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16 flex-1">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl font-serif font-bold text-slate-800 mb-4">Tim Psikolog Kami</h1>
        <p className="text-lg text-slate-600">
          Tim kami terdiri dari psikolog klinis berlisensi HIMPSI yang memiliki keahlian khusus untuk berbagai masalah psikologis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayPsychologists.map((psychologist: any) => (
          <Card key={psychologist.id} className="flex flex-col h-full hover:shadow-md transition-shadow overflow-hidden">
            <div className="h-48 bg-teal-100 flex items-center justify-center relative">
              {/* Placeholder for Photo */}
              <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-sm">
                <span className="text-2xl font-serif text-teal-600 font-bold">
                  {psychologist.profiles?.full_name?.charAt(0) || 'P'}
                </span>
              </div>
            </div>
            <CardHeader className="pt-6">
              <CardTitle className="text-xl mb-1">{psychologist.profiles?.full_name || 'Psikolog Anonim'}</CardTitle>
              <div className="text-sm font-medium text-teal-600 mb-3">
                {psychologist.specialization}
              </div>
              <p className="text-sm text-slate-600 line-clamp-3">
                {psychologist.biography}
              </p>
            </CardHeader>
            <CardContent className="flex-1">
              {/* Space for future details like tags */}
            </CardContent>
            <CardFooter className="pt-4 border-t border-slate-100">
              <Link href={`/booking?psychologist_id=${psychologist.id}`} className="w-full">
                <Button variant="outline" className="w-full">Buat Janji dengan Beliau</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
