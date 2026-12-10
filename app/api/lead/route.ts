import { submitLead, type LeadInput } from "@/app/actions";
import { PHONE_PRIMARY } from "@/lib/site";

/**
 * No-JavaScript fallback for the offer form. Normally lib/site-behavior.js intercepts the submit and
 * calls submitLead directly; this route only runs if that script didn't load. It keeps seller details
 * out of the URL (POST, not GET) and still saves the lead.
 */
export async function POST(request: Request) {
  const form = await request.formData();
  const input: LeadInput = {};
  for (const key of ["address", "condition", "timeline", "reason", "listed", "price", "name", "phone", "email"] as const) {
    const v = form.get(key);
    if (typeof v === "string") input[key] = v;
  }
  const result = await submitLead(input);
  const body = result.ok
    ? `<h1>Thanks, we got your info.</h1><p>A member of our team will call you within 24 hours with your cash offer.</p>`
    : `<h1>We couldn't send your info.</h1><p>${escapeHtml(result.error)} Please go back and try again, or call us at <a href="tel:${PHONE_PRIMARY.tel}">${PHONE_PRIMARY.display}</a>.</p>`;

  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Columbus Home Buyers</title><style>body{font-family:system-ui,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1.25rem;line-height:1.5;color:#0a111d}a{color:#0f7a62}</style></head><body>${body}<p><a href="/">Back to columbushb.com</a></p></body></html>`,
    { status: result.ok ? 200 : 400, headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
