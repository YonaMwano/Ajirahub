// Original English career guides for Tanzanian job seekers, written by
// AjiraHub. English-first content supports search visibility and future
// AdSense eligibility (Swahili is not an AdSense-supported language).
// No copied text, no invented statistics, laws or fees: where a process can
// change, guides tell readers to confirm on the official portal/employer.

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideLink {
  label: string;
  href: string;
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  swahiliSummary: string;
  intro: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  links: GuideLink[];
  related: string[];
  datePublished: string;
}

export const GUIDES: Guide[] = [
  {
    slug: "how-to-write-a-cv-in-tanzania",
    title: "How to Write a CV for Jobs in Tanzania",
    description:
      "A practical guide to writing a CV that gets interviews in Tanzania: structure, profile summary, work experience, skills, referees, ATS keywords and mistakes to avoid.",
    swahiliSummary:
      "Mwongozo wa kuandika CV inayovutia waajiri Tanzania: mpangilio, uzoefu, ujuzi na makosa ya kuepuka.",
    intro:
      "Your CV is usually the first thing a Tanzanian employer sees, and for popular vacancies it may be read for less than a minute before a decision is made. A good CV does not need expensive design. It needs to be clear, honest, easy to scan, and matched to the exact job you are applying for. This guide shows you how to structure a CV for jobs in Tanzania, what to put in each section, and the common mistakes that quietly remove good candidates from shortlists.",
    sections: [
      {
        heading: "Start with a clean, simple structure",
        paragraphs: [
          "Use one clear font, generous spacing, and clear headings. Most employers in Tanzania — banks, NGOs, government institutions and private companies — prefer a CV of two to three pages for experienced candidates, and one to two pages if you are a fresh graduate. Longer is not better: a five-page CV full of repeated duties hides your strongest points.",
          "A proven order is: your name and contact details, a short professional summary, work experience (most recent first), education, skills, languages, and referees. Put your phone number and a professional email address at the top, and make sure the number is one you actually answer. Many candidates lose interviews simply because their phone is off or their email inbox is never checked.",
        ],
        bullets: [
          "Full name, town or region, phone number, professional email",
          "Professional summary of three to four lines",
          "Work experience, most recent job first",
          "Education, most recent qualification first",
          "Skills and languages",
          "Referees, or “referees available on request” if space is tight",
        ],
      },
      {
        heading: "Write a professional summary that sells your fit",
        paragraphs: [
          "The summary is a short paragraph at the top that answers one question: why should this employer keep reading? Mention your profession, your years of experience, your strongest skills, and the type of role you want. For example: “Customer service officer with three years of experience in banking in Dar es Salaam, skilled in account opening, cash handling and resolving client queries in English and Swahili.”",
          "Avoid empty phrases such as “hardworking and self-motivated team player” on their own. Every candidate writes that. Replace claims with evidence: numbers, systems you have used, results you achieved, and sectors you understand. Rewrite this summary for each application so it mirrors the job advert.",
        ],
      },
      {
        heading: "Describe experience with achievements, not just duties",
        paragraphs: [
          "For each job, write the job title, employer, location and dates (month and year). Then use short bullet points. Weak bullets copy the job description: “responsible for sales.” Strong bullets show results: “grew monthly sales in assigned shops by introducing a weekly visit schedule and following up unpaid invoices.” You do not need to invent numbers, but where you honestly know them — team size, clients served, reports produced, money handled — include them.",
          "Use action verbs: prepared, supervised, reconciled, trained, delivered, reduced, improved. If you are a fresh graduate, include internships, field attachment, volunteering, university projects and part-time work. Employers understand that graduates have limited experience; what they look for is evidence that you can learn, communicate and take responsibility.",
        ],
      },
      {
        heading: "Match keywords so your CV passes screening",
        paragraphs: [
          "Many large employers and recruitment portals screen CVs with software or with a quick human scan for keywords from the advert. Read the vacancy carefully and, where truthful, use the same words for your skills and experience. If the advert asks for “bank reconciliation”, “data entry”, “field supervision” or “report writing”, those exact phrases should appear in your CV if you have done that work.",
          "This is not about tricking anyone. It is about describing real experience in the language the employer uses. Never add skills, qualifications or employers you do not have: background checks, reference calls and probation periods expose false claims, and being dismissed for dishonesty damages your career far more than missing one job.",
        ],
      },
      {
        heading: "Education, skills, languages and referees",
        paragraphs: [
          "List your highest qualifications first, with the institution and year completed. Include relevant short courses and computer skills, naming the actual tools: Microsoft Excel, Word, QuickBooks, Tally, SPSS, DHIS2 or whichever systems you genuinely know. In Tanzania, stating your English and Swahili ability honestly is useful, especially for customer-facing and field roles.",
          "Referees should be people who have supervised your work or studies and who know you are applying. Give their name, job title, organisation, phone number and email, and inform them before you submit. A referee who is surprised by a call may not help you. Family members and friends are weak referees; a former supervisor, lecturer or internship manager is far stronger.",
        ],
      },
      {
        heading: "Mistakes that remove Tanzanian candidates from shortlists",
        paragraphs: [
          "The most common problems are simple: spelling mistakes, an unprofessional email address, a photo that looks like a party picture, inconsistent dates, and sending the same generic CV to every employer. Another frequent mistake is attaching certificates when the advert asked only for a CV, or forgetting attachments the advert required. Always re-read the application instructions before sending.",
          "Save your CV as a PDF with a clear file name such as “Amina-Juma-CV.pdf”, unless the employer asks for another format. Check that the PDF opens on a phone, because many recruiters first view applications on mobile. Finally, keep one master CV updated, and tailor a copy for each serious application.",
        ],
        bullets: [
          "Sending a CV with another company’s name in the summary",
          "Listing duties with no achievements or evidence",
          "Exaggerating qualifications or dates",
          "Referees who were never informed",
          "A file name like “cv final final2.pdf”",
          "Applying after the deadline and hoping for mercy",
        ],
      },
    ],
    faqs: [
      {
        question: "How long should a CV be in Tanzania?",
        answer:
          "One to two pages for fresh graduates and two to three pages for experienced candidates is a good target. Clarity matters more than length.",
      },
      {
        question: "Should I put my photo on my CV?",
        answer:
          "It is optional unless the advert asks for one. If you include a photo, use a clear, professional head-and-shoulders picture with a plain background.",
      },
      {
        question: "Can AjiraHub help me improve my CV?",
        answer:
          "Yes. AjiraHub offers an optional paid CV service, but applying for jobs is always free and you never need to buy anything to apply.",
      },
    ],
    links: [
      { label: "AjiraHub CV Service", href: "/cv-service" },
      { label: "Browse latest jobs in Tanzania", href: "/" },
      { label: "Jobs in Dar es Salaam", href: "/location/dar-es-salaam" },
    ],
    related: [
      "how-to-write-a-cover-letter-in-tanzania",
      "how-to-write-a-job-application-email",
      "interview-preparation-guide-tanzania",
    ],
    datePublished: "2026-12-25",
  },
  {
    slug: "how-to-write-a-cover-letter-in-tanzania",
    title: "How to Write a Cover Letter That Gets Interviews in Tanzania",
    description:
      "Learn how to write a cover letter for Tanzanian employers: structure, opening, evidence paragraphs, closing, and an original example framework you can adapt.",
    swahiliSummary:
      "Jinsi ya kuandika barua ya maombi ya kazi (cover letter) inayokupatia usaili Tanzania.",
    intro:
      "A cover letter is your chance to explain, in your own words, why you fit a specific job. Many Tanzanian job seekers either skip it when it was requested, or copy a generic template that could be sent to any employer. Both choices weaken an application. A strong cover letter is short — usually one page — specific to the vacancy, and focused on the employer’s needs rather than your life story. This guide walks you through each part.",
    sections: [
      {
        heading: "Before you write: read the advert like an examiner",
        paragraphs: [
          "Highlight the requirements in the job advert: qualifications, years of experience, technical skills, languages, and personal qualities. Your cover letter should answer the most important of these with evidence. If the advert asks for experience in community health, loan recovery, classroom teaching or fleet management, your letter must show where you have done that work.",
          "Also note how the employer wants the letter: some ask for a signed PDF, some for text in an email, and some government and NGO portals have a dedicated upload field. Following instructions exactly is itself a test. A brilliant letter sent in the wrong format may never be opened.",
        ],
      },
      {
        heading: "The opening paragraph: say what you want and why you fit",
        paragraphs: [
          "Address the letter properly. If you know the hiring manager’s name, use it. If not, “Dear Hiring Manager” or “Dear Sir/Madam” is acceptable. In the first two or three sentences, state the exact position, where you saw it, and your strongest reason for applying.",
          "For example: “I am applying for the position of Accounts Assistant advertised on AjiraHub. With two years of experience preparing payment vouchers, reconciling bank statements and filing tax documents for a trading company in Mwanza, I can support your finance team from the first week.” That opening is specific, confident and useful. Compare it with “I humbly beg to apply for any job in your esteemed organisation” — polite, but it tells the employer nothing.",
        ],
      },
      {
        heading: "The middle paragraphs: prove it with evidence",
        paragraphs: [
          "Use one or two short paragraphs to connect your experience to the employer’s requirements. Choose your best two or three examples rather than repeating your whole CV. Describe the situation briefly, what you did, and the result. Numbers help when they are honest: reports delivered on time, clients served, students taught, stock losses reduced, systems introduced.",
          "Show that you understand the organisation. A sentence about its work — for example a bank’s focus on small businesses, an NGO’s programme in a particular region, or a school’s examination results — proves you are applying deliberately, not spraying applications everywhere. Keep it genuine; flattery without knowledge sounds copied.",
        ],
        bullets: [
          "Match each key requirement to a real example",
          "Use numbers and named tools where truthful",
          "Mention English and Swahili ability if the role needs both",
          "Show knowledge of the employer’s work and location",
        ],
      },
      {
        heading: "The closing paragraph: confident and clear",
        paragraphs: [
          "Close by restating your interest, confirming your availability, and inviting the employer to contact you. Mention that your CV and certificates are attached, if they are. Thank the reader for their time without begging. Sign with your full name, phone number and email address.",
          "If the advert asks you to state your expected salary, notice period or current location, answer honestly in the closing or in a short line after your signature. Ignoring a direct question suggests you did not read the advert.",
        ],
      },
      {
        heading: "An original example structure you can adapt",
        paragraphs: [
          "Paragraph one: the position, where you saw it, and your strongest qualification in one sentence. Paragraph two: your most relevant experience, with one concrete achievement. Paragraph three: a second skill the advert demands, plus a sentence showing you understand the organisation. Paragraph four: your interest, availability, attachments, and thanks. That is the whole letter — four focused paragraphs on one page.",
          "Write it in your own voice. Recruiters read hundreds of letters and recognise copied templates instantly, including the same spelling mistakes appearing in application after application. Your own clear English, even if simple, is more convincing than borrowed complicated English you cannot explain in an interview.",
        ],
      },
      {
        heading: "Final checks before sending",
        paragraphs: [
          "Check the employer’s name, the job title, the date, and your contact details. Read the letter aloud once; your ear catches awkward sentences your eye misses. Save as PDF with a clear file name unless instructed otherwise, and keep a copy so you can prepare for the interview by remembering what you promised.",
          "One more warning: never pay anyone to write a letter that guarantees a job. No letter can guarantee employment. Help with editing is fine, but the experience described must be yours and true.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long should a cover letter be?",
        answer:
          "One page, around four paragraphs. Employers are busy; a focused page beats two pages of repetition.",
      },
      {
        question: "Do I need a cover letter if the advert does not ask for one?",
        answer:
          "If the portal or email allows attachments, a short tailored letter rarely hurts. If the advert says CV only, follow that instruction.",
      },
      {
        question: "Can I use the same cover letter for every job?",
        answer:
          "No. Keep a personal structure, but rewrite the position, evidence and organisation details for each application.",
      },
    ],
    links: [
      { label: "AjiraHub CV Service", href: "/cv-service" },
      { label: "How to write a CV in Tanzania", href: "/guides/how-to-write-a-cv-in-tanzania" },
      { label: "Browse latest jobs", href: "/" },
    ],
    related: [
      "how-to-write-a-cv-in-tanzania",
      "how-to-write-a-job-application-email",
      "how-to-avoid-job-scams-in-tanzania",
    ],
    datePublished: "2026-12-25",
  },
  {
    slug: "how-to-apply-for-government-jobs-ajira-portal",
    title: "How to Apply for Government Jobs in Tanzania Through Ajira Portal",
    description:
      "Step-by-step guide to applying for Tanzania government jobs through the official Ajira Portal: account, documents, searching vacancies, deadlines and common errors.",
    swahiliSummary:
      "Hatua za kuomba kazi za serikali Tanzania kupitia Ajira Portal rasmi, nyaraka zinazohitajika na makosa ya kuepuka.",
    intro:
      "Government jobs in Tanzania attract huge numbers of applicants, and most public service vacancies are advertised and applied for through the official Ajira Portal managed for the public service recruitment process. The system is free to use. Problems usually come from rushed applications: wrong documents, incomplete profiles, missed deadlines, or trusting unofficial pages that imitate the portal. This guide explains the safe, correct way to apply. Because portal screens and requirements can change, always confirm details on the official portal itself before submitting.",
    sections: [
      {
        heading: "Use only the official portal",
        paragraphs: [
          "Start from the official Ajira Portal website and be careful with look-alike pages, WhatsApp forwards and social media accounts that promise to “process” your application for a fee. Applying for government jobs is free. No genuine official will ask you to send money by mobile money to be shortlisted, to buy an interview slot, or to pay for a permit letter.",
          "If a vacancy is shared on AjiraHub or elsewhere, treat that as information only. Read the summary, then go to the official portal or the institution’s official announcement to confirm the post, requirements and deadline before you apply.",
        ],
      },
      {
        heading: "Create your account and complete your profile carefully",
        paragraphs: [
          "Register with an email address and phone number you control and check regularly, because shortlist and interview information may be communicated through the portal and your contacts. Fill in your personal details exactly as they appear on your certificates: full names in the correct order, date of birth, and identification details where requested.",
          "Complete every profile section the portal presents — education, professional qualifications, work experience and attachments. An incomplete profile can block an application at the final step, often on the deadline day when the system is busiest. Fill it in once, properly, and keep it updated whenever you gain a new qualification or job.",
        ],
        bullets: [
          "Use an email and phone number you check every day",
          "Names must match your certificates exactly",
          "Complete education and experience sections fully",
          "Keep your password private; never share it with an agent",
        ],
      },
      {
        heading: "Prepare clear documents before you apply",
        paragraphs: [
          "Most applications require scanned copies of academic certificates, transcripts, and sometimes a birth certificate, national identification, professional registration or licence where the profession demands it, and an up-to-date CV. Requirements differ by post, so read the specific vacancy announcement rather than assuming.",
          "Scan documents clearly, in colour where possible, with all corners visible and text readable. Avoid dark phone photos taken at an angle, cut-off edges, or files so large the portal rejects them. Name files clearly, for example “Degree-Certificate.pdf”, and open each file after scanning to confirm it is the right document and not blank.",
        ],
      },
      {
        heading: "Search, read the vacancy, and check you qualify",
        paragraphs: [
          "Search the portal by institution, job title or category, and open the full announcement. Check the minimum education, field of study, experience, professional registration, age or other conditions stated, the duty station, and the closing date and time. Applying for posts you clearly do not qualify for wastes your time and clutters your application history.",
          "Pay attention to whether the post is for a specific institution or region, and whether applicants must be willing to work anywhere in Tanzania. Public service postings can place you far from home; apply with that understanding rather than hoping to negotiate after selection.",
        ],
      },
      {
        heading: "Submit early and confirm your application",
        paragraphs: [
          "Do not wait for the final day. Portals slow down under deadline traffic, internet connections fail, and a missing document discovered at the last hour may be impossible to fix. Submit at least a day or two early where you can, then confirm inside your account that the application shows as submitted for the correct post.",
          "Keep a personal record of every application: institution, post title, date applied and deadline. This helps you prepare if shortlisted and prevents applying twice for the same post. After the deadline, monitor the portal and official institution channels for shortlist announcements instead of relying on rumours.",
        ],
      },
      {
        heading: "Common errors that disqualify good candidates",
        paragraphs: [
          "The most frequent problems are mismatched names between the profile and certificates, uploading the wrong attachment, leaving required sections blank, applying after the deadline, and using someone else’s account or phone number. Another serious error is paying a broker who claims connections inside an institution. Apart from losing money, involvement in corrupt recruitment can end your public service prospects entirely.",
          "If you are shortlisted, prepare your original certificates for verification and arrive early with identification. Interview panels compare originals against what you uploaded; any difference must have an honest explanation.",
        ],
        bullets: [
          "Name differences between profile and certificates",
          "Blurry or wrong attachments",
          "Incomplete profile discovered on deadline day",
          "Paying agents who promise shortlisting",
          "Missing shortlist announcements by not checking the portal",
        ],
      },
    ],
    faqs: [
      {
        question: "Does it cost money to apply through Ajira Portal?",
        answer:
          "No. Applying for government jobs through the official portal is free. Anyone asking for payment to apply or to be shortlisted is scamming you.",
      },
      {
        question: "Can I apply for more than one government post?",
        answer:
          "Generally you may apply for posts you qualify for, but read each announcement for its conditions and avoid duplicate applications for the same post.",
      },
      {
        question: "Where do I confirm deadlines and requirements?",
        answer:
          "On the official Ajira Portal vacancy announcement itself. Summaries elsewhere, including AjiraHub, should always be confirmed there.",
      },
    ],
    links: [
      { label: "Government jobs on AjiraHub", href: "/category/government" },
      { label: "Jobs in Dodoma", href: "/location/dodoma" },
      { label: "How to avoid job scams", href: "/guides/how-to-avoid-job-scams-in-tanzania" },
    ],
    related: [
      "how-to-avoid-job-scams-in-tanzania",
      "interview-preparation-guide-tanzania",
      "how-to-write-a-cv-in-tanzania",
    ],
    datePublished: "2026-12-25",
  },
  {
    slug: "how-to-avoid-job-scams-in-tanzania",
    title: "How to Avoid Job Scams in Tanzania: Never Pay to Apply",
    description:
      "Protect yourself from fake jobs in Tanzania. Learn the red flags of job scams, how to verify an employer, and what to do if someone asks you to pay for a job.",
    swahiliSummary:
      "Jilinde dhidi ya utapeli wa ajira Tanzania: dalili za kazi feki na kwa nini usilipe pesa kuomba kazi.",
    intro:
      "Every week, Tanzanian job seekers lose money to fake recruiters who promise jobs in banks, NGOs, government institutions, hotels, mines and companies abroad. The scams work because they copy real logos, real job titles and real deadlines, then add one deadly detail: a request for payment. This guide teaches you the red flags, a simple verification routine, and what to do when you suspect a scam. The core rule is short enough to memorise: never pay to apply for a job.",
    sections: [
      {
        heading: "The golden rule: genuine employers do not charge applicants",
        paragraphs: [
          "A real employer pays you; you do not pay the employer. Application fees, interview fees, “processing” charges, medical fees paid to a personal number, uniform deposits before any contract, and money for a “permit” or “slot” are classic scam patterns. This applies to government jobs, NGO jobs, bank jobs and jobs abroad alike.",
          "There are legitimate optional services in the job market — for example paying someone to design your CV — but those are never a condition of applying, and no honest service guarantees you a job. The moment payment is linked to being shortlisted, interviewed or employed, walk away.",
        ],
      },
      {
        heading: "Red flags in the advert itself",
        paragraphs: [
          "Fake adverts often promise unusually high salaries for simple work, require almost no qualifications, and pressure you to act immediately. Contact details are a personal mobile number or a free email address instead of an official company domain. The company name may be slightly misspelled, the logo blurry, and the text full of copied fragments from real adverts.",
          "Be especially careful with messages forwarded on WhatsApp and posts in social media groups. A forwarded message has lost its original source, so you cannot tell who wrote it. Treat forwards as rumours until you find the vacancy on the employer’s official website, official social page, or a trusted job board that links to the official application route.",
        ],
        bullets: [
          "Salary far above market for the role and experience",
          "“No qualifications needed” for a professional job",
          "Personal phone number or free email as the only contact",
          "Pressure: “pay today, slots are finishing”",
          "Interview by chat only, with no office or official email",
          "Request for mobile money before any contract",
        ],
      },
      {
        heading: "A five-minute employer verification routine",
        paragraphs: [
          "First, search the company name and look for its official website and physical address. Second, check whether the vacancy appears on that official site or official social media page. Third, compare the application email or portal link in the advert with the official one; scammers often change one letter in a domain. Fourth, call the official number from the website — not the number in the suspicious advert — and ask whether the vacancy is real.",
          "For government posts, confirm on the official Ajira Portal or the institution’s official channels. For NGOs and banks, confirm on their official careers pages. If you cannot verify the job through an official channel, do not send money and be cautious even about sending personal documents, because identity documents can be misused.",
        ],
      },
      {
        heading: "Protect your documents and personal information",
        paragraphs: [
          "Your certificates, national identification, bank details and mobile money PIN are valuable. A genuine application may ask for a CV and copies of certificates through an official portal or email, but it will not ask for your PIN, password, or one-time codes. Never share those with anyone, including someone claiming to be from a bank or a recruitment office.",
          "When sending documents, use official channels only. If an unknown person on WhatsApp asks for scans of all your certificates plus identification before any interview, verify the employer first. Honest recruiters understand caution; scammers rush you precisely so you do not verify.",
        ],
      },
      {
        heading: "Jobs abroad and other high-risk offers",
        paragraphs: [
          "Offers of work abroad deserve extra care because large sums are often requested for visas, tickets and permits. Verify the recruitment agency, insist on written contracts you can read and keep, and confirm details through official channels before paying anything. If an offer sounds too easy — high pay, no experience, departure next week — it is almost certainly not real.",
          "The same caution applies to “work from home” schemes that ask you to pay for registration, stock or training before earning. A job pays wages; a scheme that needs your money first is selling you something, not employing you.",
        ],
      },
      {
        heading: "What to do if you suspect a scam",
        paragraphs: [
          "Stop communicating, do not send more money, and keep screenshots, numbers and payment records. Warn others in the group or page where you saw the advert, without insulting anyone, simply stating that the employer could not be verified and payment was requested. Report the account or post on the platform where it appeared.",
          "If you already paid, report to your mobile money provider and to the police with your records; recovery is not guaranteed, but reporting helps stop the same number being used on others. Then return to verified listings: on AjiraHub every job links to the official employer or source, and applying is always free.",
        ],
      },
    ],
    faqs: [
      {
        question: "An employer asked for a small fee for an interview. Is that normal?",
        answer:
          "No. Genuine employers do not charge for interviews. Treat any such request as a scam and verify through official channels.",
      },
      {
        question: "The advert uses a real company logo. Can it still be fake?",
        answer:
          "Yes. Scammers copy logos and real job titles. Always confirm the vacancy on the company’s official website or careers page.",
      },
      {
        question: "Should I send my certificates to a WhatsApp number?",
        answer:
          "Only after verifying the employer through official channels. Prefer official portals and company email addresses for documents.",
      },
    ],
    links: [
      { label: "Browse verified jobs on AjiraHub", href: "/" },
      { label: "Government jobs guide", href: "/guides/how-to-apply-for-government-jobs-ajira-portal" },
      { label: "About AjiraHub", href: "/about" },
    ],
    related: [
      "how-to-apply-for-government-jobs-ajira-portal",
      "how-to-write-a-job-application-email",
      "internships-and-attachment-in-tanzania",
    ],
    datePublished: "2026-12-25",
  },
  {
    slug: "how-to-apply-for-bank-jobs-in-tanzania",
    title: "How to Apply for Bank Jobs in Tanzania",
    description:
      "How to get a bank job in Tanzania: roles banks hire for, qualifications, graduate programmes, application tips, assessments and interview preparation.",
    swahiliSummary:
      "Jinsi ya kuomba kazi za benki Tanzania: sifa zinazohitajika, programu za wahitimu na maandalizi ya usaili.",
    intro:
      "Bank jobs are among the most sought-after careers in Tanzania, offering structured training, clear promotion paths and work in branches across the country. They are also competitive: a single entry-level vacancy can attract thousands of applications. This guide explains the roles banks hire for, what qualifications and skills matter, how applications and assessments usually work, and how to present yourself as a trustworthy candidate. Always confirm requirements on the bank’s official careers page, because each bank sets its own criteria.",
    sections: [
      {
        heading: "Roles banks hire for",
        paragraphs: [
          "Most new entrants join through branch and customer-facing roles: tellers, customer service officers, relationship officers, sales officers and operations assistants. Behind them sit credit, finance, audit, risk, compliance, human resources, information technology, digital banking and treasury teams. Knowing which family of roles fits your background helps you apply with focus instead of sending the same CV to every vacancy.",
          "Banks also run graduate trainee and internship programmes from time to time, which rotate trainees through departments before placement. These programmes are excellent entry points, but they open for short windows and have strict eligibility rules, so check official careers pages regularly and apply as soon as a programme opens.",
        ],
        bullets: [
          "Branch roles: teller, customer service, relationship officer",
          "Business roles: SME, corporate and retail sales",
          "Control roles: credit, risk, audit, compliance",
          "Support roles: finance, HR, IT, digital banking, operations",
        ],
      },
      {
        heading: "Qualifications and skills that matter",
        paragraphs: [
          "A degree or diploma in banking, finance, accounting, economics, business administration, marketing, law or a related field is commonly requested for officer roles, while some sales and agent-network roles accept lower qualifications with strong experience. Professional progress, such as accounting or banking studies, strengthens an application but rarely replaces relevant experience.",
          "Beyond paper qualifications, banks look for integrity, accuracy with numbers, customer service in English and Swahili, computer literacy, and comfort with targets where the role is commercial. Cash-handling experience, mobile money agency work, microfinance experience or retail sales can all be presented as relevant evidence if you describe them properly.",
        ],
      },
      {
        heading: "How bank applications usually work",
        paragraphs: [
          "Most banks accept applications through their official websites or recruitment portals, sometimes through a stated official email. Create your profile carefully, upload a tailored CV, and answer screening questions honestly, including location preferences and willingness to work in branches outside Dar es Salaam. Flexibility about duty station genuinely improves your chances, because many vacancies arise in regional branches.",
          "Shortlisted candidates may face aptitude tests covering numerical reasoning, verbal reasoning and situational judgement, followed by one or more interviews and reference and background checks. Prepare by practising basic arithmetic under time pressure, reading comprehension, and customer-service scenarios. Never pay anyone who claims they can sell you test questions or guarantee selection; banks treat such conduct as a serious integrity failure.",
        ],
      },
      {
        heading: "Make your CV speak banking language",
        paragraphs: [
          "Translate your experience into banking outcomes: accounts opened, clients served, cash reconciled without shortages, loans followed up, complaints resolved, digital channels promoted. Mention systems you have used and your accuracy record. If you have handled money in any job — shop, agency, school, cooperative — say so clearly, because trust with cash is central to banking.",
          "Keep the CV clean and conservative. Banks value order and attention to detail, so spelling errors, inconsistent dates and careless formatting send exactly the wrong signal. Your email address and phone number must be professional and reachable.",
        ],
      },
      {
        heading: "Interview preparation for bank roles",
        paragraphs: [
          "Expect questions about why you want banking, how you handle a difficult customer, how you would respond to a cash difference, what you know about the bank’s products, and how you meet targets honestly. Research the bank: its customer segments, digital services, branch network and recent news from official sources. Arrive early, dress formally, and carry original certificates and identification.",
          "Integrity questions matter. If a scenario involves a customer offering money to jump a queue, a colleague asking you to approve an irregular transaction, or pressure to hide an error, the correct answer always protects the customer, the bank and the rules — and reports through proper channels. Banks hire people they can trust with other people’s money.",
        ],
      },
      {
        heading: "Build experience while you wait",
        paragraphs: [
          "If you are not yet shortlisted, build evidence: internships, microfinance or SACCO work, mobile money agency supervision, accounting assistant roles, sales jobs with targets, or volunteer treasurer roles where records are kept properly. Short courses in Excel, accounting software or customer service also help, provided you can demonstrate the skill.",
          "Keep applying through official channels and track deadlines. On AjiraHub you can follow current bank vacancies in one place, then apply on the bank’s official route shown on each listing. Applying is always free.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need a banking degree to work in a bank?",
        answer:
          "Not always. Finance, accounting, economics, business and related fields are commonly accepted, and some roles value sales or service experience more than the exact degree title. Check each advert.",
      },
      {
        question: "Are bank graduate programmes worth applying for?",
        answer:
          "Yes, if you meet the eligibility rules. They provide structured training and rotation, but they are competitive and open for short periods.",
      },
      {
        question: "Should I accept a branch posting outside Dar es Salaam?",
        answer:
          "Flexibility improves your chances considerably. Many vacancies are in regional branches, and experience there often accelerates promotion.",
      },
    ],
    links: [
      { label: "Bank jobs in Tanzania", href: "/category/bank" },
      { label: "Accounting jobs", href: "/category/accounting" },
      { label: "Interview preparation guide", href: "/guides/interview-preparation-guide-tanzania" },
    ],
    related: [
      "how-to-write-a-cv-in-tanzania",
      "interview-preparation-guide-tanzania",
      "jobs-in-dar-es-salaam-guide",
    ],
    datePublished: "2026-12-25",
  },
  {
    slug: "how-to-get-ngo-jobs-in-tanzania",
    title: "How to Get NGO Jobs in Tanzania",
    description:
      "A practical guide to NGO and development jobs in Tanzania: programme areas, skills employers want, field experience, applications, and avoiding fake NGO adverts.",
    swahiliSummary:
      "Mwongozo wa kupata kazi za NGO Tanzania: ujuzi unaohitajika, uzoefu wa field na jinsi ya kuomba.",
    intro:
      "Non-governmental organisations and development agencies employ thousands of Tanzanians in health, education, agriculture, water, livelihoods, governance and humanitarian work. NGO jobs offer meaningful work and strong training, but competition is intense and application standards are high. This guide explains what NGO employers look for, how to build relevant experience, and how to write applications that survive screening. Always confirm vacancies on the organisation’s official careers page or official announcement.",
    sections: [
      {
        heading: "Understand the NGO job market",
        paragraphs: [
          "NGO roles fall into programme work — project officers, field officers, community mobilisers, technical specialists — and support work such as finance, administration, human resources, logistics, procurement, monitoring and evaluation, and communications. International NGOs, United Nations agencies, local NGOs and faith-based organisations all hire, with different salary scales, contract lengths and duty stations, many of them outside Dar es Salaam.",
          "Project funding drives hiring. When a donor-funded project starts, many posts open at once in specific regions; when it ends, contracts may not be renewed. Read adverts for contract duration and duty station, and apply where you are genuinely willing to live and work.",
        ],
        bullets: [
          "Programme: project, field, technical and community roles",
          "Support: finance, admin, HR, logistics, procurement",
          "Evidence: monitoring, evaluation, data and reporting roles",
          "Duty stations often in regions, not only Dar es Salaam",
        ],
      },
      {
        heading: "Skills and experience NGOs value",
        paragraphs: [
          "Employers look for a relevant qualification plus practical evidence: fieldwork, community engagement, data collection, report writing, budgeting, stakeholder meetings and work with local government structures. English report writing is essential in most international organisations, and fluent Swahili is a major advantage for community-facing roles. Computer skills — Word, Excel, email, and data tools such as Kobo or ODK where relevant — should be named honestly on your CV.",
          "Safeguarding, accountability to communities, and honest handling of project resources are core values. Applications that show respect for beneficiaries, careful record-keeping and teamwork stand out. If you have volunteered, done attachment with an NGO or district office, or worked on community projects, describe your actual responsibilities and results.",
        ],
      },
      {
        heading: "Build experience before the perfect job appears",
        paragraphs: [
          "Start where you can: volunteering with a local organisation, internships, short-term data collection assignments, community health or education support, and local government attachment. Short assignments teach field discipline — planning visits, writing field reports, handling allowances accountably — and give you referees inside the sector.",
          "Keep a simple portfolio of your work: training reports you wrote, data summaries, photos of activities you organised (with permission), and certificates from short courses. In interviews, concrete examples beat general claims every time.",
        ],
      },
      {
        heading: "Write applications that pass screening",
        paragraphs: [
          "NGO screening is often strict and criteria-based. If the advert requires a degree in a named field, a set number of years of experience, or a specific skill, the screening panel checks exactly that. Tailor your CV to the criteria, use the advert’s language where truthful, and write a cover letter that connects your experience to the project’s goals and location.",
          "Many organisations use online portals with detailed application forms. Complete every field, upload documents in the requested format, and submit before the deadline. Answer questions about salary history, availability and willingness to relocate honestly. Incomplete portal applications are a common reason strong candidates are never seen.",
        ],
      },
      {
        heading: "Interviews and written tests",
        paragraphs: [
          "Expect competency questions: tell us about a time you handled a difficult community meeting, managed a tight budget, collected data under pressure, or resolved a conflict in a team. Prepare examples using a simple structure — situation, your action, the result. Some roles include a written exercise, such as drafting a short report or analysing a small dataset, so practise clear, structured writing.",
          "Research the organisation’s current programmes in Tanzania from official sources, and be ready to explain why you want that specific role and location. Panels can tell the difference between a candidate who wants any NGO job and one who understands the project.",
        ],
      },
      {
        heading: "Avoid fake NGO adverts",
        paragraphs: [
          "NGO names and logos are frequently copied by scammers because the jobs are desirable. Warning signs include application fees, interviews arranged only by chat, free email addresses instead of organisational domains, and requests for mobile money for “training” or “uniforms” before a contract. Genuine NGOs do not charge applicants.",
          "Verify every vacancy on the organisation’s official website or official social page. On AjiraHub, NGO listings link to the official application route, and applying is always free. If a supposed NGO cannot be verified, do not send money or personal documents.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need a master’s degree for NGO jobs?",
        answer:
          "Some specialist and management roles ask for one, but many officer and field roles accept a bachelor’s degree with relevant experience. Read each advert’s criteria.",
      },
      {
        question: "Is volunteering useful for getting NGO work?",
        answer:
          "Yes. Genuine volunteering builds field experience, report-writing evidence and referees, especially when you take real responsibility.",
      },
      {
        question: "Why do NGO applications ask so many questions?",
        answer:
          "Donor-funded organisations must show fair, criteria-based recruitment. Complete forms carefully; screening often happens against those answers.",
      },
    ],
    links: [
      { label: "NGO jobs in Tanzania", href: "/category/ngo" },
      { label: "Health jobs", href: "/category/health" },
      { label: "How to avoid job scams", href: "/guides/how-to-avoid-job-scams-in-tanzania" },
    ],
    related: [
      "how-to-write-a-cover-letter-in-tanzania",
      "interview-preparation-guide-tanzania",
      "internships-and-attachment-in-tanzania",
    ],
    datePublished: "2026-12-25",
  },
  {
    slug: "interview-preparation-guide-tanzania",
    title: "Interview Preparation Guide for Tanzanian Job Seekers",
    description:
      "Prepare for job interviews in Tanzania: researching the employer, common questions, the STAR method, documents to carry, dress, and follow-up.",
    swahiliSummary:
      "Maandalizi ya usaili kwa watafuta kazi Tanzania: maswali ya kawaida, nyaraka na mbinu za kujibu.",
    intro:
      "Getting shortlisted means your papers convinced the employer you might fit. The interview decides whether they believe you in person. Many Tanzanian candidates lose jobs not from lack of ability, but from poor preparation: arriving late, knowing nothing about the organisation, answering in vague generalities, or forgetting original certificates. This guide gives you a practical preparation routine you can use for private companies, banks, NGOs and government interviews.",
    sections: [
      {
        heading: "Research the employer before the day",
        paragraphs: [
          "Visit the organisation’s official website and recent official announcements. Learn what it does, who its customers or beneficiaries are, where it operates, and what the role contributes. Re-read the job advert and your own application so your answers match what you submitted. Prepare two or three thoughtful questions to ask at the end, such as how success in the role is measured or what the team’s current priorities are.",
          "Confirm the interview details: date, time, venue or online link, contact person, and documents requested. Plan your transport with a margin for traffic, especially in Dar es Salaam. If the interview is online, test your connection, camera, microphone and a quiet background the day before, and keep your phone charged with data as a backup.",
        ],
      },
      {
        heading: "Documents to carry",
        paragraphs: [
          "Carry original certificates and copies, your national identification where available, an updated printed CV, and any professional registration or licence relevant to the role. Government and formal sector interviews often verify originals against uploaded copies, so differences in names or dates must be explainable honestly.",
          "Organise documents in a clean folder in the order you may be asked for them. Searching through a bag while a panel waits creates a poor impression. Keep digital copies on your phone as a backup, but do not rely on a phone screen when originals were requested.",
        ],
        bullets: [
          "Original academic certificates and transcripts",
          "Copies of certificates and identification",
          "Printed, updated CV",
          "Professional registration or licence if relevant",
          "A notebook and pen",
        ],
      },
      {
        heading: "Common questions and how to answer them",
        paragraphs: [
          "Expect some version of: tell us about yourself; why do you want this job; what are your strengths and weaknesses; why should we hire you; where do you see yourself in a few years; and what salary do you expect. Prepare short, honest answers. “Tell us about yourself” should be a two-minute professional summary — your background, relevant experience, and why this role — not your full life history.",
          "For weaknesses, choose a real but manageable area and explain what you are doing about it. For salary, research typical ranges for the role where you can, give a reasonable range if pressed, and show flexibility. Never invent qualifications, employers or achievements; panels probe details, and one exposed lie ends the interview.",
        ],
      },
      {
        heading: "Use the STAR method for competency questions",
        paragraphs: [
          "Questions beginning “tell us about a time when…” want evidence. Answer with STAR: the Situation you faced, the Task you were responsible for, the Action you personally took, and the Result. Keep each example to about two minutes and focus on your own contribution rather than what “we” did in general.",
          "Prepare four or five examples in advance covering teamwork, a difficult customer or community member, solving a problem with limited resources, meeting a tight deadline, and handling money or data carefully. The same well-prepared examples can be adapted to many questions across banking, NGO, teaching, health and office roles.",
        ],
      },
      {
        heading: "Dress, body language and communication",
        paragraphs: [
          "Dress formally and neatly unless instructed otherwise: clean, well-fitting clothes, tidy hair, and minimal distractions. Greet the panel respectfully, sit when invited, maintain comfortable eye contact, and listen to the full question before answering. If you do not understand, politely ask for the question to be repeated or clarified — that is better than answering the wrong question.",
          "Answer in the language of the interview. Many Tanzanian panels mix English and Swahili; respond in the language used for each question where you can. Speak clearly and at a measured pace. Confidence is calm and specific; arrogance and begging both weaken your case.",
        ],
      },
      {
        heading: "After the interview",
        paragraphs: [
          "Thank the panel before leaving. If you have the interviewer’s official email, a short thank-you message the same day is professional. Then wait patiently; recruitment, especially in government and large organisations, can take weeks. Keep applying for other roles meanwhile rather than pausing your search for one result.",
          "Write down the questions you were asked and how you answered while they are fresh. Whether you get the job or not, that record makes your next interview stronger. And remember: a genuine employer will never ask you to pay for the job after the interview. Such a request means a scam, however convincing the “interview” felt.",
        ],
      },
    ],
    faqs: [
      {
        question: "How early should I arrive for an interview?",
        answer:
          "Aim to arrive 20 to 30 minutes early, allowing for traffic and security checks. Arriving late without communication damages your chances.",
      },
      {
        question: "What if I do not know the answer to a technical question?",
        answer:
          "Be honest, explain how you would find out or approach the problem, and relate it to what you do know. Guessing confidently is worse than honest reasoning.",
      },
      {
        question: "Should I ask about salary in the first interview?",
        answer:
          "Usually let the employer raise it. If asked your expectation, give a researched, reasonable range and show flexibility.",
      },
    ],
    links: [
      { label: "Browse latest jobs", href: "/" },
      { label: "How to write a CV", href: "/guides/how-to-write-a-cv-in-tanzania" },
      { label: "Bank jobs guide", href: "/guides/how-to-apply-for-bank-jobs-in-tanzania" },
    ],
    related: [
      "how-to-write-a-cv-in-tanzania",
      "how-to-apply-for-bank-jobs-in-tanzania",
      "how-to-get-ngo-jobs-in-tanzania",
    ],
    datePublished: "2026-12-25",
  },
  {
    slug: "how-to-write-a-job-application-email",
    title: "How to Write a Job Application Email",
    description:
      "Write a professional job application email that gets opened: subject line, greeting, short body, attachments, file names, and an original template to adapt.",
    swahiliSummary:
      "Jinsi ya kuandika barua pepe ya kuomba kazi: kichwa cha habari, mwili wa barua na viambatisho.",
    intro:
      "Many Tanzanian employers still receive applications by email, and the email itself is part of your test. A blank message with an unnamed attachment, sent from an unprofessional address with the subject “job”, tells the recruiter you are careless before they open your CV. A clear application email takes five minutes and immediately separates you from most applicants. This guide shows you exactly what to write, with an original template you can adapt.",
    sections: [
      {
        heading: "Use a professional email address and name",
        paragraphs: [
          "Your email address should contain your real name, for example a combination of your first and last name at a common provider. Nicknames, jokes and random numbers look unserious for banking, NGO, government and corporate roles. Set your display name to your full name so the recruiter sees who sent the message before opening it.",
          "Check that inbox daily after applying, including the spam folder, because interview invitations sometimes land there. Reply promptly and politely to any employer message, even if only to confirm attendance.",
        ],
      },
      {
        heading: "Write a subject line the recruiter can file",
        paragraphs: [
          "Follow the advert’s instruction if it specifies a subject format; many employers filter applications by subject, and ignoring the format can remove you automatically. If no format is given, use the job title and your name: “Application for Accounts Assistant – Amina Juma”. If the advert includes a reference number, include it exactly.",
          "Avoid subjects like “CV”, “job application please”, or forwarding chains with “Fwd: Fwd:”. The recruiter may be sorting hundreds of emails; a clear subject helps yours be found when shortlisting begins.",
        ],
      },
      {
        heading: "Keep the body short, complete and polite",
        paragraphs: [
          "Greet the reader properly, state the position and where you saw it, summarise your fit in two or three sentences, list your attachments, and close with your full name and phone number. The email body is not the place to paste your entire CV unless the advert asks for that.",
          "Write in clear English unless the advert is in Swahili and invites Swahili applications. Check spelling, especially the company name and job title. Sending an email addressed to the wrong organisation is a common and fatal copy-paste error.",
        ],
        bullets: [
          "Greeting and exact job title",
          "Where you saw the vacancy",
          "Two or three sentences of relevant evidence",
          "List of attached documents",
          "Full name, phone number, location",
        ],
      },
      {
        heading: "An original template you can adapt",
        paragraphs: [
          "Subject: Application for [Job Title] – [Your Full Name]. Body: “Dear Hiring Manager, I am applying for the position of [job title] advertised on [source]. I have [number] years of experience in [relevant work], including [one or two concrete achievements or skills matching the advert]. I am based in [town] and available to start [immediately / after notice]. Attached are my CV, cover letter and copies of my certificates for your consideration. Thank you for your time. Kind regards, [full name], [phone number].”",
          "Adapt every bracket honestly. If the advert asked for specific documents or information — expected salary, current location, professional registration — include them in the body or attachments exactly as requested.",
        ],
      },
      {
        heading: "Attachments: format, names and size",
        paragraphs: [
          "Send PDF files unless another format is requested, because PDFs look the same on every device. Name files clearly: “Amina-Juma-CV.pdf”, “Amina-Juma-Cover-Letter.pdf”, “Amina-Juma-Certificates.pdf”. Combine certificates into one PDF where possible instead of attaching fifteen separate photos.",
          "Keep total attachment size reasonable so the email is not rejected; clear scans do not need to be enormous. Before sending, open each attachment from the draft to confirm it is the correct, readable document — applicants regularly attach the wrong file or an empty scan.",
        ],
      },
      {
        heading: "Send once, then follow up professionally",
        paragraphs: [
          "Send the application once, before the deadline, to the exact address in the advert. Do not copy the same application to every email address you can find at the company, and do not resend daily asking for feedback. If no response comes after a reasonable period and the advert gave a contact, one polite follow-up email is acceptable.",
          "Finally, protect yourself: apply only to official company email addresses you have verified. If an “employer” replies asking for money, your PIN, or payment for an interview, it is a scam. Genuine recruitment never charges the applicant.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I paste my CV into the email body?",
        answer:
          "Only if the advert asks for that. Normally attach the CV as a clearly named PDF and keep the email body short.",
      },
      {
        question: "What if the advert gives a subject-line format?",
        answer:
          "Use it exactly, including any reference number. Employers often filter and sort applications by subject.",
      },
      {
        question: "Can I apply from my phone?",
        answer:
          "Yes, if attachments are correct and readable. Prepare documents in advance, check them on the phone, and keep copies in your sent folder.",
      },
    ],
    links: [
      { label: "Cover letter guide", href: "/guides/how-to-write-a-cover-letter-in-tanzania" },
      { label: "CV guide", href: "/guides/how-to-write-a-cv-in-tanzania" },
      { label: "Browse latest jobs", href: "/" },
    ],
    related: [
      "how-to-write-a-cover-letter-in-tanzania",
      "how-to-write-a-cv-in-tanzania",
      "how-to-avoid-job-scams-in-tanzania",
    ],
    datePublished: "2026-12-25",
  },
  {
    slug: "internships-and-attachment-in-tanzania",
    title: "Internships and Attachment in Tanzania: How Students Can Apply",
    description:
      "How Tanzanian students and graduates can find internships and field attachment: where to look, application letters, timing, and turning attachment into a job.",
    swahiliSummary:
      "Jinsi wanafunzi Tanzania wanavyoweza kupata nafasi za mafunzo kwa vitendo (attachment/internship) na kuomba.",
    intro:
      "Field attachment and internships are often a student’s first real contact with the working world in Tanzania, and for many graduates they become the bridge to a first job. Yet many students start searching at the last minute, send vague letters, or wait for the university to place them. This guide explains where internships are found, how to apply professionally, and how to behave during attachment so supervisors remember you when vacancies open.",
    sections: [
      {
        heading: "Know the difference: attachment, internship and volunteering",
        paragraphs: [
          "Field attachment is usually a required part of a university or college programme, completed for a set period and assessed through reports and supervisor evaluations. Internships may be offered by employers to students or recent graduates outside a formal course requirement, sometimes with a stipend and sometimes without. Volunteering is unpaid service that builds experience and references, common in NGOs and community organisations.",
          "In all three cases, clarify expectations before starting: duration, working hours, supervisor, tasks, whether any allowance is paid, and what documents the organisation needs from your institution. Clear expectations prevent disappointment and misunderstandings.",
        ],
      },
      {
        heading: "Where to look for opportunities",
        paragraphs: [
          "Start with your institution’s field placement office and lecturers, who often have relationships with host organisations. Then approach employers directly: banks, NGOs, hospitals, schools, local government offices, media houses, hotels, law firms, accounting firms and companies in your field. Many hosts accept attachment students even when they have not advertised, provided you apply early and professionally.",
          "Watch job boards and official organisation pages for advertised internship programmes, especially from banks, large NGOs, agencies and corporate companies. These programmes have deadlines and eligibility rules, so apply as soon as they open. On AjiraHub, check listings regularly and apply through the official route shown.",
        ],
        bullets: [
          "University or college placement office and lecturers",
          "Direct applications to employers in your field",
          "Advertised bank, NGO and corporate internship programmes",
          "Local government offices and public institutions",
          "Professional associations and alumni networks",
        ],
      },
      {
        heading: "Apply early with a proper letter",
        paragraphs: [
          "Begin searching at least two to three months before your attachment period where possible. Popular hosts fill places early, and institutions need time to issue introduction letters. Your application should include a short letter stating your course, institution, attachment period, areas you want to learn, and what you can contribute, plus your CV and the institution’s introduction letter when available.",
          "Address the letter to a specific office or officer where you can find the correct title, deliver it neatly or send it to an official email, and follow up politely after a reasonable time. A student who follows up professionally is already demonstrating workplace behaviour.",
        ],
      },
      {
        heading: "Choose a host that will actually train you",
        paragraphs: [
          "A famous name is less important than real learning. Ask what departments you will rotate through, who will supervise you, and whether previous students received meaningful tasks. A smaller organisation that lets you prepare reports, serve clients and attend meetings may teach you more than a large one where you only photocopy.",
          "Consider location and living costs honestly. Attachment in Dar es Salaam may offer more organisations but higher transport and accommodation costs. A placement in your home region can reduce expenses and build local professional networks. There is no shame in choosing the option you can sustain for the full period.",
        ],
      },
      {
        heading: "During attachment: behave like a future employee",
        paragraphs: [
          "Arrive on time, dress appropriately, greet people respectfully, and ask questions when you do not understand. Keep a daily logbook of tasks and lessons; it becomes the raw material for your field report and, later, for CV bullet points and interview examples. Volunteer for tasks, finish what you start, and protect confidential information you encounter.",
          "Build relationships with your supervisor and colleagues. Ask for feedback midway and act on it. Many first jobs in Tanzania come through supervisors who watched a student work well for eight weeks and remembered them when a vacancy or short-term assignment appeared.",
        ],
      },
      {
        heading: "Turn attachment into opportunity — and stay safe",
        paragraphs: [
          "Before finishing, thank your supervisor in writing, confirm whether they are willing to be your referee, and keep copies of reports or work samples you produced, with permission where needed. Update your CV immediately with concrete duties and achievements from the placement.",
          "Stay safe while searching: genuine hosts do not charge students for attachment places. If someone demands payment for a placement letter, an internship slot or a “connection” inside an organisation, treat it as a scam and verify through the organisation’s official channels. Your university placement office can also help you confirm a host.",
        ],
      },
    ],
    faqs: [
      {
        question: "When should I start looking for attachment?",
        answer:
          "Two to three months before the placement period if possible. Popular hosts fill early and introduction letters take time.",
      },
      {
        question: "Do internships in Tanzania pay?",
        answer:
          "Some pay a stipend or allowance and others do not. Confirm before accepting so you can plan transport and living costs honestly.",
      },
      {
        question: "Should I pay for an attachment placement?",
        answer:
          "No. Genuine hosts do not charge students for placement. Payment demands are a scam warning sign.",
      },
    ],
    links: [
      { label: "Browse latest jobs and internships", href: "/" },
      { label: "NGO jobs guide", href: "/guides/how-to-get-ngo-jobs-in-tanzania" },
      { label: "How to avoid job scams", href: "/guides/how-to-avoid-job-scams-in-tanzania" },
    ],
    related: [
      "how-to-get-ngo-jobs-in-tanzania",
      "how-to-write-a-cv-in-tanzania",
      "interview-preparation-guide-tanzania",
    ],
    datePublished: "2026-12-25",
  },
  {
    slug: "jobs-in-dar-es-salaam-guide",
    title: "Jobs in Dar es Salaam: Where to Look and How to Stand Out",
    description:
      "A guide to finding jobs in Dar es Salaam, Tanzania: main hiring sectors, where vacancies are advertised, application strategy, transport and cost planning.",
    swahiliSummary:
      "Mwongozo wa kutafuta kazi Dar es Salaam: sekta zinazoajiri, wapi matangazo hutoka na jinsi ya kujitofautisha.",
    intro:
      "Dar es Salaam is Tanzania’s commercial capital and its largest job market. Banks, telecoms, ports and logistics, manufacturing, hotels, hospitals, schools, NGOs and thousands of small businesses hire here every month. That opportunity comes with fierce competition and high living costs, so a focused strategy matters. This guide shows where Dar es Salaam jobs are advertised, which sectors hire most, and how to stand out without falling for scams.",
    sections: [
      {
        heading: "Sectors that hire in Dar es Salaam",
        paragraphs: [
          "Finance is a major employer: bank headquarters and branches, insurance, microfinance and mobile money operations. Trade and logistics around the port employ clearing, warehousing, transport and sales staff. Manufacturing and fast-moving consumer goods companies hire production, quality, sales and distribution teams. Hospitality, private hospitals and schools, construction, media and professional services all recruit regularly.",
          "Small and medium businesses — shops, restaurants, salons, workshops, clinics, private schools and service companies — employ enormous numbers of people, often through walk-in applications, referrals and social media rather than formal portals. A complete job search covers both the formal and informal hiring channels.",
        ],
        bullets: [
          "Banking, insurance, microfinance and mobile money",
          "Port, clearing, logistics, transport and warehousing",
          "Manufacturing, sales and distribution",
          "Hotels, restaurants, hospitals and private schools",
          "NGOs, agencies and professional services",
          "Small businesses hiring through referrals and walk-ins",
        ],
      },
      {
        heading: "Where vacancies are advertised",
        paragraphs: [
          "Formal employers advertise on official careers pages, recruitment portals and trusted job boards. On AjiraHub you can browse current Dar es Salaam listings in one place, each linking to the official application route. Check daily, because good vacancies close quickly and some employers shortlist before the deadline when applications are many.",
          "For small businesses, prepare printed CVs and visit suitable employers in person during quiet hours, dressed neatly and ready to introduce yourself in one minute. Ask politely whether they are hiring or accept CVs for future openings. Referrals from people who know your work remain powerful, so tell trusted contacts exactly what work you are looking for.",
        ],
      },
      {
        heading: "Stand out in a crowded market",
        paragraphs: [
          "Tailor every serious application. Dar es Salaam recruiters quickly discard generic CVs that could belong to anyone. Show measurable experience, name the systems and tools you know, and state your location and availability clearly. Being able to start immediately and reach the workplace reliably is a genuine advantage in a city with long commutes.",
          "Build skills employers repeatedly request: customer service, sales, computer literacy, accounting software, driving with a clean record, English communication, and digital marketing basics. Short, practical courses help only when you can demonstrate the skill, so practise and keep evidence of your work.",
        ],
      },
      {
        heading: "Plan transport, location and living costs",
        paragraphs: [
          "Dar es Salaam is large, and a job across the city can consume hours and a serious share of a modest salary in daladala or bajaji fares. Before accepting, calculate the real commute from where you live or can afford to rent. Employers also care: candidates who live impossibly far from the workplace often resign within months.",
          "If you are moving to Dar es Salaam for work, secure the job and understand the salary before relocating where possible, and budget carefully for rent deposits, transport and food during the first month. Many newcomers struggle not from lack of work but from underestimating city costs.",
        ],
      },
      {
        heading: "Apply safely in the city",
        paragraphs: [
          "Busy job markets attract scammers. Fake agents around bus stands, social media pages copying real companies, and “recruiters” demanding registration fees all target newcomers. Verify every employer through official channels, meet only at genuine business premises during working hours, and never pay for a job, interview or uniform before a written contract.",
          "Keep your documents safe and share copies only through verified application routes. A genuine employer will understand verification; a scammer will pressure you to decide and pay immediately.",
        ],
      },
      {
        heading: "A weekly routine that works",
        paragraphs: [
          "Treat job searching like a job. Each morning, check new Dar es Salaam listings and apply the same day to roles you qualify for. Keep a simple record of applications, deadlines and responses. Spend part of each week improving one skill, visiting suitable small employers, and following up politely on earlier applications.",
          "Consistency beats intensity. Ten tailored applications a week, sustained for two months, will usually outperform one desperate weekend of a hundred copied applications. Stay honest, stay visible, and keep your phone reachable — in Dar es Salaam, the call for tomorrow’s interview often comes today.",
        ],
      },
    ],
    faqs: [
      {
        question: "Where can I find current jobs in Dar es Salaam?",
        answer:
          "Browse the Dar es Salaam listings on AjiraHub, check official employer careers pages, and visit suitable small businesses with a printed CV.",
      },
      {
        question: "Should I move to Dar es Salaam before finding a job?",
        answer:
          "If possible, secure work first or budget carefully. Rent, transport and food costs are high, and job searches can take longer than expected.",
      },
      {
        question: "How do I avoid job scams in Dar es Salaam?",
        answer:
          "Verify employers through official channels, meet at real business premises, and never pay for a job or interview.",
      },
    ],
    links: [
      { label: "Jobs in Dar es Salaam", href: "/location/dar-es-salaam" },
      { label: "Bank jobs", href: "/category/bank" },
      { label: "How to avoid job scams", href: "/guides/how-to-avoid-job-scams-in-tanzania" },
    ],
    related: [
      "how-to-write-a-cv-in-tanzania",
      "how-to-avoid-job-scams-in-tanzania",
      "how-to-apply-for-bank-jobs-in-tanzania",
    ],
    datePublished: "2026-12-25",
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

export function guideWordCount(guide: Guide): number {
  const text = [
    guide.intro,
    ...guide.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets || []),
    ]),
    ...guide.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}
