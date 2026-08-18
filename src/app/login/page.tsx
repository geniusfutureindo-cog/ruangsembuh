import { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Masuk - ruangsembuh.id",
  description: "Masuk ke akun Anda untuk mengelola jadwal terapi dan sesi konsultasi.",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-serif font-bold text-slate-800">
            ruangsembuh.id
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Masuk untuk melanjutkan
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
