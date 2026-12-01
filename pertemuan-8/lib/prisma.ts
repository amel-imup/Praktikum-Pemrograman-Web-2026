import { PrismaClient } from "@/generated/prisma/client"

declare global {
  // Reuse PrismaClient during Next.js development hot reload.
  var prisma: PrismaClient | undefined
}

export const prisma = globalThis.prisma ?? new PrismaClient({
  log: ["query"],
})

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = prisma
}
