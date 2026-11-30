import "dotenv/config";
import dns from "node:dns";
import https from "node:https";
import { neon, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

dns.setDefaultResultOrder("ipv4first");

const neonAgent = new https.Agent({
  keepAlive: true,
  keepAliveMsecs: 10000,
  maxSockets: 10,
});

function postViaIpv4Https(
  targetUrl: string,
  init: RequestInit,
): Promise<Response> {
  return new Promise((resolve, reject) => {
    const parsed = new URL(targetUrl);
    const headers: Record<string, string> = {};
    if (init.headers) {
      new Headers(init.headers).forEach((v, k) => {
        headers[k] = v;
      });
    }

    const bodyBuf =
      init.body != null
        ? Buffer.isBuffer(init.body)
          ? init.body
          : Buffer.from(typeof init.body === "string" ? init.body : String(init.body), "utf8")
        : null;
    if (bodyBuf && !headers["content-length"]) {
      headers["content-length"] = String(bodyBuf.length);
    }

    const req = https.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || 443,
        path: parsed.pathname + parsed.search,
        method: init.method || "POST",
        headers,
        agent: neonAgent,
        family: 4,
        timeout: 20000,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          const responseHeaders = new Headers();
          for (const [k, v] of Object.entries(res.headers)) {
            if (typeof v === "string") responseHeaders.set(k, v);
            else if (Array.isArray(v)) responseHeaders.set(k, v.join(", "));
          }
          resolve(
            new Response(Buffer.concat(chunks), {
              status: res.statusCode ?? 500,
              statusText: res.statusMessage ?? "",
              headers: responseHeaders,
            }),
          );
        });
      },
    );

    req.on("timeout", () => {
      req.destroy(new Error("Neon HTTPS request timeout (20000ms)"));
    });
    req.on("error", reject);

    if (bodyBuf) {
      req.write(bodyBuf);
    }
    req.end();
  });
}

async function resilientNeonFetch(
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<Response> {
  const url = typeof input === "string" ? input : input.toString();
  const maxAttempts = 3;
  let lastErr: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await postViaIpv4Https(url, init);
      if (res.status >= 502 && res.status <= 504 && attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 250 * attempt));
        continue;
      }
      return res;
    } catch (err) {
      lastErr = err;
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 250 * attempt));
      }
    }
  }

  throw lastErr;
}

neonConfig.fetchFunction = resilientNeonFetch;

function buildNeonConnectionString(): string {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  const rawHost = process.env.DATABASE_HOST ?? "";
  const host =
    rawHost.includes(".aws.neon.tech") && !rawHost.includes("-pooler.")
      ? rawHost.replace(".", "-pooler.")
      : rawHost;
  const port = process.env.DATABASE_PORT || "5432";
  const user = encodeURIComponent(process.env.DATABASE_USER ?? "");
  const password = encodeURIComponent(process.env.DATABASE_PASSWORD ?? "");
  const database = process.env.DATABASE_NAME ?? "";

  return `postgresql://${user}:${password}@${host}:${port}/${database}?sslmode=require`;
}

// Use Neon HTTP serverless driver over IPv4 keep-alive HTTPS with retry
const sql = neon(buildNeonConnectionString());

// Export the db instance
export const db = drizzle(sql, { schema });
