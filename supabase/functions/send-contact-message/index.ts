// Receives contact-form submissions and stores them, then attempts to
// enqueue email notifications to the two configured recipients if the
// Lovable Emails queue is available in the project.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const RECIPIENTS = [
  "miracle.agholor@viziontechnology.com",
  "solomonmiracle.j@yahoo.com",
];

interface Payload {
  name?: string;
  email?: string;
  company?: string;
  subject?: string;
  message?: string;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = (await req.json()) as Payload;

    const name = (body.name ?? "").trim().slice(0, 200);
    const email = (body.email ?? "").trim().slice(0, 320);
    const company = (body.company ?? "").trim().slice(0, 200);
    const subject = (body.subject ?? "").trim().slice(0, 300);
    const message = (body.message ?? "").trim().slice(0, 5000);

    if (!name || !email || !subject || !message) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceKey);

    // Persist the submission so nothing is lost even if email infra is not yet configured.
    const { data: inserted, error: insertError } = await supabase
      .from("contact_messages")
      .insert({
        name,
        email,
        company: company || null,
        subject,
        message,
      })
      .select("id")
      .single();

    if (insertError) {
      console.error("Insert error:", insertError);
    }

    const submissionId = inserted?.id ?? crypto.randomUUID();

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #111;">
        <h2 style="margin:0 0 16px;">New contact message</h2>
        <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
        ${company ? `<p><strong>Company:</strong> ${escapeHtml(company)}</p>` : ""}
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr/>
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    `;

    // Try to enqueue an email to each recipient via Lovable Emails (if configured).
    const enqueueResults: Array<{ to: string; ok: boolean; error?: string }> = [];
    for (const to of RECIPIENTS) {
      try {
        const { error } = await supabase.rpc("enqueue_email", {
          p_queue: "transactional_emails",
          p_payload: {
            to,
            subject: `[Contact] ${subject}`,
            html: htmlBody,
            reply_to: email,
            idempotency_key: `contact-${submissionId}-${to}`,
          },
        });
        if (error) {
          enqueueResults.push({ to, ok: false, error: error.message });
        } else {
          enqueueResults.push({ to, ok: true });
        }
      } catch (err) {
        enqueueResults.push({
          to,
          ok: false,
          error: err instanceof Error ? err.message : "unknown",
        });
      }
    }

    const stored = Boolean(inserted?.id && !insertError);
    const notificationQueued = enqueueResults.some((result) => result.ok);
    const ok = stored || notificationQueued;
    return new Response(
      JSON.stringify({ ok, stored, notificationQueued, submissionId: ok ? submissionId : null }),
      {
        status: ok ? 200 : 503,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  } catch (err) {
    console.error("send-contact-message error:", err);
    return new Response(
      JSON.stringify({ error: "Internal error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }
});
