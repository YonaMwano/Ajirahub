import type { Job } from "@/types";
import { slugify } from "@/lib/taxonomy";

/**
 * Keyword landing pages + company pages:
 *   /nafasi-za-kazi, /ajira-za-leo, /jobs-in-tanzania, /ajira-za-serikali,
 *   /internships-in-tanzania, /closing-soon, /company/[slug]
 *
 * Each landing page has a distinct search intent (Swahili-first, newest,
 * English, government, internships, urgency) with original copy, so they
 * complement — not duplicate — the category/location pages.
 */

export type LandingKey =
  | "nafasi-za-kazi-2027"
  | "nafasi-za-kazi-january-2027"
  | "ajira-mpya-2027"
  | "ajira-mpya"
  | "nafasi-za-kazi"
  | "ajira-za-leo"
  | "jobs-in-tanzania"
  | "ajira-za-serikali"
  | "internships-in-tanzania"
  | "closing-soon";

export interface LandingFaq {
  q: string;
  a: string;
}

export interface LandingConfig {
  key: LandingKey;
  path: string;
  /** <title> / H1 base (site template appends the brand where applicable). */
  title: string;
  h1: string;
  /** Short label for internal links. */
  linkLabel: string;
  meta: (count: number) => string;
  introEn: string[];
  introSw: string;
  faqs: LandingFaq[];
  guideLinks: Array<{ href: string; label: string }>;
  emptyText: string;
}

const NEVER_PAY =
  "Applying is always free — never pay anyone for a job or an interview, and always apply through the official employer link or email shown on each vacancy before its deadline.";
const NEVER_PAY_SW =
  "Kuomba kazi ni bure kabisa — usilipe mtu yeyote kwa kazi au usaili, na omba kupitia kiungo au barua pepe rasmi ya mwajiri kabla ya tarehe ya mwisho.";

