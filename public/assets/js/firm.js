/* ==========================================================================
   Rahman & Associates — theme content
   All people, matters and testimonials below are fictional and written for
   this demo theme. No real client or case is represented.
   Edit this file to add or change practice areas, lawyers, results, articles
   and FAQs. Every page renders from these arrays.
   ========================================================================== */

/* ---------- Image helpers (assets stay on their CDN, never downloaded) --- */
function unsplash(id, w) {
  return "https://images.unsplash.com/photo-" + id +
    "?auto=format&fit=crop&w=" + (w || 1100) + "&q=80";
}
function pexels(id, w, h) {
  return "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id +
    ".jpeg?auto=compress&cs=tinysrgb&w=" + (w || 800) + "&h=" + (h || 1000) + "&fit=crop";
}

const IMG = {
  justice:    unsplash("1589829545856-d10d557cf95f", 1200),
  library:    unsplash("1505664194779-8beaceb93744", 1200),
  signing:    unsplash("1450101499163-c8848c66ca85", 1200),
  handshake:  unsplash("1521791136064-7986c2920216", 1200),
  books:      unsplash("1521587760476-6c12a4b040da", 1200),
  courthouse: unsplash("1436450412740-6b988f486c6b", 1200),
  gavel:      unsplash("1593115057322-e94b77572f20", 1200),
  meeting:    unsplash("1497366811353-6870744d04b2", 1200)
};

