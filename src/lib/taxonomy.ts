import type { Job } from "@/types";

/**
 * Category + location taxonomy for indexable SEO pages:
 *   /category/[slug]   e.g. /category/bank
 *   /location/[slug]   e.g. /location/dar-es-salaam
 *
 * Known taxonomy entries always resolve (zero open jobs -> helpful empty
 * state + noindex, kept out of the sitemap). Categories/locations that only
 * exist on actual open jobs also resolve via slugify/normalisation.
 * Anything else is a 404.
 */

export interface TaxonomyEntry {
  name: string;
  slug: string;
  /** Original English intro paragraph. */
  introEn: string;
  /** Short original Swahili paragraph. */
  introSw: string;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const NEVER_PAY_EN =
  "Applying is always free — never pay anyone for a job or an interview, and always apply through the official employer link or email shown on each vacancy before its deadline.";
const NEVER_PAY_SW =
  "Kuomba kazi ni bure kabisa — usilipe mtu yeyote kwa kazi au usaili, na omba kupitia kiungo au barua pepe rasmi ya mwajiri kabla ya tarehe ya mwisho.";

function cat(name: string, en: string, sw: string): TaxonomyEntry {
  return {
    name,
    slug: slugify(name),
    introEn: `${en} ${NEVER_PAY_EN}`,
    introSw: `${sw} ${NEVER_PAY_SW}`,
  };
}

export const CATEGORIES_TAXONOMY: TaxonomyEntry[] = [
  cat(
    "Bank",
    "Bank jobs in Tanzania cover branch management, treasury, credit, mobile banking, customer service and back-office roles at local and international banks. Employers usually ask for a degree in banking, finance, accounting or a related field, and shortlisted candidates are contacted directly by the bank.",
    "Kazi za benki Tanzania zinajumuisha usimamizi wa matawi, hazina, mikopo, huduma za benki kwa simu na huduma kwa wateja. Waajiri mara nyingi huhitaji shahada ya benki, fedha au uhasibu."
  ),
  cat(
    "IT",
    "IT jobs in Tanzania include software development, systems administration, network engineering and support, cybersecurity, data analysis, ICT officer and digital banking roles at banks, telecoms, NGOs, government agencies and technology companies, mostly in Dar es Salaam with growing demand in Dodoma, Arusha, Mwanza and remote roles. Employers ask for a diploma or degree in computer science, information technology or a related field, plus practical skills with the exact tools named in the advert: programming languages, databases, networking, cloud platforms or support systems. Certifications in networking, cloud or security and a portfolio of real projects help you stand out, so tailor your CV to each vacancy and link to work you can show.",
    "Ajira za IT Tanzania (kazi za TEHAMA) zinajumuisha uundaji wa programu (software development), usimamizi wa mifumo na mitandao, usalama wa mtandao, uchambuzi wa data, maafisa TEHAMA na huduma za benki kidijitali, hasa Dar es Salaam, Dodoma, Arusha na Mwanza, pamoja na kazi za mbali (remote). Waajiri huhitaji diploma au shahada ya sayansi ya kompyuta au TEHAMA na ujuzi wa vitendo wa zana zilizotajwa kwenye tangazo. Vyeti vya kitaaluma na mifano ya kazi ulizofanya huongeza nafasi yako.",
  ),
  cat(
    "Health",
    "Health jobs in Tanzania span hospitals, clinics, pharmacies, laboratories and public-health programmes run by government and NGOs. Most clinical roles require registration with the relevant professional council, so check the licence requirements in each advert carefully.",
    "Kazi za afya Tanzania zinapatikana hospitalini, zahanati, famasia, maabara na miradi ya afya ya jamii. Kazi nyingi za kitabibu zinahitaji usajili wa baraza husika la kitaaluma."
  ),
  cat(
    "Teaching",
    "Teaching jobs in Tanzania include primary and secondary school teachers, lecturers, tutors and education officers in public and private institutions. Employers normally require a teaching qualification and, for government posts, application through the official public-service channels.",
    "Kazi za ualimu Tanzania zinajumuisha walimu wa shule za msingi na sekondari, wahadhiri na maafisa elimu. Kazi za serikali huombwa kupitia njia rasmi za utumishi wa umma."
  ),
  cat(
    "Government",
    "Government jobs in Tanzania are advertised by ministries, agencies, councils and public institutions, usually with strict deadlines and document requirements. Read each advert fully, attach exactly what is requested, and submit through the official portal or address named in the vacancy.",
    "Kazi za serikali Tanzania hutangazwa na wizara, wakala, halmashauri na taasisi za umma. Soma tangazo lote, ambatisha nyaraka zinazotakiwa na tuma kupitia njia rasmi iliyotajwa."
  ),
  cat(
    "NGO",
    "NGO jobs in Tanzania cover programmes, monitoring and evaluation, finance, logistics and community work with local and international organisations. Donor-funded roles often move quickly, so apply early and show measurable results from your previous work.",
    "Kazi za mashirika yasiyo ya kiserikali Tanzania zinajumuisha miradi, ufuatiliaji na tathmini, fedha na kazi za jamii. Omba mapema kwa sababu nafasi nyingi hujazwa haraka."
  ),
  cat(
    "Driver",
    "Driver jobs in Tanzania include company drivers, NGO project drivers, truck and bus drivers and chauffeur roles. A valid driving licence of the correct class, a clean record and defensive-driving experience are the requirements employers check first.",
    "Kazi za udereva Tanzania zinajumuisha madereva wa makampuni, miradi ya NGO, malori na mabasi. Leseni sahihi ya udereva na rekodi safi ni masharti muhimu."
  ),
  cat(
    "Accounting",
    "Accounting and finance jobs in Tanzania range from accounts assistants and cashiers to accountants, auditors and finance managers. CPA(T) progress or full qualification, plus experience with common accounting software, is frequently requested.",
    "Kazi za uhasibu na fedha Tanzania zinajumuisha wasaidizi wa hesabu, wahasibu, wakaguzi na mameneja wa fedha. Sifa za CPA(T) na ujuzi wa programu za uhasibu hutakiwa mara nyingi."
  ),
  cat(
    "Marketing",
    "Marketing jobs in Tanzania include sales representatives, brand and digital marketing officers, business development and customer-experience roles. Employers value proven sales results and practical digital skills, so quantify your achievements in your application.",
    "Kazi za masoko Tanzania zinajumuisha wauzaji, maafisa wa masoko ya kidijitali na maendeleo ya biashara. Waajiri hupenda kuona matokeo halisi ya mauzo uliyopata."
  ),
  cat(
    "Engineering",
    "Engineering jobs in Tanzania cover civil, electrical, mechanical, water, mining and construction roles with contractors, utilities and consultancies. Registration with the Engineers Registration Board (ERB) is required for many professional posts.",
    "Kazi za uhandisi Tanzania zinajumuisha ujenzi, umeme, mitambo, maji na madini. Usajili wa Bodi ya Wahandisi (ERB) unahitajika kwa nafasi nyingi za kitaaluma."
  ),
  cat(
    "Logistics",
    "Logistics jobs in Tanzania include warehouse, procurement, supply-chain, fleet and clearing-and-forwarding roles, especially around Dar es Salaam port and major trade corridors. Experience with inventory systems and customs procedures is a strong advantage.",
    "Kazi za usafirishaji na ugavi Tanzania zinajumuisha maghala, manunuzi, mnyororo wa ugavi na uondoaji mizigo bandarini. Uzoefu wa mifumo ya stoo na taratibu za forodha ni faida kubwa."
  ),
  cat(
    "Other",
    "These vacancies in Tanzania do not fit neatly into one sector, but each listing shows the employer, location, deadline and official way to apply. Check the requirements carefully and apply before the closing date.",
    "Nafasi hizi Tanzania haziko katika sekta moja maalum, lakini kila tangazo linaonyesha mwajiri, mahali, tarehe ya mwisho na njia rasmi ya kuomba."
  ),
];

function loc(name: string, en: string, sw: string): TaxonomyEntry {
  return {
    name,
    slug: slugify(name),
    introEn: `${en} ${NEVER_PAY_EN}`,
    introSw: `${sw} ${NEVER_PAY_SW}`,
  };
}

export const LOCATIONS_TAXONOMY: TaxonomyEntry[] = [
  loc(
    "Dar es Salaam",
    "Dar es Salaam is Tanzania's commercial capital and its largest job market, with banks, telecoms, port and logistics companies, NGOs and head offices hiring throughout the year. Competition is high, so a sharp CV and applying well before the deadline matter.",
    "Dar es Salaam ni jiji la kibiashara na soko kubwa zaidi la ajira Tanzania, lenye benki, makampuni ya simu, bandari na mashirika mengi. Ushindani ni mkubwa, hivyo CV nzuri na kuomba mapema ni muhimu."
  ),
  loc(
    "Dodoma",
    "Dodoma, Tanzania's capital city, hires heavily through government ministries, agencies, universities and the organisations that serve them. Many public-sector vacancies are based here, so watch deadlines closely and prepare certified documents in advance.",
    "Dodoma, mji mkuu wa Tanzania, una nafasi nyingi za serikali, wizara, wakala na vyuo vikuu. Andaa nyaraka zako mapema na zingatia tarehe za mwisho."
  ),
  loc(
    "Arusha",
    "Arusha jobs span tourism and hospitality, international organisations, agriculture and regional trade, helped by its position near national parks and the East African Community headquarters. Language skills are a real advantage in this market.",
    "Kazi za Arusha zinajumuisha utalii, mashirika ya kimataifa, kilimo na biashara ya kikanda. Ujuzi wa lugha ni faida kubwa katika soko hili."
  ),
  loc(
    "Mwanza",
    "Mwanza, the Lake Zone's main city, offers work in mining services, fishing and processing, banking, health and trade around Lake Victoria. Employers here often hire locally, so being based in the region helps.",
    "Mwanza, jiji kuu la Kanda ya Ziwa, lina kazi za madini, uvuvi, benki, afya na biashara karibu na Ziwa Victoria. Waajiri wengi huajiri watu wa eneo hilo."
  ),
  loc(
    "Zanzibar",
    "Jobs in Zanzibar are led by tourism and hospitality, banking, government institutions and the blue economy. Some roles require Swahili and English fluency, and island-based candidates are often preferred for hotel and service positions.",
    "Kazi za Zanzibar zinaongozwa na utalii, benki, taasisi za serikali na uchumi wa buluu. Ufasaha wa Kiswahili na Kiingereza hutakiwa kwa nafasi nyingi."
  ),
  loc(
    "Morogoro",
    "Morogoro jobs include agriculture and agribusiness, education, NGOs and manufacturing, anchored by Sokoine University of Agriculture and the region's farming economy. Field-based programme roles are common here.",
    "Kazi za Morogoro zinajumuisha kilimo na biashara za kilimo, elimu, NGO na viwanda, zikichangiwa na Chuo Kikuu cha Sokoine. Kazi za miradi ya vijijini ni za kawaida."
  ),
  loc(
    "Mbeya",
    "Mbeya, in the Southern Highlands, hires in agriculture, transport and logistics on the TAZARA and TANZAM corridors, plus banking, health and education. Cross-border trade with Zambia and Malawi supports many commercial roles.",
    "Mbeya, Nyanda za Juu Kusini, ina kazi za kilimo, usafirishaji, benki, afya na elimu. Biashara ya mipakani na Zambia na Malawi huchangia nafasi nyingi."
  ),
  loc(
    "Tanga",
    "Tanga jobs centre on the port, cement and manufacturing, sisal and agriculture, and public services along the northern coast. Industrial and technical skills are in steady demand.",
    "Kazi za Tanga zinajumuisha bandari, saruji na viwanda, mkonge na kilimo, na huduma za umma pwani ya kaskazini. Ujuzi wa kiufundi unahitajika mara kwa mara."
  ),
  loc(
    "Kilimanjaro",
    "Kilimanjaro region, including Moshi, offers work in tourism and mountain services, coffee and agriculture, health, education and banking. Hospitality employers value customer-service experience and language skills.",
    "Mkoa wa Kilimanjaro, pamoja na Moshi, una kazi za utalii, kahawa na kilimo, afya, elimu na benki. Waajiri wa hoteli hupenda uzoefu wa huduma kwa wateja."
  ),
  loc(
    "Remote",
    "Remote jobs for Tanzanian applicants are usually with NGOs, tech companies and international organisations that hire across borders. Check the advert for residency, timezone and internet requirements before applying.",
    "Kazi za mbali kwa waombaji wa Tanzania mara nyingi hutoka NGO, makampuni ya teknolojia na mashirika ya kimataifa. Hakikisha masharti ya makazi na intaneti kabla ya kuomba."
  ),
  loc(
    "Geita",
    "Geita jobs are strongly linked to gold mining and the services around it, plus local government, health and education. Mining roles often require strict safety and medical standards.",
    "Kazi za Geita zinahusiana sana na uchimbaji dhahabu na huduma zake, pamoja na serikali za mitaa, afya na elimu. Kazi za madini zinahitaji viwango vikali vya usalama."
  ),
  loc(
    "Pwani",
    "Pwani (Coast) region, surrounding Dar es Salaam, hires in manufacturing, logistics, agriculture and public services in towns such as Kibaha, Bagamoyo and Mkuranga. Many roles suit candidates who can commute from the city.",
    "Mkoa wa Pwani, unaouzunguka Dar es Salaam, una kazi za viwanda, usafirishaji, kilimo na huduma za umma Kibaha, Bagamoyo na Mkuranga."
  ),
];

// Remaining Tanzanian regions: known taxonomy with a place-specific line,
// so future jobs there get a real page instead of a 404.
const OTHER_REGIONS: Array<[string, string]> = [
  ["Shinyanga", "Shinyanga jobs include mining services, cotton and agriculture, banking and public services in the Lake Zone."],
  ["Tabora", "Tabora jobs span agriculture, tobacco, education, health and regional government services in western Tanzania."],
  ["Kigoma", "Kigoma jobs include lake transport and trade, refugee-support programmes, agriculture and public services on Lake Tanganyika."],
  ["Kagera", "Kagera jobs cover coffee and banana agriculture, cross-border trade, health and education in north-western Tanzania."],
  ["Mara", "Mara jobs include mining near Tarime, fishing, agriculture and public services around Musoma and Lake Victoria."],
  ["Simiyu", "Simiyu jobs span cotton and livestock agriculture, education, health and local government services."],
  ["Singida", "Singida jobs include agriculture, sunflower processing, energy projects and public services in central Tanzania."],
  ["Iringa", "Iringa jobs cover timber and paper, agriculture, tourism gateway services, health and education in the Southern Highlands."],
  ["Njombe", "Njombe jobs include timber, tea and potato agriculture, plus education, health and local government roles."],
  ["Ruvuma", "Ruvuma jobs span agriculture, coal and mining services around Songea, plus public services in the south."],
  ["Rukwa", "Rukwa jobs include agriculture, fishing on Lake Tanganyika, trade and public services around Sumbawanga."],
  ["Katavi", "Katavi jobs cover conservation and tourism, agriculture and public services in western Tanzania."],
  ["Lindi", "Lindi jobs include cashew agriculture, port and coastal trade, health and education in the south-east."],
  ["Mtwara", "Mtwara jobs span the port, gas and energy services, cashew agriculture and public services near the Mozambique border."],
  ["Manyara", "Manyara jobs include tourism around Lake Manyara and Tarangire, agriculture, health and education, centred on Babati."],
  ["Songwe", "Songwe jobs cover cross-border trade at Tunduma, agriculture, transport and public services."],
];

for (const [name, en] of OTHER_REGIONS) {
  LOCATIONS_TAXONOMY.push(
    loc(
      name,
      `${en} Each listing below shows the employer, deadline and official way to apply.`,
      `Kazi za ${name} zinaonyeshwa hapa chini pamoja na mwajiri, tarehe ya mwisho na njia rasmi ya kuomba.`
    )
  );
}

/** Location aliases -> canonical taxonomy name. */
const LOCATION_ALIASES: Record<string, string> = {
  dar: "Dar es Salaam",
  dsm: "Dar es Salaam",
  "dar-es-salaam": "Dar es Salaam",
  "dar es salaam": "Dar es Salaam",
  moshi: "Kilimanjaro",
  unguja: "Zanzibar",
  pemba: "Zanzibar",
  "zanzibar town": "Zanzibar",
  coast: "Pwani",
  "coast region": "Pwani",
  pwani: "Pwani",
  kibaha: "Pwani",
  bagamoyo: "Pwani",
  mkuranga: "Pwani",
  babati: "Manyara",
  songea: "Ruvuma",
  sumbawanga: "Rukwa",
  musoma: "Mara",
  tarime: "Mara",
  tunduma: "Songwe",
  remote: "Remote",
  "work from home": "Remote",
  wfh: "Remote",
};

export function categoryEntryBySlug(slug: string): TaxonomyEntry | null {
  return CATEGORIES_TAXONOMY.find((c) => c.slug === slug) || null;
}

export function locationEntryBySlug(slug: string): TaxonomyEntry | null {
  const direct = LOCATIONS_TAXONOMY.find((l) => l.slug === slug);
  if (direct) return direct;
  const alias = LOCATION_ALIASES[slug] || LOCATION_ALIASES[slug.replace(/-/g, " ")];
  if (alias) return LOCATIONS_TAXONOMY.find((l) => l.name === alias) || null;
  return null;
}

/** Category entry for a raw job category value (known or derived). */
export function categoryEntryForValue(
  value: string | null | undefined
): TaxonomyEntry | null {
  const name = (value || "").trim();
  if (!name) return null;
  const known = CATEGORIES_TAXONOMY.find(
    (c) => c.name.toLowerCase() === name.toLowerCase() || c.slug === slugify(name)
  );
  if (known) return known;
  return cat(
    name,
    `${name} jobs in Tanzania listed on AjiraHub, updated daily from official employer and source adverts. Each vacancy shows the employer, location, deadline and how to apply.`,
    `Kazi za ${name} Tanzania zinazoorodheshwa AjiraHub, zikisasishwa kila siku kutoka matangazo rasmi ya waajiri.`
  );
}

/**
 * Normalise a job's region/location text to a known location entry.
 * Region field wins; otherwise scan the location text for a known
 * region/alias name. Returns null when nothing recognisable is present.
 */
export function locationEntryForJob(
  job: Pick<Job, "region" | "location">
): TaxonomyEntry | null {
  const candidates = [job.region || "", job.location || ""];
  for (const raw of candidates) {
    const text = raw.trim().toLowerCase();
    if (!text) continue;
    const alias = LOCATION_ALIASES[text];
    if (alias) {
      const entry = LOCATIONS_TAXONOMY.find((l) => l.name === alias);
      if (entry) return entry;
    }
    const exact = LOCATIONS_TAXONOMY.find(
      (l) => l.name.toLowerCase() === text || l.slug === slugify(text)
    );
    if (exact) return exact;
  }
  // Free-text location such as "Mwanza / Tanga" or "Dar es Salaam, Tanzania":
  // first known place mentioned wins.
  const haystack = `${job.region || ""} ${job.location || ""}`.toLowerCase();
  let best: { entry: TaxonomyEntry; index: number } | null = null;
  const consider = (entry: TaxonomyEntry, needle: string) => {
    const index = haystack.indexOf(needle);
    if (index >= 0 && (!best || index < best.index)) best = { entry, index };
  };
  for (const entry of LOCATIONS_TAXONOMY) {
    consider(entry, entry.name.toLowerCase());
  }
  for (const [alias, canonical] of Object.entries(LOCATION_ALIASES)) {
    if (alias.length < 4) continue; // avoid "dar"/"dsm" substring false hits
    const entry = LOCATIONS_TAXONOMY.find((l) => l.name === canonical);
    if (entry) consider(entry, alias);
  }
  return best ? (best as { entry: TaxonomyEntry }).entry : null;
}

export interface TaxonomyCount {
  entry: TaxonomyEntry;
  count: number;
  lastModified: Date | null;
}

function tally(
  jobs: Job[],
  entryFor: (job: Job) => TaxonomyEntry | null
): TaxonomyCount[] {
  const map = new Map<string, TaxonomyCount>();
  for (const job of jobs) {
    const entry = entryFor(job);
    if (!entry) continue;
    const when = new Date(job.updated_at || job.posted_at);
    const existing = map.get(entry.slug);
    if (existing) {
      existing.count += 1;
      if (!existing.lastModified || when > existing.lastModified) {
        existing.lastModified = when;
      }
    } else {
      map.set(entry.slug, { entry, count: 1, lastModified: when });
    }
  }
  return [...map.values()].sort((a, b) => b.count - a.count);
}

export function categoryCounts(jobs: Job[]): TaxonomyCount[] {
  return tally(jobs, (job) => categoryEntryForValue(job.category));
}

export function locationCounts(jobs: Job[]): TaxonomyCount[] {
  return tally(jobs, (job) => locationEntryForJob(job));
}

export function jobsInCategory(jobs: Job[], slug: string): Job[] {
  return jobs.filter((job) => categoryEntryForValue(job.category)?.slug === slug);
}

export function jobsInLocation(jobs: Job[], slug: string): Job[] {
  return jobs.filter((job) => locationEntryForJob(job)?.slug === slug);
}