export const LANDING_PAGES: LandingConfig[] = [
  {
    key: "nafasi-za-kazi-2027",
    path: "/nafasi-za-kazi-2027",
    title: "Nafasi za Kazi 2027 Tanzania",
    h1: "Nafasi za Kazi 2027 Tanzania",
    linkLabel: "Nafasi za Kazi 2027",
    meta: (n) =>
      `Nafasi za kazi 2027 Tanzania: ${n} open vacancies with 2027 deadlines — benki, NGO, serikali, afya na zaidi, tarehe za mwisho na njia rasmi za kuomba. Kuomba ni bure.`,
    introEn: [
      "Planning your job search for 2027? This page gathers every vacancy on AjiraHub whose application deadline falls in 2027, newest first, so you can see the year's hiring in one place: banks and financial institutions, NGOs and development programmes, government and public institutions, hospitals, schools, engineering firms and private companies, in Dar es Salaam and across the regions.",
      "The list stays current all year. Fresh 2027 vacancies are added daily as employers advertise, and a job leaves this page automatically once its deadline passes, so everything below is still open to apply for. Open a listing to check the employer, location, requirements and closing date, then apply through the official link or email shown — early applications are read first, and some employers close a post once enough strong candidates apply.",
      `Use the category and location links below to narrow the year down to your sector or city, and join the free WhatsApp or Telegram alerts so new 2027 openings reach you every morning. ${NEVER_PAY}`,
    ],
    introSw: `Unapanga kutafuta kazi mwaka 2027? Ukuta huu unakusanya nafasi zote za kazi Tanzania zenye tarehe ya mwisho ya kuomba ndani ya 2027 — benki, NGO, serikali, afya, elimu, uhandisi na makampuni binafsi, Dar es Salaam na mikoani. Nafasi mpya za 2027 huongezwa kila siku, na iliyopita tarehe huondolewa yenyewe. ${NEVER_PAY_SW}`,
    faqs: [
      {
        q: "Nafasi za kazi 2027 zinapatikana wapi Tanzania?",
        a: "Hapa: ukuta huu unaorodhesha nafasi zote zilizo wazi AjiraHub zenye tarehe ya mwisho mwaka 2027, zikisasishwa kila siku kadri waajiri wanavyotangaza nafasi mpya.",
      },
      {
        q: "Which sectors are hiring in Tanzania in 2027?",
        a: "Banking, NGOs and development programmes, government institutions, health, education and engineering advertise throughout the year. Use the category links on this page to see live counts per sector.",
      },
      {
        q: "Je, kuomba nafasi za kazi 2027 kunalipiwa?",
        a: "Hapana, kuomba kazi ni bure kabisa. Usilipe mtu yeyote kwa kazi au usaili — omba moja kwa moja kwa mwajiri kupitia njia rasmi iliyo kwenye tangazo.",
      },
    ],
    guideLinks: [
      { href: "/nafasi-za-kazi-january-2027", label: "Nafasi za kazi January 2027 (Januari 2027)" },
      { href: "/ajira-mpya-2027", label: "Ajira mpya 2027 — newest jobs of 2027" },
      { href: "/guides/how-to-write-a-cv-in-tanzania", label: "How to write a CV in Tanzania" },
    ],
    emptyText: "No jobs with 2027 deadlines are open right now. New vacancies are added daily — check back soon.",
  },
  {
    key: "nafasi-za-kazi-january-2027",
    path: "/nafasi-za-kazi-january-2027",
    title: "Nafasi za Kazi January 2027 Tanzania",
    h1: "Nafasi za Kazi January 2027 – Januari 2027",
    linkLabel: "Nafasi za Kazi January 2027",
    meta: (n) =>
      `Nafasi za kazi January 2027 Tanzania: ${n} vacancies closing in Januari 2027, sorted by deadline — benki, NGO, serikali na afya, njia rasmi za kuomba. Kuomba ni bure.`,
    introEn: [
      "Start the year with a new job: these are the vacancies on AjiraHub whose application deadlines fall in January 2027, sorted so the soonest closing date comes first. January is a strong hiring month in Tanzania — banks, NGOs, government institutions, hospitals and companies open the year with fresh budgets and new posts, from Dar es Salaam to Dodoma, Mwanza, Arusha, Morogoro and Zanzibar.",
      "Because every job below closes within January, timing matters. Read the requirements, prepare your CV, cover letter and certificates, and submit through the official employer link or email well before the deadline — portals and inboxes get busy on the final day, and a late application is not accepted however strong it is. New January vacancies are added daily, and each job leaves this page once its closing date passes.",
      `If nothing below fits, browse the full nafasi za kazi 2027 list for February and later deadlines, or join the free WhatsApp and Telegram alerts for a daily digest. ${NEVER_PAY}`,
    ],
    introSw: `Anza mwaka na kazi mpya: hizi ni nafasi za kazi Tanzania zinazofungwa mwezi Januari 2027, zikipangwa kuanzia tarehe ya mwisho iliyo karibu zaidi. Januari ni mwezi mzuri wa ajira — benki, NGO, serikali, hospitali na makampuni hufungua mwaka na nafasi mpya. Andaa CV na vyeti vyako, kisha omba mapema kupitia njia rasmi ya mwajiri. ${NEVER_PAY_SW}`,
    faqs: [
      {
        q: "Nafasi za kazi Januari 2027 ni zipi?",
        a: "Ni nafasi zilizo kwenye ukuta huu: kazi zote zilizo wazi AjiraHub zenye tarehe ya mwisho ya kuomba ndani ya Januari 2027, zikipangwa kwa tarehe ya kufungwa na kusasishwa kila siku.",
      },
      {
        q: "How do I apply for January 2027 jobs in Tanzania?",
        a: "Open the vacancy you want, check the requirements and deadline, then apply through the official employer link or email shown on that listing. Apply several days before the closing date where you can.",
      },
      {
        q: "What happens to this page after January 2027?",
        a: "Once January deadlines pass, those jobs leave the page automatically. If no January 2027 vacancies remain open, the page stops being indexed and points you to the full nafasi za kazi 2027 list instead.",
      },
      {
        q: "Je, ninalipa kuomba kazi za Januari 2027?",
        a: "Hapana, kuomba ni bure kabisa. Usilipe mtu yeyote kwa kazi au usaili, hata kama tarehe ya mwisho inakaribia.",
      },
    ],
    guideLinks: [
      { href: "/nafasi-za-kazi-2027", label: "Nafasi za kazi 2027 — all 2027 deadlines" },
      { href: "/closing-soon", label: "Jobs closing within 7 days" },
      { href: "/guides/how-to-write-a-cover-letter-in-tanzania", label: "How to write a cover letter in Tanzania" },
    ],
    emptyText: "No jobs closing in January 2027 are open right now. Browse all nafasi za kazi 2027 instead.",
  },
  {
    key: "ajira-mpya-2027",
    path: "/ajira-mpya-2027",
    title: "Ajira Mpya 2027 Tanzania",
    h1: "Ajira Mpya 2027 Tanzania – New Jobs of 2027",
    linkLabel: "Ajira Mpya 2027",
    meta: (n) =>
      `Ajira mpya 2027 Tanzania: the ${n} newest job vacancies added in 2027 on AjiraHub — bank, NGO, government, health and IT jobs with deadlines and official apply links. Kuomba ni bure.`,
    introEn: [
      "Ajira mpya 2027 means the new jobs of 2027 — and this page lists the vacancies added to AjiraHub since the year began, newest first. Every morning fresh employer adverts are verified and published here: bank and finance roles, NGO and development posts, government and public-institution vacancies, health, teaching, engineering and technology jobs, in Dar es Salaam and across Tanzania's regions.",
      "Being early is a real advantage. Recruiters often shortlist as applications arrive and may close a vacancy once enough strong candidates have applied, even before the printed deadline. If you visit daily, start at the top: anything above the jobs you saw yesterday is new. Open a listing for the employer, location, requirements and closing date, then apply through the official link or email shown.",
      `Everything below is still open — expired jobs drop off automatically — and each summary is written in our own words from the official advert. Join the free WhatsApp or Telegram alerts and the newest 2027 jobs will reach you every morning. ${NEVER_PAY}`,
    ],
    introSw: `Ajira mpya 2027 Tanzania: ukuta huu unaonyesha nafasi mpya za kazi zilizoongezwa AjiraHub tangu mwaka 2027 uanze, mpya kabisa kwanza — benki, NGO, serikali, afya, elimu na teknolojia, Dar es Salaam na mikoani. Kuomba mapema huongeza nafasi yako, kwa sababu waajiri wengi huchuja maombi yanapofika. ${NEVER_PAY_SW}`,
    faqs: [
      {
        q: "Ajira mpya 2027 huongezwa lini?",
        a: "Nafasi mpya zilizohakikiwa huongezwa kila siku asubuhi. Ukuta huu huonyesha ajira mpya zaidi za 2027 kwanza, kwa hiyo kazi zilizo juu ndizo zilizoongezwa mwisho.",
      },
      {
        q: "What is the difference between ajira mpya 2027 and nafasi za kazi 2027?",
        a: "Ajira mpya 2027 (this page) lists the newest vacancies added during 2027, newest first. Nafasi za kazi 2027 lists every open job whose deadline falls in 2027, including posts first advertised earlier.",
      },
      {
        q: "How can I receive new 2027 jobs every day?",
        a: "Join the free Ajira Tanzania WhatsApp Channel or Telegram channel from our alerts page. A short digest of the newest jobs is prepared every morning with links to the full listings.",
      },
      {
        q: "Je, kuomba ajira mpya 2027 kunalipiwa?",
        a: "Hapana, kuomba kazi ni bure kabisa. Usilipe mtu yeyote kwa kazi au usaili — omba kupitia njia rasmi ya mwajiri iliyo kwenye tangazo.",
      },
    ],
    guideLinks: [
      { href: "/alerts", label: "Pata ajira mpya kila siku — WhatsApp/Telegram alerts" },
      { href: "/nafasi-za-kazi-2027", label: "Nafasi za kazi 2027 — all 2027 deadlines" },
      { href: "/ajira-za-leo", label: "Ajira za leo (today's jobs + closing soon)" },
    ],
    emptyText: "No new 2027 jobs right now. New vacancies are added daily — check back soon.",
  },
  {
    key: "ajira-mpya",
    path: "/ajira-mpya",
    title: "Ajira Mpya Tanzania – New Jobs Added",
    h1: "Ajira Mpya Tanzania – Newest Jobs Just Added",
    linkLabel: "Ajira Mpya",
    meta: (n) =>
      `Ajira mpya Tanzania: the ${n} newest job vacancies just added on AjiraHub — bank, NGO, government, health and IT jobs with deadlines and official apply links. Kuomba ni bure.`,
    introEn: [
      "Ajira mpya means new jobs — and this page is exactly that: the most recently added vacancies on AjiraHub, newest first, refreshed every day as fresh employer adverts are verified and published. If you checked yesterday, start here: anything above the jobs you already saw is new since your last visit, from banks and NGOs to government institutions, hospitals, schools and technology companies across Tanzania.",
      "New listings are where your chances are best. Early applicants are read first, and some employers close a vacancy once enough strong applications arrive, even before the printed deadline. Open a listing to see the employer, location, requirements and closing date, then apply through the official link or email shown. To never miss a new batch, join the free WhatsApp or Telegram alerts and the newest jobs will reach you every morning.",
      `Every vacancy here is still open — expired jobs drop off automatically — and each summary is written in our own words from the official advert. ${NEVER_PAY}`,
    ],
    introSw: `Ajira mpya Tanzania: ukuta huu unaonyesha nafasi mpya zaidi zilizoongezwa AjiraHub, mpya kabisa kwanza, zikisasishwa kila siku. Ukitembelea kila siku, anza hapa kuona kilichoongezwa tangu jana — benki, NGO, serikali, afya, elimu na teknolojia, Dar es Salaam na mikoani. Jiunge na arifa za bure za WhatsApp au Telegram ili ajira mpya zikufikie kila asubuhi. ${NEVER_PAY_SW}`,
    faqs: [
      {
        q: "Ajira mpya huongezwa lini AjiraHub?",
        a: "Nafasi mpya zilizohakikiwa huongezwa kila siku. Ukuta huu huonyesha ajira mpya zaidi kwanza, kwa hiyo kazi zilizo juu ndizo zilizoongezwa mwisho.",
      },
      {
        q: "What is the difference between ajira mpya and ajira za leo?",
        a: "Ajira mpya (this page) lists the newest vacancies added to AjiraHub, newest first. Ajira za leo focuses on jobs added in the last few days plus vacancies closing soon, so you can act on today's deadlines.",
      },
      {
        q: "How can I get new jobs every day without checking the site?",
        a: "Join the free Ajira Tanzania WhatsApp Channel or Telegram channel from our alerts page. A short digest of the newest jobs is prepared every morning with links back to the full listings.",
      },
      {
        q: "Je, kuomba ajira mpya kunalipiwa?",
        a: "Hapana, kuomba kazi ni bure kabisa. Usilipe mtu yeyote kwa kazi au usaili — omba kupitia njia rasmi ya mwajiri iliyo kwenye tangazo.",
      },
    ],
    guideLinks: [
      { href: "/alerts", label: "Pata ajira mpya kila siku — WhatsApp/Telegram alerts" },
      { href: "/ajira-za-leo", label: "Ajira za leo (today's jobs + closing soon)" },
      { href: "/guides/how-to-write-a-cv-in-tanzania", label: "How to write a CV in Tanzania" },
    ],
    emptyText: "No new jobs right now. New vacancies are added daily — check back soon.",
  },
  {
    key: "nafasi-za-kazi",
    path: "/nafasi-za-kazi",
    title: "Nafasi za Kazi Tanzania Leo",
    h1: "Nafasi za Kazi Tanzania – Leo",
    linkLabel: "Nafasi za Kazi",
    meta: (n) =>
      `Nafasi za kazi ${n} zilizo wazi Tanzania leo — benki, NGO, serikali, afya, uhandisi na zaidi, pamoja na tarehe za mwisho na jinsi ya kuomba. Kuomba ni bure.`,
    introEn: [
      "This page collects every open vacancy on AjiraHub in one place, newest first, so you can scan the whole Tanzanian job market without filtering by sector or region. You will find bank, NGO, government, health, engineering, teaching, accounting and driver roles from Dar es Salaam, Dodoma, Mwanza, Arusha, Zanzibar and beyond, each with its employer, location and closing date shown up front.",
      `New vacancies are added daily from official employer and source adverts, and expired jobs drop off automatically, so what you see here is what you can still apply for. Open any listing to read the requirements and the official way to apply. ${NEVER_PAY}`,
    ],
    introSw: `Ukuta huu unakusanya nafasi zote za kazi zilizo wazi AjiraHub mahali pamoja, mpya kwanza, kutoka benki, NGO, serikali, afya, uhandisi na sekta nyingine Tanzania nzima. Nafasi mpya huongezwa kila siku na zilizopita tarehe huondolewa. ${NEVER_PAY_SW}`,
    faqs: [
      {
        q: "Nafasi za kazi zinapata wapi AjiraHub?",
        a: "Tunakusanya matangazo kutoka waajiri na vyanzo rasmi, tunaandika muhtasari kwa maneno yetu, na tunaonyesha tarehe ya mwisho na njia rasmi ya kuomba kwa kila nafasi.",
      },
      {
        q: "Je, kuomba kazi AjiraHub kunalipiwa?",
        a: "Hapana. Kuomba kazi ni bure kabisa. Usilipe mtu yeyote kwa kazi au usaili — omba moja kwa moja kwa mwajiri kupitia kiungo au barua pepe iliyo kwenye tangazo.",
      },
      {
        q: "How often are new jobs added?",
        a: "New verified vacancies are added daily, and this page always shows the newest open jobs first. Jobs whose deadline has passed are removed from the list automatically.",
      },
    ],
    guideLinks: [
      { href: "/guides/how-to-write-a-cv-in-tanzania", label: "How to write a CV in Tanzania" },
      { href: "/guides/how-to-avoid-job-scams-in-tanzania", label: "How to avoid job scams" },
      { href: "/ajira-za-leo", label: "Ajira za leo (today's newest jobs)" },
    ],
    emptyText: "No open jobs right now. New vacancies are added daily — check back soon.",
  },
  {
    key: "ajira-za-leo",
    path: "/ajira-za-leo",
    title: "Ajira Leo Tanzania – Ajira za Leo",
    h1: "Ajira Leo Tanzania – Ajira za Leo",
    linkLabel: "Ajira za Leo",
    meta: (n) =>
      `Ajira za leo Tanzania: ${n} new job vacancies added in the last few days with deadlines and official apply links, plus jobs closing soon. Applying is always free.`,
    introEn: [
      "Looking for today's newest jobs in Tanzania? This page shows the most recently added vacancies on AjiraHub first — the freshest bank, NGO, government, health and private-sector openings from the last few days — followed by a closing-soon section so you do not miss a deadline that is about to pass.",
      `Applying early matters: many Tanzanian employers shortlist as applications arrive and close a vacancy once they have enough strong candidates, even before the printed deadline. Read the requirements, prepare your CV and certificates, and submit through the official link or email on each listing. ${NEVER_PAY}`,
    ],
    introSw: `Unatafuta ajira za leo Tanzania? Ukuta huu unaonyesha nafasi mpya zaidi zilizoongezwa siku za karibuni, kisha nafasi zinazofungwa hivi karibuni ili usikose tarehe ya mwisho. Kuomba mapema huongeza nafasi yako. ${NEVER_PAY_SW}`,
    faqs: [
      {
        q: "Ajira za leo husasishwa lini?",
        a: "Nafasi mpya huongezwa kila siku. Ukuta huu huonyesha ajira mpya zaidi kwanza, kwa hiyo ukirudi kesho utaona nafasi za kesho juu.",
      },
      {
        q: "Why should I apply early?",
        a: "Many employers shortlist as applications arrive and may close a vacancy once they have enough strong candidates. Applying in the first days, well before the deadline, gives your application a better chance of being read.",
      },
      {
        q: "Je, ninalipa kuomba ajira za leo?",
        a: "Hapana, kuomba ni bure. Usilipe mtu yeyote kwa kazi au usaili; omba kupitia njia rasmi iliyo kwenye tangazo la mwajiri.",
      },
    ],
    guideLinks: [
      { href: "/closing-soon", label: "Jobs closing within 7 days" },
      { href: "/guides/how-to-write-a-job-application-email", label: "How to write a job application email" },
      { href: "/nafasi-za-kazi", label: "Nafasi zote za kazi Tanzania" },
    ],
    emptyText: "No new jobs added in the last few days. Browse all open jobs instead.",
  },
  {
    key: "jobs-in-tanzania",
    path: "/jobs-in-tanzania",
    title: "Jobs in Tanzania",
    h1: "Jobs in Tanzania – Latest Vacancies",
    linkLabel: "Jobs in Tanzania",
    meta: (n) =>
      `${n} open jobs in Tanzania on AjiraHub: banking, NGO, government, health, engineering and more in Dar es Salaam, Dodoma, Mwanza, Arusha and Zanzibar. Deadlines and official apply links, updated daily.`,
    introEn: [
      "AjiraHub lists current job vacancies across Tanzania for graduates, professionals and experienced hires, gathered daily from official employer and source adverts. Roles span banking and finance, NGOs and development programmes, government and public institutions, health, engineering, education, logistics and sales, in Dar es Salaam and in regions including Dodoma, Mwanza, Arusha, Morogoro, Mbeya, Tanga and Zanzibar.",
      `Every listing shows the employer, work location, application deadline and the official way to apply, with an original summary of the role and its requirements so you can judge fit quickly. Use the category and location pages to narrow the list to your sector or city. ${NEVER_PAY}`,
    ],
    introSw: `AjiraHub inaorodhesha nafasi za kazi Tanzania nzima kila siku kutoka matangazo rasmi ya waajiri: benki, NGO, serikali, afya, uhandisi, elimu na sekta nyingine, Dar es Salaam na mikoani. Kila tangazo linaonyesha mwajiri, mahali, tarehe ya mwisho na njia ya kuomba. ${NEVER_PAY_SW}`,
    faqs: [
      {
        q: "Where can I find jobs in Tanzania?",
        a: "On this page: AjiraHub collects current vacancies from official employer and source adverts across Tanzania and updates the list daily, with deadlines and official apply links on every listing.",
      },
      {
        q: "Which sectors hire most in Tanzania?",
        a: "Banking, NGOs and development programmes, government institutions, health, education and engineering advertise consistently. Use the category pages to see live counts per sector.",
      },
      {
        q: "Do I pay to apply for these jobs?",
        a: "No. Applying is always free. Never pay anyone for a job or an interview — apply directly to the employer through the official link or email on the listing.",
      },
    ],
    guideLinks: [
      { href: "/guides/jobs-in-dar-es-salaam-guide", label: "Jobs in Dar es Salaam: where to look" },
      { href: "/category/bank", label: "Bank jobs in Tanzania" },
      { href: "/category/ngo", label: "NGO jobs in Tanzania" },
    ],
    emptyText: "No open jobs in Tanzania right now. New vacancies are added daily.",
  },
  {
    key: "ajira-za-serikali",
    path: "/ajira-za-serikali",
    title: "Ajira za Serikali Tanzania",
    h1: "Ajira za Serikali Tanzania – Government Jobs",
    linkLabel: "Ajira za Serikali",
    meta: (n) =>
      n > 0
        ? `Ajira za serikali Tanzania: ${n} open government and public-sector jobs with deadlines and official apply routes, plus how to apply through Ajira Portal. Applying is always free.`
        : "Ajira za serikali Tanzania: how government jobs are advertised, how to apply through Ajira Portal, and current public-sector vacancies when available. Applying is always free.",
    introEn: [
      "Government jobs in Tanzania — ajira za serikali — are advertised by ministries, agencies, councils, universities and other public institutions, most of them through the official Ajira Portal run by the Public Service Recruitment Secretariat. These posts usually have strict deadlines and document requirements: certified copies of certificates, a detailed CV, and sometimes a birth certificate or professional registration, so prepare your documents before a vacancy you want appears.",
      `Below are the public-sector vacancies currently open on AjiraHub, each linking to the official way to apply. If the list is empty, read our step-by-step Ajira Portal guide and check back — new government adverts are added as they are published. ${NEVER_PAY} No one can sell you a government job; anyone asking for money is running a scam.`,
    ],
    introSw: `Ajira za serikali Tanzania hutangazwa na wizara, wakala, halmashauri na taasisi za umma, nyingi kupitia Ajira Portal rasmi. Andaa nyaraka zako — vyeti vilivyothibitishwa na CV — kabla ya tangazo unalolitaka. Hakuna mtu anayeweza kukuuzia kazi ya serikali; anayeomba pesa ni tapeli. ${NEVER_PAY_SW}`,
    faqs: [
      {
        q: "How do I apply for government jobs in Tanzania?",
        a: "Most public-service vacancies are applied for through the official Ajira Portal: create an account, complete your profile with certified documents, then apply to specific adverts before their deadlines. Our Ajira Portal guide explains each step.",
      },
      {
        q: "Ajira za serikali hutangazwa wapi?",
        a: "Hutangazwa na wizara, wakala, halmashauri na taasisi za umma, hasa kupitia Ajira Portal rasmi. AjiraHub hukusanya nafasi zilizo wazi na kuonyesha njia rasmi ya kuomba.",
      },
      {
        q: "Can someone get me a government job for money?",
        a: "No. Government recruitment follows official adverts and merit-based shortlisting. Anyone asking for payment to secure a public-service job is running a scam — never pay.",
      },
    ],
    guideLinks: [
      { href: "/guides/how-to-apply-for-government-jobs-ajira-portal", label: "How to apply through Ajira Portal" },
      { href: "/category/government", label: "Government category jobs" },
      { href: "/location/dodoma", label: "Jobs in Dodoma (capital city)" },
    ],
    emptyText:
      "No government jobs are open on AjiraHub right now. Read the Ajira Portal guide below and check back — new public-sector adverts are added as they are published.",
  },
  {
    key: "internships-in-tanzania",
    path: "/internships-in-tanzania",
    title: "Internships in Tanzania",
    h1: "Internships in Tanzania – Intern, Trainee & Attachment Jobs",
    linkLabel: "Internships",
    meta: (n) =>
      n > 0
        ? `${n} open internships, trainee and attachment positions in Tanzania with deadlines and official apply links for students and recent graduates. Applying is always free.`
        : "Internships, trainee and attachment positions in Tanzania for students and recent graduates, plus how to apply. Applying is always free.",
    introEn: [
      "Internships, graduate-trainee programmes and field attachment (industrial practical training) are how many Tanzanian students and recent graduates get their first professional experience — in banks, NGOs, hospitals, engineering firms, government institutions and private companies. This page collects the intern, trainee and attachment vacancies currently open on AjiraHub, newest first.",
      `Employers usually ask for a CV, academic transcripts or an introduction letter from your institution, and many programmes have fixed intakes, so apply as soon as a suitable advert appears. Treat the application like a real job application: tailor your CV, write a short cover letter, and follow the instructions exactly. ${NEVER_PAY} A genuine internship never charges you a placement fee.`,
    ],
    introSw: `Nafasi za mafunzo kwa vitendo (internship), wahitimu wanaofunzwa (trainee) na attachment husaidia wanafunzi na wahitimu wapya Tanzania kupata uzoefu wa kwanza kazini benki, NGO, hospitali na makampuni. Omba mapema ukiwa na CV na barua ya utambulisho kutoka chuoni. ${NEVER_PAY_SW}`,
    faqs: [
      {
        q: "How do I apply for an internship in Tanzania?",
        a: "Prepare a one-page CV, your transcripts and, for attachment, an introduction letter from your institution. Then apply through the official link or email on each advert before its deadline, exactly as instructed.",
      },
      {
        q: "What is the difference between internship and attachment?",
        a: "Attachment (field practical training) is usually a curriculum requirement completed while studying, while an internship or graduate-trainee role is typically taken during or after studies to gain work experience. Both are listed here.",
      },
      {
        q: "Je, ninalipa kupata nafasi ya mafunzo?",
        a: "Hapana. Nafasi halisi za mafunzo hazitozi ada ya kuwekwa kazini. Usilipe mtu yeyote — omba moja kwa moja kwa mwajiri kupitia njia rasmi.",
      },
    ],
    guideLinks: [
      { href: "/guides/internships-and-attachment-in-tanzania", label: "Internships and attachment guide" },
      { href: "/guides/how-to-write-a-cv-in-tanzania", label: "How to write a CV in Tanzania" },
      { href: "/ajira-za-leo", label: "Ajira za leo (newest jobs)" },
    ],
    emptyText:
      "No internship or trainee positions are open right now. Read the internships guide below and check back — new intakes are added as employers advertise them.",
  },
  {
    key: "closing-soon",
    path: "/closing-soon",
    title: "Jobs Closing Soon in Tanzania",
    h1: "Jobs Closing Soon in Tanzania – Apply This Week",
    linkLabel: "Closing Soon",
    meta: (n) =>
      n > 0
        ? `${n} jobs in Tanzania closing within 7 days, sorted by deadline. Apply now through official employer links before they close. Applying is always free.`
        : "Jobs in Tanzania closing within 7 days, sorted by deadline, updated daily. Applying is always free — never pay anyone for a job.",
    introEn: [
      "These are the vacancies on AjiraHub whose application deadlines fall within the next seven days, sorted so the soonest closing date comes first. If you have been meaning to apply, this is the week to do it: once a deadline passes, the listing leaves the site and the employer stops accepting applications, however strong your CV is.",
      `Work down the list, open each advert to check the requirements, and submit through the official link or email with time to spare — portals and inboxes get busy on the final day. ${NEVER_PAY}`,
    ],
    introSw: `Hizi ni nafasi za kazi Tanzania zinazofungwa ndani ya siku saba zijazo, zikipangwa kuanzia tarehe ya mwisho iliyo karibu zaidi. Omba sasa kupitia njia rasmi ya mwajiri kabla ya muda kuisha. ${NEVER_PAY_SW}`,
    faqs: [
      {
        q: "Which jobs are closing soon in Tanzania?",
        a: "The jobs listed on this page: every open AjiraHub vacancy with a deadline in the next seven days, sorted by closing date and updated daily as deadlines pass and new jobs arrive.",
      },
      {
        q: "Can I apply after the deadline?",
        a: "Usually not. Employers and portals stop accepting applications at the deadline, and expired listings are removed from AjiraHub. Apply at least a day early to be safe.",
      },
      {
        q: "Je, kuomba kazi zinazofungwa hivi karibuni kunalipiwa?",
        a: "Hapana, kuomba ni bure kabisa. Usilipe mtu yeyote kwa kazi au usaili, hata kama tarehe ya mwisho ni kesho.",
      },
    ],
    guideLinks: [
      { href: "/ajira-za-leo", label: "Ajira za leo (newest jobs)" },
      { href: "/guides/how-to-write-a-job-application-email", label: "How to write a job application email" },
      { href: "/nafasi-za-kazi", label: "Nafasi zote za kazi Tanzania" },
    ],
    emptyText:
      "No jobs close within the next seven days right now. Browse the newest jobs instead — their deadlines are further away.",
  },
];

