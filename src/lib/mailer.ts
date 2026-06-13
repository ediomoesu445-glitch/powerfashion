import nodemailer from "nodemailer";
import { naira } from "./format";

function getTransport() {
  const host = process.env.SMTP_HOST;
  if (!host) return null;
  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

const FROM = process.env.SMTP_FROM || "PowerFashionEmpire <hello@powerfashion.ng>";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

async function sendMail(to: string[], subject: string, html: string) {
  const t = getTransport();
  if (!t) {
    console.log(`[mailer] SMTP not configured — skipping "${subject}" to ${to.length} recipients`);
    return;
  }
  await t.sendMail({ from: FROM, to, subject, html });
}

function baseHtml(body: string) {
  return `<!doctype html><html><body style="margin:0;padding:0;background:#f7f3ea;font-family:Georgia,serif;">
<div style="max-width:600px;margin:40px auto;background:#ffffff;border-radius:12px;overflow:hidden;">
  <div style="background:#1b1714;padding:28px 36px;">
    <span style="font-family:Georgia,serif;font-size:22px;color:#c8a84b;letter-spacing:0.06em;">Power<span style="color:#f0e8d2;">Fashion</span></span>
  </div>
  <div style="padding:36px;">${body}</div>
  <div style="padding:20px 36px;border-top:1px solid #e8e2d9;font-size:11px;color:#b0a598;">
    You're receiving this because you subscribed to PowerFashionEmpire updates.
    <a href="${SITE}/account" style="color:#a9802f;">Manage preferences</a>
  </div>
</div></body></html>`;
}

export async function notifyNewProduct(
  emails: string[],
  productName: string,
  slug: string,
  price: number,
) {
  if (emails.length === 0) return;
  const url = `${SITE}/shop/${slug}`;
  await sendMail(
    emails,
    `New arrival: ${productName} — PowerFashionEmpire`,
    baseHtml(`
      <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:0.14em;color:#8a7e72;">New arrival</p>
      <h2 style="margin:0 0 8px;font-size:26px;color:#1b1714;">${productName}</h2>
      <p style="margin:0 0 28px;color:#8a7e72;font-size:16px;">${naira(price)}</p>
      <a href="${url}" style="display:inline-block;background:#a9802f;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:999px;font-size:11px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;">Shop this look</a>
    `),
  );
}

export async function notifyNewCollection(
  emails: string[],
  collectionName: string,
  season: string,
  slug: string,
) {
  if (emails.length === 0) return;
  const url = `${SITE}/collections/${slug}`;
  await sendMail(
    emails,
    `New collection: ${collectionName} — PowerFashionEmpire`,
    baseHtml(`
      <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:0.14em;color:#8a7e72;">New collection</p>
      <h2 style="margin:0 0 8px;font-size:26px;color:#1b1714;">${collectionName}</h2>
      <p style="margin:0 0 28px;color:#8a7e72;font-size:16px;">${season}</p>
      <a href="${url}" style="display:inline-block;background:#a9802f;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:999px;font-size:11px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;">View collection</a>
    `),
  );
}
