"use client"

import Link from "next/link"
import { useActionState } from "react"
import { registerAction } from "@/actions/auth"

export default function RegisterPage() {
  const [state, formAction, pending] = useActionState(registerAction, undefined)

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 px-4 py-10">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-zinc-900">Registrasi Mahasiswa</h1>
        <p className="mt-2 text-sm text-zinc-600">Buat akun untuk masuk ke sistem praktikum.</p>
        <form action={formAction} className="mt-6 space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium">Nama Lengkap</label>
            <input id="name" name="name" required className="w-full rounded-lg border border-zinc-300 px-3 py-2" placeholder="Masukkan nama lengkap" />
          </div>
          <div>
            <label htmlFor="nim" className="mb-1 block text-sm font-medium">NIM (Opsional)</label>
            <input id="nim" name="nim" className="w-full rounded-lg border border-zinc-300 px-3 py-2" placeholder="Masukkan NIM" />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label>
            <input id="email" name="email" type="email" required className="w-full rounded-lg border border-zinc-300 px-3 py-2" placeholder="nama@email.com" />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label>
            <input id="password" name="password" type="password" required minLength={6} className="w-full rounded-lg border border-zinc-300 px-3 py-2" placeholder="Minimal 6 karakter" />
          </div>
          {state?.error && <p role="alert" className="text-sm text-red-600">{state.error}</p>}
          <button disabled={pending} className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
            {pending ? "Memproses..." : "Daftar"}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-zinc-600">Sudah punya akun? <Link href="/login" className="font-semibold text-blue-600">Login</Link></p>
      </section>
    </main>
  )
}