export function landingConfig(key: LandingKey): LandingConfig {
  return LANDING_PAGES.find((p) => p.key === key)!;
}

/* ------------------------------------------------------------------ */
/* Job selection                                                       */
/* ------------------------------------------------------------------ */

function byNewest(a: Job, b: Job): number {
  return new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime();
}

const GOVERNMENT_COMPANY_RE =
  /\b(ministry|wizara|halmashauri|council|municipal|district council|city council|town council|public service|government|serikali|authority|commission|agency|wakala|university of|chuo kikuu|regional referral|hospitali ya rufaa|bank of tanzania|tanzania revenue|port authority|railways corporation|water authority|electric supply|tanesco|nssf|nhif|ewura|tcra|osha|tbs|brela|rita|necta|heslb)\b/i;

export function isGovernmentJob(job: Job): boolean {
  if ((job.category || "").toLowerCase() === "government") return true;
  return GOVERNMENT_COMPANY_RE.test(job.company_name || "");
}

const INTERNSHIP_RE =
  /\b(intern|interns|internship|trainee|attachment|industrial practical|field practical|graduate programme|graduate program)\b/i;

export function isInternshipJob(job: Job): boolean {
  return (
    INTERNSHIP_RE.test(job.title || "") ||
    INTERNSHIP_RE.test(job.category || "")
  );
}

