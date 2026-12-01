import { NextResponse } from "next/server";
import { SEO } from "@/data/site";
import { validateQuote } from "@/lib/validate";
import { buildMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;
const MAX_BODY_CHARS = 10000; // un devis normal fait quelques centaines de caractères
const MAX_TRACKED_IPS = 5000;

// Limitation en mémoire : suffisante pour un site vitrine.
// Sur Vercel, chaque instance a sa propre mémoire : la limite est donc approximative.
// Pour une limite stricte, utilisez Upstash Redis ou le pare-feu Vercel.
const hits = new Map();

function json(data, status = 200, headers = {}) {
  return NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

function getIp(request) {
  const h = request.headers;
  const ip =
    h.get("x-vercel-forwarded-for") ||
    h.get("x-real-ip") ||
    h.get("x-forwarded-for") ||
    "";
  return ip.split(",")[0].trim() || "unknown";
}

function limited(ip) {
  const now = Date.now();

  // Nettoyage : évite que la table grossisse sans fin
  if (hits.size > MAX_TRACKED_IPS) {
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < WINDOW_MS)) hits.delete(key);
    }
  }

  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_REQUESTS;
}

// Accepte les requêtes venues de ce même site (quelle que soit l'adresse utilisée)
// ou de l'adresse officielle définie dans data/site.js.
function originAllowed(request) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // appel sans navigateur : la limitation par IP s'applique

  let originHost;
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }

  const hosts = [request.headers.get("host"), request.headers.get("x-forwarded-host")]
    .filter(Boolean)
    .map((h) => h.split(",")[0].trim());
  if (hosts.includes(originHost)) return true;

  try {
    return originHost === new URL(SEO.url).host;
  } catch {
    return false;
  }
}

export async function POST(request) {
  try {
    if (!originAllowed(request)) {
      return json({ error: "Origine refusée" }, 403);
    }

    if (limited(getIp(request))) {
      return json({ error: "Trop de demandes, réessayez plus tard." }, 429, {
        "Retry-After": String(Math.ceil(WINDOW_MS / 1000)),
      });
    }

    let body;
    try {
      const raw = await request.text();
      if (raw.length > MAX_BODY_CHARS) {
        return json({ error: "Requête trop volumineuse" }, 413);
      }
      body = JSON.parse(raw);
    } catch {
      return json({ error: "Requête invalide" }, 400);
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return json({ error: "Requête invalide" }, 400);
    }

    // Champ piège : un humain ne le remplit pas. On répond « succès » sans rien faire.
    if (body.website) return json({ url: "#" });

    const { values, errors, ok } = validateQuote(body);
    if (!ok) return json({ errors }, 422);

    return json({ url: buildWhatsAppUrl(buildMessage(values)) });
  } catch (error) {
    console.error("Erreur /api/devis :", error);
    return json({ error: "Erreur serveur, réessayez plus tard." }, 500);
  }
}