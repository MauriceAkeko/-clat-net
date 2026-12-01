import { NextResponse } from "next/server";
import { validateQuote } from "@/lib/validate";
import { buildMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;
const hits = new Map(); // limitation simple en mémoire (utilisez Redis/Upstash en production multi-instances)

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_REQUESTS;
}

export async function POST(request) {
  const allowed = process.env.NEXT_PUBLIC_SITE_URL;
  const origin = request.headers.get("origin");
  if (allowed && origin && origin !== new URL(allowed).origin) {
    return NextResponse.json({ error: "Origine refusée" }, { status: 403 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Trop de demandes, réessayez plus tard." }, { status: 429 });

  let body;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Requête invalide" }, { status: 400 }); }

  // Champ piège : un humain ne le remplit pas
  if (body?.website) return NextResponse.json({ url: "#" });

  const { values, errors, ok } = validateQuote(body);
  if (!ok) return NextResponse.json({ errors }, { status: 422 });

  return NextResponse.json({ url: buildWhatsAppUrl(buildMessage(values)) });
}