export function closingSoonJobs(jobs: Job[], days = 7): Job[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const limit = new Date(today.getTime() + days * 24 * 60 * 60 * 1000);
  return jobs
    .filter((job) => {
      if (!job.deadline) return false;
      const deadline = new Date(`${String(job.deadline).slice(0, 10)}T00:00:00`);
      return deadline >= today && deadline <= limit;
    })
    .sort(
      (a, b) =>
        new Date(String(a.deadline).slice(0, 10)).getTime() -
        new Date(String(b.deadline).slice(0, 10)).getTime()
    );
}

/** Jobs for a landing page. `secondary` is the closing-soon strip on Ajira za Leo. */
export function landingJobs(
  key: LandingKey,
  allJobs: Job[]
): { jobs: Job[]; secondary: Job[] } {
  const newest = [...allJobs].sort(byNewest);
  switch (key) {
    case "nafasi-za-kazi-2027":
      return {
        jobs: newest.filter((job) =>
          String(job.deadline || "").startsWith("2027-")
        ),
        secondary: [],
      };
    case "nafasi-za-kazi-january-2027":
      return {
        jobs: newest
          .filter((job) => String(job.deadline || "").startsWith("2027-01-"))
          .sort(
            (a, b) =>
              new Date(String(a.deadline).slice(0, 10)).getTime() -
              new Date(String(b.deadline).slice(0, 10)).getTime()
          ),
        secondary: [],
      };
    case "ajira-mpya-2027":
      return {
        jobs: newest
          .filter((job) => String(job.posted_at || "").startsWith("2027-"))
          .slice(0, 30),
        secondary: [],
      };
    case "ajira-mpya":
      return { jobs: newest.slice(0, 30), secondary: [] };
    case "nafasi-za-kazi":
    case "jobs-in-tanzania":
      return { jobs: newest, secondary: [] };
    case "ajira-za-leo": {
      const cutoff = Date.now() - 72 * 60 * 60 * 1000;
      const recent = newest.filter(
        (job) => new Date(job.posted_at).getTime() >= cutoff
      );
      return {
        jobs: recent.length >= 5 ? recent : newest.slice(0, 15),
        secondary: closingSoonJobs(allJobs).slice(0, 5),
      };
    }
    case "ajira-za-serikali":
      return { jobs: newest.filter(isGovernmentJob), secondary: [] };
    case "internships-in-tanzania":
      return { jobs: newest.filter(isInternshipJob), secondary: [] };
    case "closing-soon":
      return { jobs: closingSoonJobs(allJobs), secondary: [] };
  }
}

