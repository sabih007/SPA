/**
 * Sends a plain notification email to the recipient configured in the CMS
 * (site_content key "notifications") whenever a new lead is submitted.
 *
 * Uses Lovable's managed email API. Requires an email domain to be set up
 * for the project — otherwise sends fail with domain_not_verified.
 */
export async function sendLeadNotification(row: Record<string, any>) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const { data: notif } = await supabaseAdmin
    .from("site_content")
    .select("value")
    .eq("key", "notifications")
    .maybeSingle();

  const cfg = (notif?.value ?? {}) as { recipientEmail?: string; subjectPrefix?: string };
  const to = cfg.recipientEmail?.trim();
  if (!to) {
    console.warn("[lead-notify] no recipient configured, skipping");
    return;
  }

  const apiKey = process.env.LOVABLE_API_KEY;
  if (!apiKey) {
    console.warn("[lead-notify] LOVABLE_API_KEY not set");
    return;
  }

  const prefix = cfg.subjectPrefix?.trim() || "New consultation lead";
  const subject = `${prefix} — ${row.name}${row.book_title ? ` (${row.book_title})` : ""}`;

  const fields: Array<[string, string | null | undefined]> = [
    ["Name", row.name],
    ["Email", row.email],
    ["Phone", row.phone],
    ["Country", row.country],
    ["Book title", row.book_title],
    ["Genre", row.genre],
    ["Word count", row.word_count],
    ["Manuscript status", row.manuscript_status],
    ["Goals", row.goals],
    ["Budget", row.budget],
    ["Timeline", row.timeline],
    ["Package interest", row.package_interest],
    ["Message", row.message],
  ];

  const escape = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const rows = fields
    .filter(([, v]) => v && String(v).trim().length > 0)
    .map(
      ([k, v]) => `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;color:#666;font-size:12px;text-transform:uppercase;letter-spacing:.08em;">${k}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;color:#111;">${escape(String(v))}</td>
        </tr>`,
    )
    .join("");

  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;max-width:640px;margin:0 auto;padding:24px;">
      <h2 style="font-family:Georgia,serif;color:#0d3b3b;margin:0 0 4px;">New consultation lead</h2>
      <p style="color:#666;margin:0 0 20px;font-size:14px;">Submitted ${new Date().toLocaleString()}</p>
      <table style="width:100%;border-collapse:collapse;border:1px solid #eee;border-radius:8px;overflow:hidden;">${rows}</table>
      <p style="color:#999;font-size:12px;margin-top:24px;">View this lead in your CMS dashboard.</p>
    </div>`;

  const text = fields
    .filter(([, v]) => v && String(v).trim().length > 0)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  const res = await fetch("https://api.lovable.dev/v1/email/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      to,
      reply_to: row.email,
      subject,
      html,
      text,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`[lead-notify] send failed [${res.status}]: ${body}`);
  }
}
