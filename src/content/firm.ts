/**
 * Firm-level facts and the firm's history, from cfml.in, the firm's Corporate
 * Profile (July 2026; milestones) and facts confirmed by the firm. Public copy describes the firm as having begun in 1991 ("since
 * 1991"); it does not state an incorporation date.
 */

export const firm = {
  legalName: "Chartered Finance Management Private Limited",
  formerName: "Chartered Finance Management Limited",
  shortName: "CFM",
  tagline: "thoughtful innovation",
  cin: "U99999MH1999PTC122702",
  // From the firm's regulatory notice on cfml.in.
  sebiRegistrationNo: "INM000012052" as string | null,
  sebiCategory: "Category I Merchant Banker",
  /** Value of transactions arranged and executed since 1991 (cfml.in). */
  arranged: "USD 40 bn+",
  foundedYear: 1991,
  url: "https://www.cfml.in",

  phone: { display: "+91 22 4783 6944", href: "tel:+912247836944" },
  // Used for the grievance-contact extensions.
  phoneAlt: { display: "+91 22 2269 6944", href: "tel:+912222696944" },
  email: {
    general: "info@cfml.in",
    careers: "hr@cfml.in",
    compliance: "compliance@cfml.in",
    customerCare: "customer.care@cfml.in",
  },
  hours: [
    { days: "Monday to Friday", time: "10:00 am – 6:30 pm" },
    { days: "Banking Saturdays", time: "10:00 am – 6:30 pm" },
    { days: "Sunday", time: "Closed" },
  ],

  offices: [
    {
      role: "Head Office",
      city: "Mumbai",
      lines: ["2nd Floor, Wakefield House", "Sprott Road, Ballard Estate", "Mumbai 400 038"],
      phone: { display: "+91 22 4783 6944", href: "tel:+912247836944" },
    },
    {
      role: "Office",
      city: "New Delhi",
      lines: ["701, 7th Floor, Bhikaji Cama Bhawan", "Bhikaji Cama Place", "New Delhi 110 066"],
      phone: { display: "+91 11 4606 5800", href: "tel:+911146065800" },
    },
    {
      role: "Office",
      city: "Chennai",
      lines: ["550, 4th Floor, Hall Markk Towers", "TTK Road, Alwarpet", "Chennai 600 018"],
      phone: { display: "+91 44 4203 1545", href: "tel:+914442031545" },
    },
    {
      role: "Office",
      city: "Ahmedabad",
      lines: ["Block No. A/1003, West Gate, near YMCA Club", "SG Highway, Makarba", "Ahmedabad 380 051"],
      phone: { display: "+91 79 6611 8554", href: "tel:+917966118554" },
    },
  ],
  /** Cities with a CFM representative but no office (Corporate Profile, July 2026). */
  representatives: ["Hyderabad", "Bengaluru", "Kolkata", "Pune", "Aurangabad"],

  arc: {
    name: "CFM Asset Reconstruction Private Limited",
    short: "CFM ARC",
    url: "https://www.cfmarc.in/",
    display: "cfmarc.in",
  },
} as const;

/** Home page figures. Each carries its basis; none is rounded up. */
export const metrics = [
  { figure: "1991", unit: "Founded", label: "Advising Indian companies", qualifier: "began operations in Kolkata" },
  { figure: "USD 40", unit: "Billion+", label: "Transactions arranged", qualifier: "arranged and executed over three decades" },
  { figure: "SEBI", unit: "Category I", label: "Merchant banker", qualifier: "registered in 2013" },
  { figure: "4", unit: "Offices", label: "Mumbai, New Delhi, Chennai, Ahmedabad", qualifier: "head office at Ballard Estate, Mumbai" },
] as const;

/**
 * The firm's history, told chronologically.
 */
export const history = [
  "CFM began in 1991 in a small office in Kolkata, arranging loans for companies. Its working rule came from its founder: time is money, so never waste the client's.",
  "Arranging single loans led to syndicating them across banks and institutions and from there to wider financial advisory. The head office moved to Mumbai, offices opened in three more cities, the firm registered with SEBI as a Category I Merchant Banker and it sponsored an asset reconstruction company.",
  "The firm is larger than it was in 1991. The way it works has not changed: we move quickly, we stay with a mandate until it is done and we treat relationships as the foundation of the business.",
] as const;

export const timeline = [
  { year: "1991", event: "CFM begins operations in Kolkata, arranging loans for companies." },
  { year: "1995", event: "Head office moves to Mumbai." },
  { year: "2006", event: "The New Delhi office opens." },
  { year: "2009", event: "The Chennai office opens." },
  { year: "2013", event: "CFM registers with SEBI as a Category I Merchant Banker." },
  { year: "2016", event: "CFM sponsors CFM Asset Reconstruction Private Limited, which receives its RBI licence in August." },
] as const;

/**
 * The founder's message, from cfml.in, edited for clarity without changing
 * its meaning.
 */
export const founderMessage = {
  paragraphs: [
    "Every problem carries an opportunity. That idea has guided CFM since I started it.",
    "I founded the firm with one aim: to be among the very best in Indian finance. We began by arranging loans. Technical knowledge and single-minded effort took CFM from there into loan syndication and then into full financial advisory. Through CFM Asset Reconstruction, which we sponsor, we are also part of India's market for stressed assets.",
    "Our management philosophy is short: time is money, so we do not waste it. We put trust, empathy and innovation first and rely on relationships built over more than three decades to help the companies we advise to grow.",
  ],
  name: "Om Porwal",
  title: "Founder and Director",
} as const;

/** What the firm brings to a mandate, each with the fact behind it. Drawn from cfml.in's "Strengths". */
export const approach = [
  {
    figure: "35",
    unit: "years",
    title: "Relationships built over time",
    body: "Our relationships with banks, institutions and investors go back to 1991. They are a large part of what we bring to a mandate.",
  },
  {
    figure: "USD 40 bn+",
    unit: "arranged",
    title: "Knowledge of the market",
    body: "Three decades of transactions have taught us how lenders and investors assess a proposal, sector by sector.",
  },
  {
    figure: "SEBI",
    unit: "Category I",
    title: "Professional standards",
    body: "A registered merchant banker since 2013, held to SEBI's code of conduct and to transparency in how we work.",
  },
  {
    figure: "Start to close",
    unit: "",
    title: "Staying until the work is done",
    body: "Once we accept a mandate we stay with the client through every stage, from the first meeting to disbursal.",
  },
] as const;

export const clientTypes = [
  "Government undertakings",
  "Large corporates",
  "Mid-size companies",
  "Manufacturers",
  "Banks",
  "SMEs",
] as const;