/* ------------------------------------------------------------------ */
/* Company pages                                                       */
/* ------------------------------------------------------------------ */

export interface CompanyEntry {
  name: string;
  slug: string;
  count: number;
  lastModified: Date | null;
}

interface CompanyAlias {
  name: string;
  slug: string;
}

/** Known employer name variants -> one canonical company page. */
const COMPANY_ALIASES: Record<string, CompanyAlias> = {
  crdb: { name: "CRDB Bank", slug: "crdb-bank" },
  "crdb bank": { name: "CRDB Bank", slug: "crdb-bank" },
  "crdb bank plc": { name: "CRDB Bank", slug: "crdb-bank" },
  dtb: { name: "Diamond Trust Bank (DTB)", slug: "dtb" },
  "diamond trust bank": { name: "Diamond Trust Bank (DTB)", slug: "dtb" },
  "diamond trust bank dtb": { name: "Diamond Trust Bank (DTB)", slug: "dtb" },
  kcb: { name: "KCB Bank Tanzania", slug: "kcb-bank-tanzania" },
  "kcb bank": { name: "KCB Bank Tanzania", slug: "kcb-bank-tanzania" },
  "kcb bank tanzania": { name: "KCB Bank Tanzania", slug: "kcb-bank-tanzania" },
  "world vision": { name: "World Vision Tanzania", slug: "world-vision-tanzania" },
  "world vision tanzania": {
    name: "World Vision Tanzania",
    slug: "world-vision-tanzania",
  },
  sihotech: { name: "Sihotech Engineering", slug: "sihotech-engineering" },
  "sihotech engineering": {
    name: "Sihotech Engineering",
    slug: "sihotech-engineering",
  },
  "sihotech engineering company limited": {
    name: "Sihotech Engineering",
    slug: "sihotech-engineering",
  },
  "bank of africa": { name: "Bank of Africa Tanzania", slug: "bank-of-africa-tanzania" },
  "bank of africa tanzania": {
    name: "Bank of Africa Tanzania",
    slug: "bank-of-africa-tanzania",
  },
  "totalenergies marketing tanzania": {
    name: "TotalEnergies Tanzania",
    slug: "totalenergies-tanzania",
  },
  "totalenergies tanzania": {
    name: "TotalEnergies Tanzania",
    slug: "totalenergies-tanzania",
  },
  "liquid intelligent technologies": {
    name: "Liquid Intelligent Technologies Tanzania",
    slug: "liquid-intelligent-technologies-tanzania",
  },
  "liquid intelligent technologies tanzania": {
    name: "Liquid Intelligent Technologies Tanzania",
    slug: "liquid-intelligent-technologies-tanzania",
  },
  "swiss tropical and public health institute swiss tph": {
    name: "Swiss TPH",
    slug: "swiss-tph",
  },
  "swiss tph": { name: "Swiss TPH", slug: "swiss-tph" },
};

