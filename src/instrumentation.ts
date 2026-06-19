// Runs once when the Next.js server process starts (Node runtime only).
// Routes all outbound fetch() calls — including Genkit's calls to the
// Gemini API — through a local proxy. This is needed because
// generativelanguage.googleapis.com is blocked without one (e.g. in China),
// and Node's fetch does not automatically pick up a system/browser VPN.
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Opt-in only: only activates if HTTPS_PROXY (or HTTP_PROXY) is set in
    // .env. Needed where generativelanguage.googleapis.com is blocked
    // without a local proxy (e.g. behind the GFW in China, via Clash/Clash
    // Verge etc). Leave unset on any machine that doesn't need it — Node
    // will just connect directly as normal.
    const proxyUrl = process.env.HTTPS_PROXY || process.env.HTTP_PROXY;

    if (proxyUrl) {
      const { setGlobalDispatcher, ProxyAgent } = await import('undici');
      setGlobalDispatcher(new ProxyAgent(proxyUrl));
      console.log(`[instrumentation] Routing outbound requests through proxy: ${proxyUrl}`);
    }
  }
}
