import "dotenv/config";
import nodemailer from "nodemailer";

const DEFAULT_SUPPORT_EMAIL = "sundarbanbengaltrip@gmail.com";

export function getSenderEmail(): string {
  return (
    process.env.SMTP_FROM ||
    process.env.NODEMAILER_USER ||
    DEFAULT_SUPPORT_EMAIL
  );
}

export function getOwnerEmail(): string {
  return process.env.SITE_OWNER_EMAIL || getSenderEmail();
}

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createTransporter() {
  const auth = {
    user: process.env.NODEMAILER_USER,
    pass: process.env.NODEMAILER_PASS,
  };

  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_PORT === "465",
      pool: true,
      maxConnections: 3,
      maxMessages: 100,
      auth,
    });
  }

  // Fallback to Gmail service when dedicated SMTP_HOST is not configured
  return nodemailer.createTransport({
    service: "gmail",
    pool: true,
    maxConnections: 3,
    maxMessages: 100,
    auth,
  });
}

const transporter = createTransporter();

export async function sendEmailMessage({
  to,
  subject,
  html,
  replyTo,
  name,
}: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
  name?: string;
}): Promise<{ success: boolean; messageId?: string; error?: string }> {
  if (!to) {
    console.error("📧 Email skipped: missing recipient address.");
    return { success: false, error: "Missing recipient email address" };
  }

  if (!process.env.NODEMAILER_USER || !process.env.NODEMAILER_PASS) {
    console.error(
      "📧 Email skipped: NODEMAILER_USER or NODEMAILER_PASS is not set.",
    );
    return { success: false, error: "Missing SMTP authentication credentials" };
  }

  try {
    const sender = getSenderEmail();
    const safeName = (name || "Sundarban Bengal Trip").replace(/[\r\n"]/g, " ");
    const info = await transporter.sendMail({
      from: `"${safeName}" <${sender}>`,
      to,
      replyTo,
      subject,
      html,
      connectionTimeout: 10000,
    });
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("📧 Email Error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to send email",
    };
  }
}
