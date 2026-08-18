import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = {
  title: "Layanan - ruangsembuh.id",
  description: "Jelajahi berbagai layanan konseling dan asesmen psikologi profesional yang kami tawarkan.",
};

export const revalidate = 3600; // Revalidate every hour for ISR (Incremental Static Regeneration)

export default async function LayananPage() {
  const supabase = await createClient();
  const { data: services, error } = await supabase
    .from("services")
    .select("*")
    .order("price", { ascending: true });

  if (error) {
    console.error("Error fetching services:", error);
  }

  // Fallback data if DB is empty or fails
  const displayServices = services && services.length > 0 ? services : [
    {
      id: "1",
      name: "Konseling Individu (Online)",
      type: "counseling",
      duration_minutes: 60,
      price: 250000,
      description: "Sesi konseling 1-on-1 dengan psikolog klinis untuk mengatasi kecemasan, depresi, atau stres pekerjaan.",
    },
    {
      id: "2",
      name: "Konseling Pasangan",
      type: "counseling",
      duration_minutes: 90,
      price: 400000,
      description: "Bantuan profesional untuk memperbaiki komunikasi dan mengatasi konflik dalam hubungan Anda.",
    },
    {
      id: "3",
      name: "Asesmen Kepribadian Lengkap",
      type: "assessment",
      duration_minutes: 120,
      price: 600000,
      description: "Tes psikometri terstandar untuk pemahaman diri mendalam, termasuk laporan tertulis dari psikolog.",
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl font-serif font-bold text-slate-800 mb-4">Layanan Kami</h1>
        <p className="text-lg text-slate-600">
          Pilih layanan yang paling sesuai dengan kebutuhan Anda. Semua sesi dikelola oleh psikolog berlisensi dengan jaminan kerahasiaan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayServices.map((service) => (
          <Card key={service.id} className="flex flex-col h-full hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="text-sm font-semibold text-teal-600 mb-2 uppercase tracking-wide">
                {service.type === 'counseling' ? 'Konseling' : 'Asesmen'}
              </div>
              <CardTitle className="text-xl mb-2">{service.name}</CardTitle>
              <CardDescription className="text-base text-slate-600">
                {service.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-bold text-slate-900">
                  Rp {new Intl.NumberFormat('id-ID').format(service.price)}
                </span>
                <span className="text-slate-500 mb-1">/ {service.duration_minutes} menit</span>
              </div>
            </CardContent>
            <CardFooter>
              <Link href={`/booking?service_id=${service.id}`} className="w-full">
                <Button className="w-full">Pilih Layanan</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
