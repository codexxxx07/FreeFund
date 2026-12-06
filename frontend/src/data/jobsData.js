/**
 * jobsData.js
 * ─────────────────────────────────────────────────────────────────────────────
 * All content for the "Jobs And InternShip" section lives here.
 *
 * OWNER INSTRUCTIONS
 *  - Every card on /jobs is rendered from `jobOpportunities` below. To publish a
 *    real opening, add an object to the array (or edit an existing one) — no
 *    component changes are needed.
 *  - `employmentType` must be either "Full Time" or "Internship".
 *  - `workMode` must be one of "Remote", "Hybrid" or "On-site".
 *  - Set `tieUp: true` when the employer is a confirmed PP Consultancy
 *    corporate tie-up partner so the "Corporate Tie-Up" label appears.
 *  - These are SAMPLE listings. Replace them with verified roles before launch
 *    and never publish a role you cannot confirm.
 */

export const jobCategories = [
  {
    key: "all",
    slug: "",
    label: "All Opportunities",
    summary: "Every live opening — full-time roles, internships and remote work in one list.",
  },
  {
    key: "full-time",
    slug: "full-time",
    label: "Full-Time Positions",
    summary: "Permanent roles with vetted employers and a clear growth path.",
  },
  {
    key: "internships",
    slug: "internships",
    label: "Practical Internships",
    summary: "Hands-on internships with real work, mentoring and a monthly stipend.",
  },
  {
    key: "remote",
    slug: "remote",
    label: "Remote Work",
    summary: "Roles you can do fully from home, with a stable internet connection.",
  },
];

/**
 * Sample opportunity cards. Grouped so each filter shows at least three roles.
 * Replace with real listings — keep one object per opening.
 */
