/**
 * The firm's services. Source: cfml.in Services page and home page.
 *
 * CFMPL advises on stressed-asset resolution. It does not acquire or resolve
 * assets itself — that is the business of CFM Asset Reconstruction Private
 * Limited, a separate RBI-registered company that CFMPL sponsors.
 */

export type Offering = {
  title: string;
  /** Whether SEBI regulates this activity; shown beside it on the Services page. */
  sebi: boolean;
  body: string;
  role: string;
  points?: readonly string[];
};

export type Practice = {
  /** Also the anchor of the practice's section on the Services page. */
  slug: string;
  name: string;
  /** One-word label shown above the name. */
  tag: string;
  /** One line, used on the home page cards. */
  summary: string;
  /** Who the service is for. */
  forWhom: string;
  intro: string;
  regulated: boolean;
  offerings: readonly Offering[];
};

export const practices: readonly Practice[] = [
  {
    slug: "transaction-advisory",
    tag: "Debt",
    name: "Transaction Advisory",
    summary: "Debt raising, debt syndication and debt restructuring.",
    forWhom: "Large and mid-size Indian companies raising debt or restructuring it.",
    intro:
      "Debt is where the firm began in 1991. We raise loans and other debt from Indian and international banks, NBFCs and financial institutions. We also restructure debt that no longer fits the business.",
    regulated: false,
    offerings: [
      {
        title: "Debt Raising and Syndication",
        sebi: false,
        body: "We work out the right type and structure of debt, then take it to the lenders most likely to provide it.",
        role: "We structure the financing, prepare the lender materials, approach lenders and stay with the company to sanction and disbursal.",
        points: [
          "Project finance, greenfield and brownfield",
          "Wholesale corporate debt and rupee term loans",
          "Working capital finance",
          "Structured credit and structured products",
          "Bridge loans",
          "Corporate bonds",
          "External commercial borrowings (ECBs)",
          "Foreign currency convertible bonds (FCCBs)",
          "Export credit agency (ECA) backed finance",
        ],
      },
      {
        title: "Debt Restructuring",
        sebi: false,
        body: "When debt no longer fits a company's cash flows, the answer is often to change its terms or the balance sheet rather than to borrow more.",
        role: "Adviser to the company on restructuring its debt and balance sheet and on related transactions.",
        points: [
          "Business advisory",
          "Debt restructuring, within and outside the NCLT process",
          "Debt refinancing",
          "Settlements with lenders",
          "Balance-sheet restructuring",
        ],
      },
    ],
  },
  {
    slug: "equity-capital-markets",
    tag: "Equity",
    name: "Equity Capital Markets",
    summary: "IPO and SME IPO advisory, other capital markets transactions, private equity and M&A.",
    forWhom: "Large and mid-size companies, SMEs, entrepreneurs and private equity investors.",
    intro:
      "We take companies to the public markets and raise equity from private investors. Our merchant banking work is carried out under our SEBI Category I registration and we complete our own due diligence before we take on a mandate.",
    regulated: true,
    offerings: [
      {
        title: "IPO Advisory and Merchant Banking",
        sebi: true,
        body: "We advise on public issues and other capital markets transactions and manage them through the regulatory process.",
        role: "Lead manager or book running lead manager on public issues; adviser on other transactions.",
        points: [
          "IPOs and FPOs, including offers for sale",
          "SME IPOs and FPOs",
          "Rights issues",
          "Open offers and takeovers",
          "Qualified institutional placements",
          "Preferential issues",
          "Buybacks",
          "Delisting of equity shares",
          "Substantial acquisitions and takeovers",
          "Public issues of debt securities",
          "Private placements of equity, NCDs and bonds",
          "Non-convertible redeemable preference shares",
          "Valuations, of established companies and start-ups",
          "ESOPs: planning, structuring and certification",
        ],
      },
      {
        title: "Private Equity Advisory",
        sebi: false,
        body: "We bring together companies, large, mid-size and SME, with institutional and individual investors.",
        role: "Adviser across the whole investment: sourcing, assessment, completion and exit.",
        points: [
          "Sourcing opportunities",
          "Assessment",
          "Completing the investment",
          "Planning and completing the exit",
          "Fund structuring",
          "Fund raising for alternative investment funds (AIFs)",
        ],
      },
      {
        title: "Mergers and Acquisitions",
        sebi: false,
        body: "We advise buyers and sellers of companies and businesses and companies entering joint ventures and alliances.",
        role: "Adviser to the buyer or the seller.",
        points: ["Buy-side advisory", "Sell-side advisory", "Special situations", "Joint ventures and alliances"],
      },
    ],
  },
  {
    slug: "stressed-asset-resolution-advisory",
    tag: "Stressed Assets",
    name: "Stressed Asset Resolution Advisory",
    summary: "Advice to companies and lenders on resolving stressed and non-performing loans.",
    forWhom: "Companies with stressed borrowings and the banks and institutions that lent to them.",
    intro:
      "We advise companies and lenders on loans that have become stressed: what the business behind the loan can still support and which resolution serves the lenders, the company and its other stakeholders.",
    regulated: false,
    offerings: [
      {
        title: "Resolution Advisory",
        sebi: false,
        body: "We assess the loan and the business behind it, test whether the business can recover and advise on the resolution.",
        role: "Adviser only. CFMPL does not buy stressed loans; acquiring and resolving them is the business of CFM Asset Reconstruction, a separate company.",
        points: [
          "Assessment of the stressed loan",
          "Review of the business and its prospects",
          "Restructuring of stressed debt",
          "Raising fresh capital",
          "Assignment of non-performing accounts to asset reconstruction companies",
          "Bringing investors to stressed asset acquisitions and one-time settlements",
        ],
      },
    ],
  },
] as const;

/** Former addresses of the practices, now anchors on /services. */
export const movedPracticeSlugs: Record<string, string> = {
  "investment-banking": "equity-capital-markets",
  "corporate-advisory": "transaction-advisory",
  "stressed-asset-resolution-advisory": "stressed-asset-resolution-advisory",
};

/** Disclosure of which activities are, and are not, regulated by SEBI. */
export const regulatoryNote =
  "CFMPL's merchant banking activities (public issues and other capital markets transactions) are carried out under its SEBI Category I registration. Its debt raising and syndication, debt restructuring, private equity advisory and stressed asset resolution advisory activities are not regulated by SEBI or by any other financial sector regulator. SEBI's investor protection mechanisms, including SCORES and SMART ODR, do not apply to disputes arising from them.";

export const sponsorNote =
  "CFMPL is the sponsor of CFM Asset Reconstruction Private Limited, a separate company registered with the Reserve Bank of India as an asset reconstruction company under the SARFAESI Act, 2002. CFM ARC acquires and resolves stressed financial assets; CFMPL does not.";
