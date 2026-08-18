"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { createClient } from "@/utils/supabase/client";

interface Service { id: string; name: string; price: number; duration_minutes: number; }
interface Psychologist { id: string; specialization: string; profiles: { full_name: string } }

export function BookingWizard({
  services,
  psychologists,
  initialServiceId,
  initialPsychologistId
}: {
  services: Service[];
  psychologists: Psychologist[];
  initialServiceId?: string;
  initialPsychologistId?: string;
}) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string>(initialServiceId || "");
  const [selectedPsychologist, setSelectedPsychologist] = useState<string>(initialPsychologistId || "");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [bookingResult, setBookingResult] = useState<any>(null);

  const handleNext = () => setStep(s => s + 1);
  const handlePrev = () => setStep(s => s - 1);

  const handleSubmit = async () => {
    setIsLoading(true);
    setErrorMsg("");
    
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        window.location.href = `/login?next=/booking`;
        return;
      }

      const service = services.find(s => s.id === selectedService);
      if (!service) throw new Error("Layanan tidak valid");

      // Generate a 3 digit unique code
      const uniqueCode = Math.floor(Math.random() * 900) + 100;
      const totalAmount = Number(service.price) + uniqueCode;

      // Calculate end time
      const [hours, minutes] = selectedTime.split(':').map(Number);
      const startDate = new Date();
      startDate.setHours(hours, minutes, 0, 0);
      const endDate = new Date(startDate.getTime() + service.duration_minutes * 60000);
      const endTimeStr = `${endDate.getHours().toString().padStart(2, '0')}:${endDate.getMinutes().toString().padStart(2, '0')}:00`;

      // Call RPC
      const { data, error } = await supabase.rpc('book_appointment', {
        p_patient_id: user.id,
        p_psychologist_id: selectedPsychologist,
        p_service_id: selectedService,
        p_date: selectedDate,
        p_start_time: `${selectedTime}:00`,
        p_end_time: endTimeStr,
        p_total_amount: totalAmount
      });

      if (error) {
        throw new Error(error.message || "Gagal membuat janji. Mungkin jadwal sudah terisi.");
      }

      setBookingResult({ appointmentId: data, totalAmount });
      setStep(4);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardContent className="p-8">
        {/* Step Indicator */}
        <div className="flex justify-between mb-8 relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -z-10 -translate-y-1/2"></div>
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= s ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
              {s}
            </div>
          ))}
        </div>

        {errorMsg && (
          <div className="p-4 mb-6 bg-rose-50 text-rose-600 rounded-xl text-sm border border-rose-100">
            {errorMsg}
          </div>
        )}

        {/* Step 1: Layanan */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-800">Pilih Layanan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((s) => (
                <div 
                  key={s.id} 
                  onClick={() => setSelectedService(s.id)}
                  className={`p-4 border rounded-xl cursor-pointer transition-all ${selectedService === s.id ? 'border-teal-600 bg-teal-50 ring-1 ring-teal-600' : 'border-slate-200 hover:border-teal-300'}`}
                >
                  <div className="font-medium text-slate-800">{s.name}</div>
                  <div className="text-sm text-slate-500 mt-1">Rp {new Intl.NumberFormat('id-ID').format(s.price)} • {s.duration_minutes} mnt</div>
                </div>
              ))}
            </div>
            <div className="flex justify-end pt-4">
              <Button onClick={handleNext} disabled={!selectedService}>Lanjut</Button>
            </div>
          </div>
        )}

        {/* Step 2: Psikolog & Jadwal */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-800">Pilih Psikolog & Waktu</h2>
            
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700">Psikolog</label>
              <div className="grid grid-cols-1 gap-3">
                {psychologists.map((p) => (
                  <div 
                    key={p.id} 
                    onClick={() => setSelectedPsychologist(p.id)}
                    className={`p-4 border rounded-xl cursor-pointer transition-all ${selectedPsychologist === p.id ? 'border-teal-600 bg-teal-50 ring-1 ring-teal-600' : 'border-slate-200 hover:border-teal-300'}`}
                  >
                    <div className="font-medium text-slate-800">{p.profiles?.full_name || 'Psikolog'}</div>
                    <div className="text-sm text-slate-500">{p.specialization}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Tanggal</label>
                <input 
                  type="date" 
                  value={selectedDate} 
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Waktu (WIB)</label>
                <select 
                  value={selectedTime} 
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none bg-white"
                >
                  <option value="">Pilih Waktu</option>
                  <option value="09:00">09:00</option>
                  <option value="10:30">10:30</option>
                  <option value="13:00">13:00</option>
                  <option value="15:00">15:00</option>
                  <option value="19:00">19:00</option>
                </select>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={handlePrev}>Kembali</Button>
              <Button onClick={handleNext} disabled={!selectedPsychologist || !selectedDate || !selectedTime}>Lanjut</Button>
            </div>
          </div>
        )}

        {/* Step 3: Konfirmasi */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-800">Konfirmasi Data</h2>
            <div className="bg-slate-50 p-6 rounded-xl space-y-4 text-sm">
              <div className="grid grid-cols-3 border-b border-slate-200 pb-2">
                <div className="text-slate-500">Layanan</div>
                <div className="col-span-2 font-medium text-slate-800">{services.find(s=>s.id === selectedService)?.name}</div>
              </div>
              <div className="grid grid-cols-3 border-b border-slate-200 pb-2">
                <div className="text-slate-500">Psikolog</div>
                <div className="col-span-2 font-medium text-slate-800">{psychologists.find(p=>p.id === selectedPsychologist)?.profiles?.full_name}</div>
              </div>
              <div className="grid grid-cols-3 border-b border-slate-200 pb-2">
                <div className="text-slate-500">Jadwal</div>
                <div className="col-span-2 font-medium text-slate-800">{selectedDate} pukul {selectedTime} WIB</div>
              </div>
              <div className="grid grid-cols-3 pt-2">
                <div className="text-slate-500">Estimasi Biaya</div>
                <div className="col-span-2 font-bold text-teal-700 text-lg">Rp {new Intl.NumberFormat('id-ID').format(services.find(s=>s.id === selectedService)?.price || 0)}</div>
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={handlePrev} disabled={isLoading}>Kembali</Button>
              <Button onClick={handleSubmit} disabled={isLoading}>
                {isLoading ? "Memproses..." : "Konfirmasi & Lanjut Bayar"}
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Pembayaran */}
        {step === 4 && (
          <div className="space-y-6 text-center py-8">
            <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h2 className="text-2xl font-serif font-bold text-slate-800">Booking Berhasil Disimpan</h2>
            <p className="text-slate-600 max-w-md mx-auto">
              Silakan lakukan pembayaran sesuai dengan nominal tagihan unik di bawah ini untuk menghindari antrean terbatalkan.
            </p>
            
            <div className="bg-slate-50 p-6 rounded-xl inline-block text-left mt-6 mb-8 border border-slate-200">
              <div className="text-sm text-slate-500 mb-1">Total Tagihan (Termasuk Kode Unik)</div>
              <div className="text-3xl font-bold text-slate-900 mb-4">Rp {new Intl.NumberFormat('id-ID').format(bookingResult?.totalAmount || 0)}</div>
              
              <div className="text-sm text-slate-500 mb-1">Transfer ke Rekening:</div>
              <div className="font-medium text-slate-800">BCA - 1234567890</div>
              <div className="text-sm text-slate-600">a.n PT Ruang Sembuh Indonesia</div>
            </div>

            <div>
              <Button onClick={() => window.location.href = "/dashboard/patient"}>Unggah Bukti di Dashboard</Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
