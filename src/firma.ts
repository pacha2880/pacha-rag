// Verificación de los reenvíos de pacha-hub: HMAC-SHA256 de "<timestamp>.<body>" en hex.

const enc = new TextEncoder();
export const VENTANA_SEG = 300; // se rechazan firmas de más de 5 minutos (anti-replay)

export async function hmacHex(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function igualesTiempoConstante(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function firmaValida(
  secret: string,
  timestamp: string | null,
  firma: string | null,
  body: string,
  ahoraSeg = Math.floor(Date.now() / 1000),
): Promise<boolean> {
  if (!timestamp || !firma || !/^\d+$/.test(timestamp)) return false;
  if (Math.abs(ahoraSeg - Number(timestamp)) > VENTANA_SEG) return false;
  const esperada = `sha256=${await hmacHex(secret, `${timestamp}.${body}`)}`;
  return igualesTiempoConstante(esperada, firma);
}
