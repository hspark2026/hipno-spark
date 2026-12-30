import { adminReady, clearAdminCookie, json, readJson, sameOrigin, signIn } from "../../../../lib/order-server";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Invalid request origin." }, 403);
  if (!adminReady()) return json({ error: "Secure admin login is not configured yet." }, 503);
  try {
    const data = await readJson(request, 4000) as { email?: string; password?: string };
    if (typeof data.email !== "string" || typeof data.password !== "string" || data.email.length > 160 || data.password.length > 200) return json({ error: "Enter valid login details." }, 400);
    const cookie = await signIn(data.email, data.password);
    if (!cookie) return json({ error: "Invalid email or password." }, 401);
    return json({ success: true }, 200, { "Set-Cookie": cookie });
  } catch { return json({ error: "Unable to sign in right now." }, 503); }
}
export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Invalid request origin." }, 403);
  return json({ success: true }, 200, { "Set-Cookie": clearAdminCookie() });
}
