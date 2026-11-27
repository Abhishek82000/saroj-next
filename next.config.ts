import type { NextConfig } from "next";

/** Where the Laravel storefront lives. */
const API = (process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "https://badmin.sarojtextile.com").replace(/\/$/, "");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Opening the dev server from another device on the LAN (a phone, say) needs
  // the origin whitelisted, otherwise the HMR websocket is refused and the
  // console fills with "WebSocket connection failed". Run `npm run dev:lan`.
  allowedDevOrigins: ["192.168.1.*", "192.168.0.*", "10.0.0.*", "*.local"],
  images: {
    // Serve images straight from the CDN. Vercel's optimizer answers 402
    // (OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED) once the plan's quota is
    // spent, which blanked every <Image>; the CDN files are already WebP.
    unoptimized: true,
    // Product photography lives on BunnyCDN; the picsum seeds are stand-ins
    // for shots that haven't been taken yet.
    remotePatterns: [
      { protocol: "https", hostname: "saroj-textile-store.b-cdn.net" },
      { protocol: "https", hostname: "www.sarojtextile.com" },
      { protocol: "https", hostname: "badmin.sarojtextile.com" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
    formats: ["image/avif", "image/webp"],
  },
  // Browser calls (the variant picker, the recently-viewed rail) go to our own
  // origin and get forwarded here. That means no CORS config on the Laravel
  // side, and the API origin never appears in the client bundle.
  async rewrites() {
    return [
      { source: "/api/products/:path*", destination: `${API}/api/products/:path*` },
      { source: "/api/wholesale/:path*", destination: `${API}/api/wholesale/:path*` },
      { source: "/api/search", destination: `${API}/api/search` },
      // The cart lives in the Laravel session — same origin, so its cookie rides along.
      // Bare /api/cart (GET ?type=…) needs its own rule: through the wildcard it
      // becomes /api/cart/, which Laravel 301s to /public/api/cart on its own
      // origin — and the browser drops the Bearer token on that cross-origin hop.
      { source: "/api/cart", destination: `${API}/api/cart` },
      { source: "/api/cart/:path*", destination: `${API}/api/cart/:path*` },
      // Coupons, the cart-milestone offer and free shipping (OfferApiController).
      { source: "/api/offers/:path*", destination: `${API}/api/offers/:path*` },
    ];
  },
  // One canonical host. The bare domain and www both served the site, and a
  // login (kept in localStorage) belongs to one origin only — so a shopper on
  // sarojtextile.com came back from Cashfree (return_url is www) logged out.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "sarojtextile.com" }],
        destination: "https://www.sarojtextile.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
