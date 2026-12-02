import { NextRequest } from "next/server";
import sql from "@/lib/db";
import { createAccessToken, createRefreshToken } from "@/lib/jwt";
import { verifyPassword } from "@/lib/password";
import { config } from "@/lib/config";
import { getClientIp, jsonOk, jsonError } from "@/lib/utils";
import { ensureInitialized } from "@/lib/db";

let schemaReady = false;

async function ensureDb() {
  if (!schemaReady) {
    await ensureInitialized();
    schemaReady = true;
  }
}

export async function POST(request: NextRequest) {
  await ensureDb();

  let username: string;
  let password: string;

  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    const body = await request.json();
    username = body.username || "";
    password = body.password || "";
  } else {
    const formData = await request.formData();
    username = formData.get("username") as string || "";
    password = formData.get("password") as string || "";
  }

  if (!username || !password) {
    return jsonError("Usuário e senha são obrigatórios.", 400);
  }

  let authenticated = false;
  let userRole = "admin";

  // Mode 1: .env fallback (credenciais padrões)
  if (config.authUsername && config.authPassword) {
    if (username === config.authUsername && verifyPassword(password, config.authPassword)) {
      authenticated = true;
    }
  }

  // Mode 2: DB user
  if (!authenticated) {
    try {
      const users = await sql`SELECT id, username, role FROM users WHERE username = ${username}`;
      if (users.length > 0) {
        const user = users[0];
        const hashes = await sql`SELECT password_hash FROM users WHERE username = ${username}`;
        if (hashes.length > 0 && verifyPassword(password, hashes[0].password_hash)) {
          authenticated = true;
          userRole = user.role || "admin";
        }
      }
    } catch {}
  }

  if (!authenticated) {
    return jsonError("Usuário ou senha incorretos.", 401);
  }

  const accessToken = await createAccessToken({ sub: username, role: userRole });
  const refreshToken = await createRefreshToken({ sub: username, role: userRole });

  return jsonOk({ access_token: accessToken, refresh_token: refreshToken, token_type: "bearer" });
}
