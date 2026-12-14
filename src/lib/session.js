import crypto from "node:crypto";
import { cookies } from "next/headers";

const CLIENT_COOKIE = "cliente_session";
const ADMIN_COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 24 * 7;

function getSecret() {
  return process.env.SESSION_SECRET || "dev-session-secret-change-me";
}

function sign(value) {
  const signature = crypto.createHmac("sha256", getSecret()).update(value).digest("hex");
  return `${value}.${signature}`;
}

function unsign(signedValue) {
  if (!signedValue) return null;
  const idx = signedValue.lastIndexOf(".");
  if (idx <= 0) return null;
  const value = signedValue.slice(0, idx);
  const signature = signedValue.slice(idx + 1);
  const expected = crypto.createHmac("sha256", getSecret()).update(value).digest("hex");
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  return value;
}

export function getClienteSession() {
  const raw = cookies().get(CLIENT_COOKIE)?.value;
  const value = unsign(raw);
  if (!value) return null;
  try {
    const data = JSON.parse(value);
    if (!data?.id) return null;
    return { id: String(data.id), nome: data.nome ?? "", telefone: data.telefone ?? "" };
  } catch {
    return null;
  }
}

export function setClienteSession(cliente) {
  const value = sign(JSON.stringify({ id: cliente.id, nome: cliente.nome, telefone: cliente.telefone }));
  cookies().set(CLIENT_COOKIE, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export function clearClienteSession() {
  cookies().delete(CLIENT_COOKIE);
}

export function getAdminSession() {
  const raw = cookies().get(ADMIN_COOKIE)?.value;
  const value = unsign(raw);
  return value === "admin" ? { role: "admin" } : null;
}

export function setAdminSession() {
  const value = sign("admin");
  cookies().set(ADMIN_COOKIE, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export function clearAdminSession() {
  cookies().delete(ADMIN_COOKIE);
}
