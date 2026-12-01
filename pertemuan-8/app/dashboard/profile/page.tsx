import { cookies } from "next/headers"
import { redirect } from "next/navigation"

type SessionUser = {
  id: number
  name: string
  nim?: string | null
  email: string
  role: string
}

export default async function ProfilePage() {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get("praktikum_session")?.value

  if (!sessionCookie) redirect("/login")

  let user: SessionUser | null = null
  try {
    user = JSON.parse(sessionCookie) as SessionUser
  } catch {
    user = null
  }

  if (!user || !user.name || !user.email || !user.role) redirect("/login")

  const details = [
    ["Nama Lengkap", user.name],
    ["NIM", user.nim || "Belum diisi"],
    ["Email", user.email],
    ["Hak Akses", user.role],
  ]

  return (
    <main className="min-h-screen bg-zinc-100 px-4 py-12">
      <section className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-lg">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">Dashboard</p>
        <h1 className="mt-2 text-3xl font-bold text-zinc-900">Profil Pengguna</h1>
        <p className="mt-2 text-zinc-600">Informasi akun yang sedang login.</p>
        <dl className="mt-8 divide-y divide-zinc-200">
          {details.map(([label, value]) => (
            <div key={label} className="grid gap-1 py-4 sm:grid-cols-3">
              <dt className="text-sm font-medium text-zinc-500">{label}</dt>
              <dd className="text-sm font-semibold text-zinc-900 sm:col-span-2">{value}</dd>
            </div>
          ))}
        </dl>
        <a href="/" className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Kembali ke Beranda</a>
      </section>
    </main>
  )
}
