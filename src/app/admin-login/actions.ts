"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  verifyPassword,
} from "@/lib/auth";

export async function loginAdmin(
  _prevState: { error?: string } | null,
  formData: FormData
): Promise<{ error?: string }> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email dan kata sandi wajib diisi." };
  }

  let matchedUser: Record<string, unknown> | undefined;

  try {
    const client = db as unknown as {
      orm?: {
        public?: {
          User?: {
            all?: () => Promise<Array<Record<string, unknown>>>;
          };
        };
      };
    };

    const users = (await client.orm?.public?.User?.all?.()) ?? [];
    matchedUser = users.find(
      (u) => String(u.email ?? "").trim().toLowerCase() === email
    );
  } catch (error) {
    console.error("loginAdmin query error:", error);
    return { error: "Gagal terhubung ke database. Coba beberapa saat lagi." };
  }

 

  if (!matchedUser) {
    return { error: "Email atau kata sandi tidak sesuai." };
  }

  const storedHash = String(matchedUser.passwordHash ?? "");
  const isValid = verifyPassword(password, storedHash);

  if (!isValid) {
    return { error: "Email atau kata sandi tidak sesuai." };
  }

  const token = createSessionToken({
    userId: Number(matchedUser.id),
    email: String(matchedUser.email),
    name: String(matchedUser.name ?? "Admin"),
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 hari
  });

  redirect("/admin");
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  redirect("/admin-login");
}