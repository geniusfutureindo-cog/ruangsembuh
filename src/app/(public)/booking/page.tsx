import { createClient } from "@/utils/supabase/server";
import { BookingWizard } from "./booking-wizard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buat Janji - ruangsembuh.id",
  description: "Buat janji temu dengan psikolog profesional kami.",
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const initialServiceId = typeof params.service_id === 'string' ? params.service_id : undefined;
  const initialPsychologistId = typeof params.psychologist_id === 'string' ? params.psychologist_id : undefined;

  const supabase = await createClient();

  // Fetch active services
  const { data: services } = await supabase
    .from("services")
    .select("*")
    .order("price", { ascending: true });

  // Fetch active psychologists
  const { data: psychologists } = await supabase
    .from("psychologists")
    .select(`
      id,
      specialization,
      profiles ( full_name )
    `)
    .eq("is_active", true);

  return (
    <div className="container mx-auto px-4 py-12 flex-1 flex flex-col">
      <div className="max-w-3xl mx-auto w-full">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif font-bold text-slate-800 mb-2">Buat Janji Temu</h1>
          <p className="text-slate-600">Selesaikan beberapa langkah mudah di bawah ini.</p>
        </div>
        
        <BookingWizard 
          services={services || []} 
          psychologists={psychologists || []}
          initialServiceId={initialServiceId}
          initialPsychologistId={initialPsychologistId}
        />
      </div>
    </div>
  );
}
