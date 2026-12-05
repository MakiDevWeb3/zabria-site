const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
export async function onRequestPost({ request, env }) {
  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) return json({ error: "Le formulaire n’est pas encore activé. La configuration e-mail du site est nécessaire." }, 503);
  let data; try { data = await request.json(); } catch { return json({ error: "Requête invalide." }, 400); }
  if (typeof data.website === "string" && data.website.trim()) return json({ ok: true }); // honeypot
  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const message = String(data.message || "").trim();
  if (name.length < 2 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || message.length < 10 || message.length > 5000) return json({ error: "Vérifiez les champs : nom, e-mail et message (10 caractères minimum)." }, 400);
  const kind = data.kind === "quote" ? "Demande de devis" : "Message de contact";
  const lines = [
    `Type : ${kind}`, `Nom : ${name}`, `E-mail : ${email}`,
    data.company ? `Entreprise : ${String(data.company).slice(0,120)}` : "",
    data.type ? `Projet : ${String(data.type).slice(0,120)}` : "",
    data.budget ? `Budget indicatif : ${String(data.budget).slice(0,80)}` : "",
    "", "Message :", message,
  ].filter(Boolean).join("\n");
  const result = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.CONTACT_FROM, to: [env.CONTACT_TO], reply_to: email, subject: `${kind} — ${name}`, text: lines }),
  });
  if (!result.ok) return json({ error: "L’envoi n’a pas abouti. Réessayez plus tard ou contactez-nous ultérieurement." }, 502);
  return json({ ok: true });
}
