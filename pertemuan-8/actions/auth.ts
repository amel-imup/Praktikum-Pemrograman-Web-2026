
"use server"

import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"

// ==============================
// REGISTER ACTION
// ==============================
export async function registerAction(
  prevState: { error?: string } | undefined,
  formData: FormData
) {
  const name = formData.get("name") as string
  const email = (formData.get("email") as string)?.trim()
  const nim = (formData.get("nim") as string)?.trim() || null
  const password = formData.get("password") as string

  // Validasi input
  if (!name || !email || !password) {
    return {
      error: "Semua data harus diisi!"
    }
  }

  if (password.length < 6) {
    return {
      error: "Password minimal 6 karakter!"
    }
  }

  // Cek email yang sudah terdaftar
  const existingUser = await prisma.user.findUnique({
    where: { email }
  })

  if (existingUser) {
    return {
      error: "Email sudah terdaftar di sistem! Silakan login."
    }
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10)

  // Simpan user ke database
  await prisma.user.create({
    data: {
      name,
      nim,
      email,
      password: hashedPassword
    }
  })

  redirect("/login")
}

// ==============================
// LOGIN ACTION
// ==============================
export async function loginAction(
  prevState: { error?: string } | undefined,
  formData: FormData
) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  // Validasi input
  if (!email || !password) {
    return {
      error: "Semua data harus diisi!"
    }
  }

  // Cari user berdasarkan email
  const user = await prisma.user.findUnique({
    where: { email }
  })

  if (!user) {
    return {
      error: "Email belum terdaftar. Silakan register."
    }
  }

  // Cocokkan password
  const isMatch = await bcrypt.compare(
    password,
    user.password
  )

  if (!isMatch) {
    return {
      error: "Password salah!"
    }
  }

  // Membuat session
  const sessionPayload = JSON.stringify({
    id: user.id,
    name: user.name,
    nim: user.nim,
    email: user.email,
    role: user.role,
    loginAt: new Date().toISOString()
  })

  // Simpan session ke cookie
  const cookieStore = await cookies()

  cookieStore.set("praktikum_session", sessionPayload, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/"
  })

  redirect("/")
}

// ==============================
// LOGOUT ACTION
// ==============================
export async function logoutAction() {
  const cookieStore = await cookies()

  cookieStore.delete("praktikum_session")

  redirect("/login")
}
