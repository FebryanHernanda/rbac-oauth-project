import { Button } from "@heroui/react";
import { Link as RouterLink } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center">
      <h1 className="text-9xl font-black text-indigo-600/20">404</h1>
      <div className="-mt-8">
        <h2 className="text-3xl font-bold text-slate-900">
          Halaman Tidak Ditemukan
        </h2>
        <p className="mt-4 max-w-sm text-slate-600">
          Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan ke
          alamat lain.
        </p>
        <Button
          as={RouterLink}
          to="/"
          color="primary"
          className="mt-8 h-12 rounded-lg bg-indigo-600 px-8 font-bold text-white shadow-lg shadow-indigo-200"
        >
          Kembali ke Beranda
        </Button>
      </div>
    </div>
  );
}
