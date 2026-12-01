// En-têtes de sécurité appliqués à toutes les pages
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // Sans "preload" ni "includeSubDomains" tant que le nom de domaine n'est pas définitif
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  // Directives sûres : n'empêchent pas les scripts de Next.js, Lenis ou motion
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
  },
];

const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;