import { createClient } from "@/utils/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Check if admin (optional, can also be done in middleware)
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user?.id).single();
  if (profile?.role !== 'admin') {
    return <div className="p-8 text-rose-500 font-bold">Akses ditolak. Anda bukan admin.</div>;
  }

  // Fetch pending verifications
  const { data: pendingPayments } = await supabase
    .from("appointments")
    .select(`
      id,
      schedule_date,
      total_amount,
      payment_proof_url,
      patient_id,
      profiles!appointments_patient_id_fkey ( full_name )
    `)
    .eq("status", "awaiting_verification")
    .order("payment_uploaded_at", { ascending: true });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-slate-800">
          Dashboard Admin
        </h1>
        <p className="text-slate-600 mt-2">
          Verifikasi pembayaran dan kelola operasional klinik.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-amber-500 text-white border-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-amber-50">Menunggu Verifikasi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">
              {pendingPayments?.length || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-xl font-serif font-bold text-slate-800 border-b pb-2">Tugas Verifikasi</h2>
      <div className="space-y-4">
        {pendingPayments?.length === 0 ? (
          <p className="text-slate-500">Tidak ada pembayaran yang perlu diverifikasi.</p>
        ) : (
          pendingPayments?.map((apt: any) => (
            <Card key={apt.id}>
              <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-lg">{apt.profiles?.full_name}</div>
                  <div className="text-slate-600">Jadwal: {apt.schedule_date}</div>
                  <div className="text-slate-900 font-bold mt-1">
                    Rp {new Intl.NumberFormat('id-ID').format(apt.total_amount)}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {apt.payment_proof_url ? (
                    <a href={apt.payment_proof_url} target="_blank" rel="noreferrer" className="text-teal-600 underline text-sm">
                      Lihat Bukti
                    </a>
                  ) : (
                    <span className="text-slate-400 text-sm">Tanpa Bukti</span>
                  )}
                  <form action={async () => {
                    'use server'
                    const supabase = await createClient();
                    await supabase.from('appointments').update({ status: 'confirmed' }).eq('id', apt.id);
                  }}>
                    <Button size="sm" className="bg-teal-600 hover:bg-teal-700">Setujui</Button>
                  </form>
                  <form action={async () => {
                    'use server'
                    const supabase = await createClient();
                    await supabase.from('appointments').update({ status: 'cancelled' }).eq('id', apt.id);
                  }}>
                    <Button size="sm" variant="danger">Tolak</Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