export const jobOpportunities = [
  {
    id: "ft-customer-support-executive",
    employmentType: "Full Time",
    department: "Customer Support",
    title: "Customer Support Executive",
    company: "Northline Services",
    tieUp: false,
    location: "Bangalore, India",
    workMode: "Hybrid",
    pay: "₹25,000 / mo",
    description:
      "Handle inbound customer queries over chat and email, resolve issues on the first contact and keep accurate records in the CRM.",
    skills: ["Communication", "CRM", "Email Support"],
  },
  {
    id: "ft-inside-sales-associate",
    employmentType: "Full Time",
    department: "Sales",
    title: "Inside Sales Associate",
    company: "Kite Retail",
    tieUp: false,
    location: "Gurugram, India",
    workMode: "On-site",
    pay: "₹28,000 / mo",
    description:
      "Work warm leads over calls, understand customer needs and move qualified prospects through the sales pipeline.",
    skills: ["Negotiation", "CRM", "Lead Follow-up"],
  },
  {
    id: "ft-back-office-executive",
    employmentType: "Full Time",
    department: "Operations",
    title: "Back Office Executive",
    company: "Vertex BPO",
    tieUp: false,
    location: "Noida, India",
    workMode: "On-site",
    pay: "₹22,000 / mo",
    description:
      "Maintain daily reports, update trackers and support the operations team with accurate data entry and follow-ups.",
    skills: ["MS Excel", "Data Entry", "Attention to Detail"],
  },
  {
    id: "ft-recruitment-associate",
    employmentType: "Full Time",
    department: "Recruitment",
    title: "Recruitment Associate",
    company: "PP Consultancy",
    tieUp: true,
    location: "Remote, India",
    workMode: "Remote",
    pay: "₹30,000 / mo",
    description:
      "Source candidates, screen resumes and coordinate interviews for our hiring partners across multiple roles.",
    skills: ["Sourcing", "LinkedIn", "Interview Coordination"],
  },
  {
    id: "ft-customer-success-executive",
    employmentType: "Full Time",
    department: "Customer Support",
    title: "Customer Success Executive",
    company: "Harbor Care",
    tieUp: false,
    location: "Pune, India",
    workMode: "Remote",
    pay: "₹26,000 / mo",
    description:
      "Onboard new accounts, answer product questions and keep customers engaged so they renew with confidence.",
    skills: ["Communication", "Onboarding", "CRM"],
  },
  {
    id: "ft-operations-coordinator",
    employmentType: "Full Time",
    department: "Operations",
    title: "Operations Coordinator",
    company: "Signal Ops",
    tieUp: false,
    location: "Hyderabad, India",
    workMode: "Hybrid",
    pay: "₹24,000 / mo",
    description:
      "Plan daily schedules, coordinate between teams and keep the operations calendar running without delays.",
    skills: ["MS Excel", "Scheduling", "Coordination"],
  },
  {
    id: "ft-business-development-executive",
    employmentType: "Full Time",
    department: "Sales",
    title: "Business Development Executive",
    company: "Northline Services",
    tieUp: false,
    location: "Remote, India",
    workMode: "Remote",
    pay: "₹32,000 / mo",
    description:
      "Identify new business opportunities, pitch to decision-makers and build long-term client relationships.",
    skills: ["Sales", "Pitching", "CRM"],
  },
  {
    id: "in-digital-marketing-intern",
    employmentType: "Internship",
    department: "Marketing",
    title: "Digital Marketing Intern",
    company: "Blue Oak",
    tieUp: false,
    location: "Remote, India",
    workMode: "Remote",
    pay: "₹12,000 / mo",
    description:
      "Support live campaigns, draft social copy and learn SEO basics while working with the marketing team.",
    skills: ["SEO", "Content", "Canva"],
  },
  {
    id: "in-recruitment-intern",
    employmentType: "Internship",
    department: "Recruitment",
    title: "HR / Recruitment Intern",
    company: "PP Consultancy",
    tieUp: true,
    location: "Gurugram, India",
    workMode: "On-site",
    pay: "₹10,000 / mo",
    description:
      "Assist the talent team with sourcing, resume screening and interview scheduling from day one.",
    skills: ["Sourcing", "MS Excel", "Communication"],
  },
  {
    id: "in-data-entry-intern",
    employmentType: "Internship",
    department: "Operations",
    title: "Data Entry Intern",
    company: "Vertex BPO",
    tieUp: false,
    location: "Noida, India",
    workMode: "On-site",
    pay: "₹8,000 / mo",
    description:
      "Keep client records clean and up to date, verify entries and learn quality checks on real projects.",
    skills: ["MS Excel", "Typing", "Accuracy"],
  },
  {
    id: "in-content-writing-intern",
    employmentType: "Internship",
    department: "Marketing",
    title: "Content Writing Intern",
    company: "Kite Retail",
    tieUp: false,
    location: "Remote, India",
    workMode: "Remote",
    pay: "₹10,000 / mo",
    description:
      "Write blogs, product descriptions and email copy, with guided edits and feedback every week.",
    skills: ["Writing", "Research", "SEO"],
  },
  {
    id: "in-customer-support-intern",
    employmentType: "Internship",
    department: "Customer Support",
    title: "Customer Support Intern",
    company: "Harbor Care",
    tieUp: false,
    location: "Bangalore, India",
    workMode: "Hybrid",
    pay: "₹9,000 / mo",
    description:
      "Learn customer handling on live tickets, draft replies and escalate issues with clear notes.",
    skills: ["Communication", "CRM", "English"],
  },
];

/** Return the category object for a route slug (falls back to "All"). */
export function getCategoryBySlug(slug) {
  const wanted = (slug || "").toLowerCase();
  return jobCategories.find((category) => category.slug === wanted) || jobCategories[0];
}

/** Filter the opportunity list for a category key ("all" returns everything). */
export function filterJobs(categoryKey) {
  switch (categoryKey) {
    case "full-time":
      return jobOpportunities.filter((job) => job.employmentType === "Full Time");
    case "internships":
      return jobOpportunities.filter((job) => job.employmentType === "Internship");
    case "remote":
      return jobOpportunities.filter((job) => job.workMode === "Remote");
    default:
      return jobOpportunities;
  }
}

/** Count of listings in each category — used for the filter chips. */
export function jobCount(categoryKey) {
  return filterJobs(categoryKey).length;
}