const FIRM = {
  /* ---------- Numbers used by the landing page counters ---------- */
  stats: [
    { value: 28, suffix: "", label: "Years in practice", note: "Chambers founded in 1998" },
    { value: 1450, suffix: "+", label: "Matters handled", note: "Civil, corporate and criminal" },
    { value: 900, suffix: "+", label: "Clients advised", note: "Individuals, families, companies" },
    { value: 6, suffix: "", label: "Advocates on the panel", note: "Dhaka and Chattogram" }
  ],

  /* ---------- Practice areas ---------- */
  practices: [
    {
      id: "family",
      name: "Family & Matrimonial",
      icon: "users",
      image: IMG.library,
      summary: "Divorce, dower, maintenance and custody handled with discretion, and with the children's welfare placed first.",
      overview: [
        "Family matters rarely arrive at a convenient time. Our family practice is built around a small, fixed team so that one advocate follows your file from the first confidential meeting to the final order and any appeal.",
        "We handle mutual and contested divorces under the Muslim Family Laws Ordinance and the Special Marriage Act, dower and maintenance claims, custody and guardianship, and domestic violence protection. Where a negotiated settlement can protect the family better than a contested hearing, we say so early."
      ],
      services: [
        "Mutual and contested divorce",
        "Dower (mahr) and maintenance claims",
        "Child custody and guardianship",
        "Domestic violence protection orders",
        "Succession and inheritance certificates",
        "Mediated family settlements"
      ],
      process: [
        { title: "Confidential intake", text: "A 30-minute chamber or phone meeting to understand the marriage, the assets and what you actually want to achieve." },
        { title: "Document review", text: "Kabinnama, national ID, bank and property papers are reviewed and a document list is prepared for you." },
        { title: "Strategy and filing", text: "We explain the realistic outcomes, the timeline and the cost, then file only what the strategy requires." },
        { title: "Hearing and settlement", text: "Your advocate appears at every date, reports back the same day and keeps mediation open until judgment." }
      ],
      faqs: [
        { q: "Do I have to come to the chamber to start a divorce?", a: "The first consultation can be by phone or video. A mutual divorce eventually needs your signature before the Family Court, but we prepare the papers and explain each step before you attend." },
        { q: "How long does maintenance take?", a: "A contested maintenance case in Dhaka usually runs 12 to 24 months. An interim order can sometimes be obtained within the first few months once the income evidence is ready." },
        { q: "Can we keep the matter out of the family court?", a: "Yes, where both sides agree. A mediated settlement recorded by a notary or the court is often faster, cheaper and less damaging for children." }
      ],
      lawyerIds: ["nusrat", "kamrul", "farhana"]
    },
    {
      id: "land",
      name: "Land & Property",
      icon: "land-plot",
      image: IMG.signing,
      summary: "Title verification, mutation, partition and specific performance — the work that decides whether a purchase is safe.",
      overview: [
        "Most land disputes in Bangladesh begin long before the sale deed is signed. Our property team verifies title, traces the record of rights and reads every mutation entry before we advise a client to pay a taka.",
        "We act for buyers, sellers, banks and heirs in title suits, partition suits, specific performance, cancellation of fraudulent deeds, eviction and registration disputes. We also prepare and vet deeds, power of attorney and development agreements."
      ],
      services: [
        "Title search and due diligence",
        "Sale deed drafting and vetting",
        "Mutation and record correction",
        "Partition and inheritance suits",
        "Specific performance of contracts",
        "Land survey and demarcation disputes"
      ],
      process: [
        { title: "Title search", text: "We pull the CS, SA, RS and BS records, mutation files and any pending litigation from the relevant sub-registry and court." },
        { title: "Risk opinion", text: "You receive a written opinion flagging gaps, encumbrances and the documents needed before payment." },
        { title: "Deed and registration", text: "We draft the deed, attend the sub-registry and verify that the registration receipt matches what was lodged." },
        { title: "Post-registration", text: "Mutation, land development tax and record update are followed through until the file is clean." }
      ],
      faqs: [
        { q: "What does a title search cost?", a: "A standard Dhaka title search with a written opinion starts from ৳25,000 depending on the number of records and the age of the chain of title. We quote in writing after seeing the papers." },
        { q: "Can I buy a flat with a power of attorney?", a: "Only with extreme caution. We check whether the power of attorney is registered, current and limited, and whether the original owner is alive and traceable." },
        { q: "The seller has mutation but no RS record. Is that a problem?", a: "It can be. Mutation is administrative; the RS record and the deed chain must agree. We reconcile the three before advising a purchase." }
      ],
      lawyerIds: ["sadia", "kamrul", "rafiq"]
    },
    {
      id: "company",
      name: "Company & Corporate",
      icon: "briefcase",
      image: IMG.meeting,
      summary: "Incorporation, shareholder agreements, board governance and commercial contracts for growing Bangladeshi businesses.",
      overview: [
        "We act as outside counsel to family groups, tech companies and foreign investors setting up in Bangladesh. The work is practical: clean cap tables, board minutes that survive scrutiny, contracts that allocate risk before a dispute starts.",
        "Our team advises on RJSC incorporation and filings, foreign investment and BIDA permissions, shareholder and joint venture agreements, employment and consultancy contracts, distribution and agency arrangements, and minority shareholder protection."
      ],
      services: [
        "Company incorporation and RJSC filings",
        "Shareholder and joint venture agreements",
        "Board governance and secretarial work",
        "Commercial and employment contracts",
        "Foreign investment and BIDA approvals",
        "Shareholder oppression and winding up"
      ],
      process: [
        { title: "Structure", text: "We map the shareholding, the tax position and the exit before a single form is filed." },
        { title: "Documentation", text: "Articles, agreements and board resolutions are drafted together so the paperwork does not contradict itself." },
        { title: "Filing", text: "RJSC, BIDA, TIN and VAT registration are handled in parallel, with a status sheet you can forward to your bank." },
        { title: "Ongoing counsel", text: "A monthly retainer covers board minutes, filings and contract review so nothing lapses." }
      ],
      faqs: [
        { q: "How long does a private limited company take?", a: "Name clearance usually takes 2 to 4 working days and incorporation a further 5 to 10, assuming clean director documents and a signed bank solvency certificate." },
        { q: "Can a foreigner own 100% of a Bangladeshi company?", a: "In most sectors yes, subject to BIDA permission and sector-specific rules. We confirm the policy position for your sector before you commit capital." },
        { q: "Do you offer a fixed monthly retainer?", a: "Yes. Retainers start from ৳35,000 a month for filings, minutes and contract review, with litigation quoted separately." }
      ],
      lawyerIds: ["tanvir", "kamrul", "farhana"]
    },
    {
      id: "criminal",
      name: "Criminal Defence",
      icon: "gavel",
      image: IMG.gavel,
      summary: "Representation at every stage — remand, bail, trial and appeal — with a clear-eyed view of the evidence.",
      overview: [
        "A criminal allegation moves quickly and the first 72 hours matter. We attend the police station and the Magistrate's Court on the same day where possible, and we tell clients plainly what the record shows rather than what they hope it shows.",
        "The practice covers bail and remand, sessions and tribunal trials, cyber and financial crime allegations, Narcotics and Arms Act matters, and appeals to the High Court Division. We also act in writ petitions where an arrest or detention is unlawful."
      ],
      services: [
        "Bail and remand hearings",
        "Sessions and tribunal trials",
        "Cyber and financial crime defence",
        "Narcotics and Arms Act matters",
        "Criminal appeals and revision",
        "Habeas corpus and writ petitions"
      ],
      process: [
        { title: "Immediate attendance", text: "We go to the station or court first, secure the FIR copy and advise the family before statements are given." },
        { title: "Evidence map", text: "Statements, seizure lists and digital records are indexed so the defence is built on what exists." },
        { title: "Bail strategy", text: "We prepare the bail application with the case diary in hand, not a template." },
        { title: "Trial and appeal", text: "Cross-examination is planned hearing by hearing; appeal grounds are drafted before judgment is delivered." }
      ],
      faqs: [
        { q: "Can you attend the police station at night?", a: "Our duty advocate can attend an urgent station matter after hours. Call the chamber number and the on-call advocate will respond." },
        { q: "Is a certified copy of the FIR available to the family?", a: "Yes. The complainant or an authorised representative can obtain a certified copy from the court or the police station, and we arrange it." },
        { q: "Do you guarantee bail?", a: "No advocate can. What we guarantee is that the application is properly prepared, argued on the record and that you are told honestly what the prospects are." }
      ],
      lawyerIds: ["rafiq", "kamrul", "nusrat"]
    },
    {
      id: "tax",
      name: "Tax & VAT",
      icon: "receipt",
      image: IMG.books,
      summary: "Assessment, appeals and VAT compliance for businesses that would rather settle the record than litigate it.",
      overview: [
        "Tax disputes are usually document disputes. We reconstruct the record, reconcile the returns and advise on the exposure before a notice becomes an assessment.",
        "We represent clients before the Deputy Commissioner of Taxes, the Appellate Tribunal and the High Court Division in income tax and VAT matters, and we handle registration, return filing and withholding compliance on a retainer basis."
      ],
      services: [
        "Income tax assessment and appeals",
        "VAT registration and returns",
        "Withholding tax compliance",
        "Transfer pricing documentation",
        "Tax Tribunal and High Court appeals",
        "Customs and bond matters"
      ],
      process: [
        { title: "Record reconstruction", text: "Returns, ledgers and bank statements are reconciled so the numbers in the reply are defensible." },
        { title: "Exposure note", text: "A short written note sets out the tax, interest and penalty at stake, and the settlement range." },
        { title: "Reply and hearing", text: "We draft the reply, attend the hearing and record every submission in writing." },
        { title: "Appeal", text: "If the order is wrong, the appeal is filed within the statutory window with a focused grounds memo." }
      ],
      faqs: [
        { q: "I received a notice under section 120. What should I do first?", a: "Do not ignore it and do not file a rushed reply. Send us the notice and the last three years of returns; the reply window is usually short but extendable." },
        { q: "Can you handle VAT registration for a new company?", a: "Yes, including the BIN application, the premises documents and the first return cycle." },
        { q: "Do you work with the company's accountant?", a: "Routinely. We prefer to work alongside your accounts team so the tax position matches the books." }
      ],
      lawyerIds: ["tanvir", "kamrul", "sadia"]
    },
    {
      id: "immigration",
      name: "Immigration & Visa",
      icon: "plane",
      image: IMG.courthouse,
      summary: "Work permits, family visas, student files and refusals — prepared to the standard the embassy actually applies.",
      overview: [
        "Immigration files fail on detail: a missing employment letter, an unexplained bank deposit, a sponsor whose documents do not match. We build the file backwards from the decision-maker's checklist.",
        "We assist with work permits and dependent visas, student applications, visitor visas, permanent residence enquiries and refusal reviews. We also advise employers on compliant expatriate hiring and BIDA work permit renewals."
      ],
      services: [
        "Work permit and employment visas",
        "Student visa documentation",
        "Family and dependent visas",
        "Visitor visa files and invitations",
        "Refusal review and re-application",
        "Expatriate compliance for employers"
      ],
      process: [
        { title: "Eligibility check", text: "We assess the route, the sponsor and the timeline before any fee is paid to an embassy." },
        { title: "Document plan", text: "A checklist is issued with exact wording, attestation and translation requirements." },
        { title: "File assembly", text: "We review every page for consistency of dates, names and financial figures." },
        { title: "Submission and follow-up", text: "Appointment booking, biometrics and follow-up are tracked until a decision is issued." }
      ],
      faqs: [
        { q: "Do you guarantee a visa?", a: "No. The decision belongs to the embassy. We guarantee a complete, internally consistent file and honest advice about the prospects." },
        { q: "My visa was refused. Can you help?", a: "Yes. We read the refusal reasons closely and rebuild the file around them, rather than resubmitting the same papers." },
        { q: "Do you assist employers with work permits?", a: "Yes, including BIDA permission, employment contracts and renewal tracking for expatriate staff." }
      ],
      lawyerIds: ["nusrat", "tanvir", "farhana"]
    },
    {
      id: "banking",
      name: "Banking & Finance",
      icon: "landmark",
      image: IMG.handshake,
      summary: "Loan documentation, security perfection and recovery work for lenders and corporate borrowers.",
      overview: [
        "We document secured lending and then defend the position when a facility turns non-performing. The same team drafts the charge and appears in the money loan court.",
        "The practice covers facility agreements, mortgage and hypothecation, personal guarantees, syndicated lending, recovery suits under the Money Loan Court Act, and restructuring and settlement negotiation."
      ],
      services: [
        "Facility and security documentation",
        "Mortgage and charge registration",
        "Loan recovery and money loan suits",
        "Restructuring and one-time settlement",
        "Guarantee and indemnity advice",
        "Regulatory advice to NBFIs"
      ],
      process: [
        { title: "Facility review", text: "We read the term sheet against the security package and flag what cannot be perfected in time." },
        { title: "Security perfection", text: "Mortgage, hypothecation and RJSC charge filings are completed and evidenced." },
        { title: "Disbursement opinion", text: "A conditions-precedent opinion is issued so the lender can release funds with confidence." },
        { title: "Enforcement", text: "If the facility sours, recovery is filed early and settlement is negotiated from a documented position." }
      ],
      faqs: [
        { q: "Can you act for both a bank and a borrower?", a: "Never in the same transaction. We run conflict checks before opening a file and decline where a conflict exists." },
        { q: "How long does a mortgage registration take?", a: "In Dhaka, registration and return of the original deed typically take 7 to 15 working days, depending on the sub-registry." },
        { q: "Do you handle one-time settlement drafting?", a: "Yes, including the settlement agreement, the release of security and the tax treatment of the waiver." }
      ],
      lawyerIds: ["tanvir", "farhana", "sadia"]
    },
    {
      id: "ip",
      name: "Intellectual Property",
      icon: "lightbulb",
      image: IMG.justice,
      summary: "Trademark and copyright registration, licensing and enforcement for brands, studios and manufacturers.",
      overview: [
        "A brand is only as strong as its registration. We clear, file and enforce trademarks in Bangladesh and coordinate filings abroad through correspondents.",
        "The practice covers trademark search and registration, copyright and design filings, licensing and assignment, opposition and rectification, and enforcement through cease-and-desist letters, customs notices and court action."
      ],
      services: [
        "Trademark search and registration",
        "Copyright and design registration",
        "Opposition and rectification",
        "Licensing and assignment drafting",
        "Cease-and-desist and customs notices",
        "Infringement and passing-off suits"
      ],
      process: [
        { title: "Clearance search", text: "We search the register and the market before you print packaging or launch a campaign." },
        { title: "Filing", text: "Applications are filed in the correct classes with a goods and services specification that will survive examination." },
        { title: "Prosecution", text: "Examination replies, hearings and oppositions are handled in-house." },
        { title: "Enforcement", text: "Watch notices, cease-and-desist letters and, where needed, court action protect the registration." }
      ],
      faqs: [
        { q: "How long does a trademark take?", a: "Registration usually takes 18 to 30 months end to end, though the application date protects you from the day of filing." },
        { q: "Do I need a trademark if I have a company name?", a: "Yes. Company registration does not give you exclusive rights in the brand; trademark registration does." },
        { q: "Can you register a logo and a word mark separately?", a: "We usually recommend both, because they are infringed in different ways and are examined separately." }
      ],
      lawyerIds: ["farhana", "tanvir", "sadia"]
    }
  ],

  /* ---------- Lawyers ---------- */
  lawyers: [
    {
      id: "kamrul",
      name: "Kamrul Hasan Chowdhury",
      photo: pexels("15126949", 800, 1000),
      title: "Senior Partner",
      enrolment: "Advocate, Appellate Division · Bar Council No. 3417",
      education: ["LL.B (Hons), University of Dhaka", "LL.M, University of Dhaka", "Barrister-at-Law, Lincoln's Inn"],
      practices: ["land", "company", "tax"],
      languages: ["Bangla", "English"],
      bio: "Kamrul founded the chambers in 1998 after eight years at the Dhaka bar. He leads the property and corporate practices and has appeared in a long run of partition and specific performance matters before the High Court Division."
    },
    {
      id: "tanvir",
      name: "Tanvir Ahmed",
      photo: pexels("20139530", 800, 1000),
      title: "Managing Partner",
      enrolment: "Advocate, High Court Division · Bar Council No. 6128",
      education: ["LL.B (Hons), University of Dhaka", "LL.M, Queen Mary University of London"],
      practices: ["company", "banking", "tax"],
      languages: ["Bangla", "English"],
      bio: "Tanvir advises founders, family groups and lenders on structure, governance and finance documentation. He runs the firm's corporate desk and its regulatory work before RJSC, BIDA and the tax authorities."
    },
    {
      id: "rafiq",
      name: "Rafiqul Islam Bhuiyan",
      photo: pexels("38889892", 800, 1000),
      title: "Partner, Criminal & Land",
      enrolment: "Advocate, High Court Division · Bar Council No. 4890",
      education: ["LL.B (Hons), University of Rajshahi", "LL.M (Criminal Justice), University of Dhaka"],
      practices: ["criminal", "land"],
      languages: ["Bangla", "English", "Hindi"],
      bio: "Rafiq has handled sessions and tribunal trials across Dhaka and Chattogram for nineteen years. He is known for careful cross-examination and for taking on remand and bail work at short notice."
    },
    {
      id: "nusrat",
      name: "Nusrat Jahan",
      photo: pexels("38999836", 800, 1000),
      title: "Partner, Family & Immigration",
      enrolment: "Advocate, High Court Division · Bar Council No. 8742",
      education: ["LL.B (Hons), North South University", "LL.M (Family Law), University of Manchester"],
      practices: ["family", "immigration", "criminal"],
      languages: ["Bangla", "English"],
      bio: "Nusrat leads the family practice with a mediation-first approach and advises families on immigration files and refusal reviews. She sits on a legal aid panel for women's maintenance claims."
    },
    {
      id: "sadia",
      name: "Sadia Rahman",
      photo: pexels("36733397", 800, 1000),
      title: "Senior Associate, Property",
      enrolment: "Advocate, Dhaka Judge Court · Bar Council No. 11904",
      education: ["LL.B (Hons), BRAC University", "Postgraduate Diploma in Land Law, University of Dhaka"],
      practices: ["land", "banking", "tax"],
      languages: ["Bangla", "English"],
      bio: "Sadia runs title searches and registration work for the property desk. Before joining the firm she worked in the land records office, which shows in how she reads a mutation file."
    },
    {
      id: "farhana",
      name: "Farhana Karim",
      photo: pexels("27086922", 800, 1000),
      title: "Associate, IP & Corporate",
      enrolment: "Advocate, Dhaka Judge Court · Bar Council No. 14382",
      education: ["LL.B (Hons), Independent University, Bangladesh", "LL.M (Commercial Law), University of Leeds"],
      practices: ["ip", "company", "banking"],
      languages: ["Bangla", "English", "Arabic"],
      bio: "Farhana handles trademark prosecution and commercial contracts. She drafts licensing and distribution agreements for consumer brands and coordinates the firm's foreign trademark filings."
    }
  ],

  /* ---------- Anonymised case results ---------- */
  results: [
    {
      practice: "land",
      title: "Specific performance of a Gulshan sale agreement",
      summary: "The seller took ৳85 lakh in instalments, then refused to register the flat. We proved payment through bank records and the unregistered agreement.",
      outcome: "Decree obtained",
      forum: "Joint District Judge Court, Dhaka",
      year: "2025"
    },
    {
      practice: "criminal",
      title: "Acquittal in a financial fraud allegation",
      summary: "A supplier was accused of cheating over a ৳1.4 crore letter of credit. The charge sheet relied on unsigned delivery challans that the bank records contradicted.",
      outcome: "Acquittal",
      forum: "Metropolitan Sessions Court, Dhaka",
      year: "2025"
    },
    {
      practice: "family",
      title: "Interim maintenance for two children",
      summary: "The father stopped paying after moving abroad. We traced his employment and remittance records and secured an interim order within four months.",
      outcome: "Interim order",
      forum: "Family Court, Dhaka",
      year: "2024"
    },
    {
      practice: "company",
      title: "Minority shareholder oppression resolved",
      summary: "A 22% shareholder was denied board papers and dividends for three years. A negotiated buy-out followed the filing of an oppression petition.",
      outcome: "Settled",
      forum: "High Court Division",
      year: "2024"
    },
    {
      practice: "banking",
      title: "Injunction against wrongful loan classification",
      summary: "A manufacturing client was classified as a defaulter while a restructuring proposal was pending. The classification was stayed and the facility restructured.",
      outcome: "Injunction granted",
      forum: "Money Loan Court, Dhaka",
      year: "2024"
    },
    {
      practice: "tax",
      title: "VAT assessment reduced by 71%",
      summary: "An assessment relied on estimated sales without reference to the client's VAT returns. The Tribunal accepted the reconciled record and remanded the balance.",
      outcome: "Assessment reduced",
      forum: "VAT Appellate Tribunal",
      year: "2023"
    }
  ],

  /* ---------- Client testimonials (initials only) ---------- */
  testimonials: [
    {
      quote: "They told me at the first meeting that my case was weaker than I thought. Six months later their strategy had turned it around. I would rather have that honesty than a promise.",
      initials: "S. A.",
      detail: "Land dispute · Gulshan",
      matter: "Specific performance"
    },
    {
      quote: "Our company had been treating compliance as paperwork. Tanvir rebuilt the whole file in a month and we cleared the bank's due diligence without a single query.",
      initials: "R. H.",
      detail: "Managing director · Textiles",
      matter: "Corporate retainer"
    },
    {
      quote: "Nusrat Apa never once made me feel like a case number. She explained every hearing in Bangla, told me what it would cost, and kept the children out of the courtroom.",
      initials: "F. K.",
      detail: "Family matter · Mirpur",
      matter: "Custody and maintenance"
    },
    {
      quote: "The chamber answered on a Friday night when my brother was picked up. An advocate was at the station before we were. Whatever the outcome, we were not alone in it.",
      initials: "M. I.",
      detail: "Criminal matter · Motijheel",
      matter: "Bail and trial"
    }
  ],

  /* ---------- Legal insights ---------- */
  insights: [
    {
      id: "land-title-search",
      title: "Before you pay: a five-step title check for any Dhaka flat",
      date: "2026-11-06",
      category: "Land & Property",
      cover: IMG.signing,
      excerpt: "A sale deed is the last document you should read. These are the five records we check before a client releases a single taka.",
      author: "sadia",
      readingTime: 6,
      body: [
        "Most property losses in Dhaka are not caused by fraud on the day of registration. They are caused by a gap in the chain of title that everyone in the room knew about and nobody checked. The deed is simply where the gap becomes expensive.",
        "Start with the chain, not the current owner. Ask for the last three deeds and confirm that each seller in the chain is the buyer in the next. A break in the chain, even a short one, needs a documented explanation: inheritance, court decree, or a registered transfer that was never mutated.",
        "Then read the record of rights. In Dhaka you will usually see CS, SA, RS and BS records. They do not always agree. Mutation is an administrative entry and does not by itself prove ownership, so reconcile the mutation file with the RS and BS entries and with the deed chain before you accept a seller's assurance that 'everything is mutation kora'.",
        "Third, search for litigation. A title suit, partition suit or injunction may be pending against the property or the seller without any notice on the land. We search the court records by plot and by party, not only by the seller's name.",
        "Fourth, check encumbrances. A mortgage in favour of a bank, a lien, or an attachment in execution will travel with the property. The sub-registry search should be recent, ideally within seven days of payment.",
        "Finally, verify the seller. National ID, photograph, specimen signature and, where a power of attorney is involved, the registered instrument and the principal's current status. If the seller is a company, add the board resolution and the RJSC return.",
        "None of this is exotic. It is a week of work. The point is to do it before the bayna, not after, when your only remedy is a specific performance suit that will take years."
      ]
    },
    {
      id: "company-compliance",
      title: "The corporate compliance calendar most Bangladeshi companies ignore",
      date: "2026-10-24",
      category: "Company",
      cover: IMG.meeting,
      excerpt: "Annual returns, board minutes, RJSC filings and tax deadlines — the quiet failures that surface during due diligence.",
      author: "tanvir",
      readingTime: 5,
      body: [
        "When a company is sold, the buyer's lawyer asks for the corporate record. In our experience, more than half of growing Bangladeshi companies cannot produce a complete set within a week. That gap becomes a price adjustment, a warranty or, occasionally, a dead deal.",
        "The core filings under the Companies Act are not complicated. An annual return, audited accounts, changes of directors and registered office, and the share transfer register. Each has a deadline and each leaves a public trace at the RJSC.",
        "Board minutes are the document people skip. A resolution that was never minuted is difficult to rely on later, particularly for related-party transactions, bank facilities and share issuances. If the board approved it, minute it and keep the signed copy with the statutory register.",
        "Then there is the tax side. TIN and VAT registration, monthly VAT returns, withholding statements and the annual income tax return all feed the same set of numbers. Inconsistency between the audited accounts, the VAT returns and the income tax return is the single most common trigger for an assessment.",
        "Our practical advice is unglamorous: keep a one-page compliance calendar, assign one person to own it, and have counsel review the file once a year. It costs far less than reconstructing five years of minutes during a transaction.",
        "One more point on foreign investment. BIDA permission, the bank's encashment certificate and the RJSC return must tell the same story about the share capital. If the money came in as a loan but the register says equity, fix it before the buyer's accountant finds it."
      ]
    },
    {
      id: "inheritance-without-will",
      title: "Inheritance without a will: what actually happens to the family home",
      date: "2026-10-09",
      category: "Family",
      cover: IMG.library,
      excerpt: "Who inherits, who can sell, and why a succession certificate is not the same thing as a partition.",
      author: "nusrat",
      readingTime: 7,
      body: [
        "In Bangladesh, most families do not leave wills. That is not a legal problem in itself; the default rules are clear. It becomes a problem when one heir wants to sell and the others discover they cannot sign alone.",
        "For a Muslim family, the shares are fixed by the Qur'anic rules and vary with the surviving relatives. For a Hindu family, the Dayabhaga and Hindu Women's Rights to Property Act govern, and the position differs depending on the asset and the date of death. For Christians, the Succession Act applies. In every case the first task is a family tree with dates, marriages and deaths documented.",
        "A succession certificate is often the first step. It is a court order recognising who is entitled to the deceased's assets, and it lets banks and the registry deal with the heirs. It does not divide the property. It confirms the entitlement.",
        "Partition is the next step and can be done in two ways. A deed of partition, signed by every heir and registered, is faster and cheaper when the family agrees. A partition suit is used when they do not, or when the shares are disputed. The court can order a physical division or, where the property cannot reasonably be divided, a sale and distribution of the proceeds.",
        "Practical issues decide most of these cases. Is there a surviving spouse with a life interest? Was the property purchased with inherited funds or from the deceased's own earnings? Was there an oral gift (heba) that was never registered? These questions are why we ask for documents before we talk about shares.",
        "The single most useful thing a family can do is prepare the papers while everyone is still speaking. A registered partition deed today is cheaper than a decade of litigation tomorrow, and it protects the family home from being sold to satisfy one heir's impatience."
      ]
    },
    {
      id: "first-72-hours",
      title: "The first 72 hours after an arrest: a family checklist",
      date: "2026-09-27",
      category: "Criminal",
      cover: IMG.gavel,
      excerpt: "What to do, what not to sign, and which details the advocate needs first. Written for the family, not the lawyer.",
      author: "rafiq",
      readingTime: 6,
      body: [
        "When someone is picked up, families lose the first day to panic and rumour. The information that matters is narrow, and collecting it calmly changes the quality of the defence.",
        "First, find out where the person is being held and on what basis. Ask the officer for the name, designation and the station or court. Write down the time of detention. Under the law, a person arrested must be produced before a Magistrate within 24 hours, excluding travel time, and the family is entitled to know where they are.",
        "Second, get the First Information Report. A certified copy can be obtained from the court or the station. Read the sections alleged, the date and time of the incident, and the names of the witnesses. Do not rely on a photograph of a handwritten note passed through a third party.",
        "Third, collect identity and medical documents. National ID, passport, any prescription medicines, and a medical certificate if there are visible injuries. If the person has a medical condition, tell the advocate immediately; it affects both custody and bail.",
        "Fourth, do not sign anything you have not read. This includes blank papers, 'statements', and settlement documents presented at the station. A signature given under pressure is still a signature, and it will appear in the case diary.",
        "Fifth, contact counsel before giving a statement to anyone. The advocate needs the FIR number, the station, the sections, the officer's name and the next court date. With those five details, a bail application can be prepared the same day.",
        "One honest caution. No advocate can promise bail. What a competent advocate can do is secure prompt attendance, place the correct facts before the court, and stop the first week's mistakes from becoming the case's permanent record."
      ]
    },
    {
      id: "vat-record",
      title: "A VAT notice is a records problem before it is a legal problem",
      date: "2026-09-12",
      category: "Tax & VAT",
      cover: IMG.books,
      excerpt: "How to reconstruct a defensible record, and why an estimated assessment usually starts with a mismatch.",
      author: "tanvir",
      readingTime: 5,
      body: [
        "By the time a VAT notice arrives, the assessment officer has usually formed a view. The view is nearly always built from a mismatch: purchases in the ledger that never appear in returns, sales that do not match the bank deposits, or input credit claimed without a valid invoice.",
        "The first job is reconciliation, not argument. Take the audited accounts, the VAT returns, the purchase and sales registers and the bank statements, and put them side by side by month. The differences are the case. Some will be timing, some will be errors, and some will be real exposure. Classify them honestly.",
        "Then gather the primary documents. A valid VAT invoice has a BIN, a description, a quantity and a value. If the input credit rests on a challan with no supplier BIN, it will not survive scrutiny, no matter how genuine the purchase was.",
        "The reply should be short, indexed and numerical. Officers read thousands of pages; a table showing the reconciled position, with page references to the supporting documents, is more persuasive than a long narrative.",
        "If the order still comes out wrong, appeal within the statutory window. The grounds should identify the specific finding that is unsupported, not simply restate the reply. Tribunals are receptive to a precise arithmetic point and impatient with a general plea.",
        "The lesson for the next fiscal year is process, not litigation. A monthly reconciliation, filed with the return, costs a few hours. Reconstructing three years of records under a notice costs a great deal more."
      ]
    },
    {
      id: "immigration-refusal",
      title: "Reading a visa refusal properly before you re-apply",
      date: "2026-08-30",
      category: "Immigration",
      cover: IMG.courthouse,
      excerpt: "A refusal is a document with reasons. Re-applying with the same file is the most expensive mistake applicants make.",
      author: "nusrat",
      readingTime: 4,
      body: [
        "A refusal letter is not a verdict on your life. It is a list of findings, and each finding can be answered with evidence if you read it carefully.",
        "The three most common grounds we see are insufficient funds, weak ties to Bangladesh, and doubts about the purpose of travel. Each requires a different response. Adding more bank balance to a file refused for purpose of travel does nothing.",
        "For a funds refusal, the question is source, not size. A sudden deposit the week before submission is more damaging than a modest balance with a year of salary credits. Provide the salary certificate, the bank statement and the tax return together, and let them agree.",
        "For a ties refusal, show the life you are returning to: employment, property, dependants, a business licence. For a purpose refusal, show the invitation, the conference registration, the hospital appointment or the university offer, and explain the itinerary in one page.",
        "Never submit a document you cannot explain at an interview. Inconsistency between an employment letter and a bank statement is the fastest way to turn a fixable refusal into a longer ban.",
        "Finally, note the timing. Some refusals allow a review or an administrative appeal; others require a fresh application with a cooling-off period. Read the letter for the specific route before paying another fee."
      ]
    },
    {
      id: "choosing-a-lawyer",
      title: "How to choose an advocate (and the questions worth asking)",
      date: "2026-08-14",
      category: "Company",
      cover: IMG.justice,
      excerpt: "Enrolment, case experience, fee structure and communication — a short buyer's guide to legal representation.",
      author: "kamrul",
      readingTime: 5,
      body: [
        "Clients often choose an advocate on the strength of a referral, which is a reasonable start but a poor substitute for a few direct questions.",
        "Ask for the enrolment number and the court in which the advocate is enrolled. Every advocate in Bangladesh is enrolled with the Bangladesh Bar Council and licensed for a particular court. An advocate enrolled for the Dhaka Judge Court cannot appear in the High Court Division without a separate enrolment.",
        "Ask what similar matters the advocate has handled in the last two years, and what the outcomes were. You are looking for pattern and candour, not a guarantee. A lawyer who says every case is winnable is telling you something useful about themselves.",
        "Ask how fees work. A fixed fee for a defined stage, a monthly retainer, or an hourly rate are all normal. What matters is that the scope is written down: what is included, what triggers an extra fee, and who pays the court fees and travel.",
        "Ask who will actually appear. In larger chambers, the partner you meet may not attend every hearing. That is not necessarily bad, but you should know the name of the advocate who will stand up for you.",
        "Ask how you will be updated. A same-day message after each hearing, in language you understand, is worth more than a beautifully drafted plaint you cannot read. Put it in the engagement letter.",
        "And ask what the advocate would do if they were in your position. The answer tells you whether you are being advised or sold to."
      ]
    }
  ],

  /* ---------- Landing-page FAQs ---------- */
  faqs: [
    {
      q: "Is the first consultation free?",
      a: "No. A chamber consultation is ৳2,000 and a phone or video consultation is ৳1,500. The fee covers a focused 30-minute meeting, a preliminary reading of your documents and a short written note on the options. It is adjusted against the professional fee if you instruct us within 30 days."
    },
    {
      q: "What should I bring to a consultation?",
      a: "Bring your national ID, any notice or court paper you have received, the relevant agreement or deed, and a one-page timeline of what happened. If you do not have a document, come anyway and tell us what exists; we will tell you how to obtain it."
    },
    {
      q: "Do you take matters outside Dhaka?",
      a: "Yes. We regularly appear in Chattogram, Sylhet, Cumilla and Narayanganj, and we work with correspondent advocates in other districts. Travel and out-of-station appearance costs are quoted separately and confirmed in writing."
    },
    {
      q: "How are fees calculated?",
      a: "Consultation fees are fixed and shown on this website. For representation, we quote a stage-wise fixed fee after reviewing the papers, and confirm it in an engagement letter. Court fees, stamp duty and travel are always shown separately."
    },
    {
      q: "Will my information stay confidential?",
      a: "Yes. Everything you share with us, in the form or in a consultation, is confidential. This website stores your details only in your own browser, and the consultation request is sent by you from your own WhatsApp."
    }
  ]
};

/* Expose the data to every page script. */
window.FIRM = FIRM;
