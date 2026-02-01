import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
} from "@heroui/react";
import { Link as RouterLink } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Simple, Clean Navbar */}
      <Navbar
        maxWidth="xl"
        className="border-b border-slate-200 bg-white/80 backdrop-blur-md"
      >
        <NavbarBrand>
          <p className="text-xl font-bold tracking-tight text-slate-900">
            RBAC<span className="text-indigo-600">APP</span>
          </p>
        </NavbarBrand>
        <NavbarContent justify="end" className="gap-2">
          <NavbarItem>
            <Button
              as={RouterLink}
              to="/login"
              variant="light"
              className="font-semibold text-slate-600 hover:text-indigo-600"
            >
              Log In
            </Button>
          </NavbarItem>
          <NavbarItem>
            <Button
              as={RouterLink}
              to="/register"
              color="primary"
              variant="flat"
              className="rounded-lg bg-indigo-50 font-semibold text-indigo-600"
            >
              Register
            </Button>
          </NavbarItem>
        </NavbarContent>
      </Navbar>

      <main className="mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center md:py-32">
        {/* Simple Hero Section */}
        <h1 className="text-5xl leading-tight font-extrabold tracking-tight text-slate-900 md:text-7xl">
          Sistem <span className="text-indigo-600">Role-Based</span> <br />
          Akses Kontrol & OAuth
        </h1>

        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-slate-600">
          Proyek latihan untuk implementasi autentikasi modern menggunakan OAuth
          dan pengaturan hak akses pengguna berdasarkan role (RBAC).
        </p>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Button
            as={RouterLink}
            to="/register"
            size="lg"
            className="h-14 rounded-lg bg-indigo-600 px-12 text-lg font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700"
          >
            Mulai Sekarang
          </Button>
          <Button
            as="a"
            href="https://github.com/FebryanHernanda/rbac-oauth-project"
            target="_blank"
            size="lg"
            variant="bordered"
            className="h-14 rounded-lg border-slate-300 px-12 text-lg font-bold text-slate-700 hover:bg-slate-100"
          >
            Lihat Repository
          </Button>
        </div>

        {/* Feature Highlights - Simple & Informative */}
        <div className="mt-32 grid w-full grid-cols-1 gap-12 text-left md:grid-cols-3">
          <div className="space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-2xl font-bold text-indigo-600">
              1
            </div>
            <h3 className="text-xl font-bold text-slate-900">OAuth Login</h3>
            <p className="text-slate-600">
              Integrasi login sosial menggunakan Google untuk kemudahan akses
              pengguna.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-2xl font-bold text-indigo-600">
              2
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              RBAC Management
            </h3>
            <p className="text-slate-600">
              Pengaturan izin akses berdasarkan peran seperti Admin, Editor, dan
              User.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-2xl font-bold text-indigo-600">
              3
            </div>
            <h3 className="text-xl font-bold text-slate-900">Security First</h3>
            <p className="text-slate-600">
              Implementasi JWT dan Refresh Token untuk menjaga keamanan data &
              sesi.
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-32 border-t border-slate-200 bg-white py-12 text-center text-sm font-medium text-slate-500">
        <p>© 2026 RBAC-OAUTH Project • Proyek Latihan</p>
      </footer>
    </div>
  );
}
