import { createClient } from "@/utils/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadProofButton } from "@/components/dashboard/UploadProofButton";

export default async function PatientDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  // Fetch upcoming appointments
  const { data: appointments } = await supabase
    .from("appointments")
    .select(`
      id,
      schedule_date,
      schedule_start_time,
      status,
      total_amount,
      services ( name ),
      psychologists ( profiles ( full_name ) )
    `)
    .eq("patient_id", user.id)
    .order("schedule_date", { ascending: false });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-slate-800">
          Selamat datang kembali
        </h1>
        <p className="text-slate-600 mt-2">
          Kelola jadwal terapi dan riwayat sesi Anda di sini.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-teal-600 text-white border-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-teal-50">Sesi Mendatang</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">
              {appointments?.filter(a => a.status === 'confirmed').length || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-xl font-serif font-bold text-slate-800 border-b pb-2">Jadwal Anda</h2>
      <div className="space-y-4">
        {appointments?.length === 0 ? (
          <p className="text-slate-500">Belum ada jadwal. Silakan buat janji temu.</p>
        ) : (
          appointments?.map((apt: any) => (
            <Card key={apt.id}>
              <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-lg">{apt.services?.name}</div>
                  <div className="text-slate-600">{apt.psychologists?.profiles?.full_name}</div>
                  <div className="text-sm text-slate-500 mt-1">
                    {apt.schedule_date} • {apt.schedule_start_time.substring(0, 5)} WIB
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider ${
                    apt.status === 'pending_payment' ? 'bg-rose-100 text-rose-700' :
                    apt.status === 'awaiting_verification' ? 'bg-amber-100 text-amber-700' :
                    apt.status === 'confirmed' ? 'bg-teal-100 text-teal-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {apt.status.replace('_', ' ')}
                  </div>
                  {apt.status === 'pending_payment' && (
                    <UploadProofButton appointmentId={apt.id} />
                  )}
                  {apt.status === 'confirmed' && (
                    <Button size="sm">Link Konseling</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
