// AjiraHub advertising configuration.
//
// Monetag Direct Link (Direct ads), supplied by Yona on 2027-01-02.
// To change it later, set NEXT_PUBLIC_DIRECT_AD_URL in Vercel
// (Project ajirahub -> Settings -> Environment Variables, Production)
// and redeploy, or edit the fallback below and push.
// Set it to an empty string in Vercel to hide the sponsored card.

export const DIRECT_AD_URL: string =
  process.env.NEXT_PUBLIC_DIRECT_AD_URL ?? "https://uplcm.com/4/12623676";