const COMPANY_SUFFIX_RE =
  /\b(company limited|company ltd|limited|ltd|plc|llc|inc|co)\.?$/i;

function normalizeCompanyKey(name: string): string {
  return name
    .toLowerCase()
    .replace(/[()]/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Canonical company identity for an employer name on a job. */
export function companyForName(rawName: string | null | undefined): {
  name: string;
  slug: string;
} | null {
  const raw = (rawName || "").replace(/\s+/g, " ").trim();
  if (!raw) return null;
  const alias = COMPANY_ALIASES[normalizeCompanyKey(raw)];
  if (alias) return alias;
  const display = raw.replace(COMPANY_SUFFIX_RE, "").trim() || raw;
  const slug = slugify(display);
  return slug ? { name: display, slug } : null;
}

export function companyCounts(jobs: Job[]): CompanyEntry[] {
  const map = new Map<string, CompanyEntry>();
  for (const job of jobs) {
    const company = companyForName(job.company_name);
    if (!company) continue;
    const when = new Date(job.updated_at || job.posted_at);
    const existing = map.get(company.slug);
    if (existing) {
      existing.count += 1;
      if (!existing.lastModified || when > existing.lastModified) {
        existing.lastModified = when;
      }
    } else {
      map.set(company.slug, {
        name: company.name,
        slug: company.slug,
        count: 1,
        lastModified: when,
      });
    }
  }
  return [...map.values()].sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name)
  );
}

export function jobsForCompany(jobs: Job[], slug: string): Job[] {
  return jobs
    .filter((job) => companyForName(job.company_name)?.slug === slug)
    .sort(byNewest);
}
