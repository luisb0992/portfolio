const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

const isEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 160;

const clean = (value: unknown, max: number) =>
  String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, max);

const limited = (ip: string) => {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
};

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  // Campo oculto: si viene lleno, es un bot. Respondemos ok y no enviamos.
  if (clean(body?.company, 80)) {
    return { ok: true };
  }

  const ip =
    getRequestHeader(event, "x-forwarded-for")?.split(",")[0]?.trim() ||
    event.node.req.socket.remoteAddress ||
    "local";
  if (limited(ip)) {
    throw createError({ statusCode: 429, statusMessage: "rate" });
  }

  const name = clean(body?.name, 80);
  const email = clean(body?.email, 160);
  const message = clean(body?.message, 4000);

  if (name.length < 2 || !isEmail(email) || message.length < 10) {
    throw createError({ statusCode: 422, statusMessage: "validation" });
  }

  const config = useRuntimeConfig();
  if (!config.resendApiKey) {
    throw createError({ statusCode: 500, statusMessage: "config" });
  }

  try {
    await $fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: {
        from: config.resendFrom,
        to: [config.resendTo],
        reply_to: email,
        subject: `Portafolio: mensaje de ${name}`,
        text: [`Nombre: ${name}`, `Correo: ${email}`, "", message].join("\n"),
      },
    });
  } catch (error) {
    const status =
      typeof error === "object" && error && "statusCode" in error
        ? Number((error as { statusCode?: number }).statusCode)
        : 0;
    console.error("Resend rechazó el envío", status || "sin estado");
    throw createError({ statusCode: 502, statusMessage: "send" });
  }

  return { ok: true };
});
