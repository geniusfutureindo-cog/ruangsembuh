"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/utils/supabase/client";

export function UploadProofButton({ appointmentId }: { appointmentId: string }) {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const supabase = createClient();
      const fileExt = file.name.split('.').pop();
      const fileName = `${appointmentId}-${Math.random()}.${fileExt}`;
      const filePath = `receipts/${fileName}`;

      // Upload to supabase storage (bucket needs to be created in dashboard)
      const { error: uploadError } = await supabase.storage
        .from('payment_proofs')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('payment_proofs')
        .getPublicUrl(filePath);

      // Update appointment status
      const { error: updateError } = await supabase
        .from('appointments')
        .update({ 
          status: 'awaiting_verification',
          payment_proof_url: publicUrl,
          payment_uploaded_at: new Date().toISOString()
        })
        .eq('id', appointmentId);

      if (updateError) throw updateError;
      
      // Refresh page
      window.location.reload();
      
    } catch (error: any) {
      alert("Gagal mengunggah: " + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <>
      <input 
        type="file" 
        accept="image/*" 
        className="hidden" 
        ref={fileInputRef} 
        onChange={handleUpload} 
      />
      <Button 
        variant="outline" 
        size="sm" 
        onClick={() => fileInputRef.current?.click()}
        disabled={isUploading}
      >
        {isUploading ? "Mengunggah..." : "Upload Bukti"}
      </Button>
    </>
  );
}
