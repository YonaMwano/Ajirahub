// AjiraHub daily job-alerts channel configuration.
//
// HOW TO GO LIVE (2 minutes):
//   1. Create the WhatsApp Channel and Telegram channel (see the setup pack).
//   2. In Vercel → Project ajirahub → Settings → Environment Variables, set:
//        NEXT_PUBLIC_WHATSAPP_CHANNEL_URL = https://whatsapp.com/channel/XXXX
//        NEXT_PUBLIC_TELEGRAM_CHANNEL_URL = https://t.me/ajirahubtz
//      (Production environment), then redeploy.
//   3. Alternatively paste the links as the fallback values below and push.
//
// While a value is empty the site shows an honest "coming soon" state —
// never a fake or placeholder link.

export const WHATSAPP_CHANNEL_URL: string =
  process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL ||
  "https://whatsapp.com/channel/0029Vb942YSIyPtVgcAiUn3o";

export const TELEGRAM_CHANNEL_URL: string =
  process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL_URL || "";

export const WHATSAPP_CHANNEL_NAME = "Ajira Tanzania";
export const TELEGRAM_CHANNEL_NAME = "AjiraHub | Ajira za Leo Tanzania";

export const alertsConfigured = {
  whatsapp: WHATSAPP_CHANNEL_URL.startsWith("https://"),
  telegram: TELEGRAM_CHANNEL_URL.startsWith("https://"),
};
