// Sample workspace data used to demonstrate the MVP workflows before a
// mailbox is connected (Phase 2 replaces this with real ingestion).

export type AiStatus = "classified" | "drafted" | "in_review" | "escalated" | "sent";
export type Risk = "low" | "medium" | "high";

export interface DemoEmail {
  id: string;
  from: string;
  fromEmail: string;
  subject: string;
  preview: string;
  body: string;
  receivedAt: string;
  mailbox: string;
  status: AiStatus;
  intent: string;
  urgency: "low" | "normal" | "high";
  risk: Risk;
  category: string;
  confidence: number;
}

export interface DemoDraft {
  emailId: string;
  body: string;
  confidence: number;
  rationale: string;
  citedKnowledge: string[];
}

export const demoEmails: DemoEmail[] = [
  {
    id: "e1",
    from: "Katrin Meyer",
    fromEmail: "k.meyer@nordwind.de",
    subject: "Question about invoice #2024-118",
    preview: "Hi, we received invoice #2024-118 but the PO number seems to be missing…",
    body: "Hi,\n\nWe received invoice #2024-118 but the PO number seems to be missing. Could you resend it with PO-4471 referenced? Our accounting team can't process it otherwise.\n\nThanks,\nKatrin Meyer\nNordwind GmbH",
    receivedAt: "09:14",
    mailbox: "billing@",
    status: "in_review",
    intent: "Invoice correction",
    urgency: "normal",
    risk: "low",
    category: "Billing",
    confidence: 92,
  },
  {
    id: "e2",
    from: "Thomas Janssen",
    fromEmail: "t.janssen@brouwerij-zuid.be",
    subject: "Move Thursday's appointment?",
    preview: "Would it be possible to move our Thursday 10:00 maintenance visit to the afternoon…",
    body: "Hello,\n\nWould it be possible to move our Thursday 10:00 maintenance visit to the afternoon? Anything after 14:00 works for us.\n\nBest,\nThomas Janssen",
    receivedAt: "08:52",
    mailbox: "info@",
    status: "in_review",
    intent: "Appointment change",
    urgency: "normal",
    risk: "low",
    category: "Scheduling",
    confidence: 87,
  },
  {
    id: "e3",
    from: "Pauline Dubois",
    fromEmail: "p.dubois@atelier-lyon.fr",
    subject: "Quote for quarterly deep clean",
    preview: "We're expanding to a second floor and would like an updated quote for quarterly…",
    body: "Bonjour,\n\nWe're expanding to a second floor (approx. 240m²) and would like an updated quote for quarterly deep cleaning, ideally starting next month.\n\nMerci,\nPauline Dubois",
    receivedAt: "08:31",
    mailbox: "info@",
    status: "in_review",
    intent: "Quote request",
    urgency: "normal",
    risk: "low",
    category: "Sales",
    confidence: 74,
  },
  {
    id: "e4",
    from: "Marco Rinaldi",
    fromEmail: "m.rinaldi@studio-rm.it",
    subject: "Completely unacceptable service last week!!",
    preview: "This is the third time your team has shown up late. I am seriously considering…",
    body: "This is the third time your team has shown up late. I am seriously considering terminating our contract. I want a refund for last week's visit and a call from a manager today.\n\nMarco Rinaldi",
    receivedAt: "08:05",
    mailbox: "support@",
    status: "escalated",
    intent: "Complaint",
    urgency: "high",
    risk: "high",
    category: "Support",
    confidence: 96,
  },
  {
    id: "e5",
    from: "Sofia Almeida",
    fromEmail: "s.almeida@quinta-verde.pt",
    subject: "Contract renewal terms",
    preview: "Our current agreement expires at the end of the month. Before renewing, we'd like to…",
    body: "Dear team,\n\nOur current agreement expires at the end of the month. Before renewing, we'd like to renegotiate the liability clause in section 7 and the notice period.\n\nRegards,\nSofia Almeida",
    receivedAt: "Yesterday",
    mailbox: "info@",
    status: "escalated",
    intent: "Contract negotiation",
    urgency: "normal",
    risk: "high",
    category: "Legal",
    confidence: 91,
  },
  {
    id: "e6",
    from: "Jan Kowalski",
    fromEmail: "j.kowalski@biuro-jk.pl",
    subject: "What are your opening hours in August?",
    preview: "Quick question — will your office be reachable during the August holiday period…",
    body: "Hi,\n\nQuick question — will your office be reachable during the August holiday period? We may need support mid-month.\n\nJan",
    receivedAt: "Yesterday",
    mailbox: "info@",
    status: "sent",
    intent: "General enquiry",
    urgency: "low",
    risk: "low",
    category: "FAQ",
    confidence: 98,
  },
];

export const demoDrafts: DemoDraft[] = [
  {
    emailId: "e1",
    body: "Hi Katrin,\n\nThanks for flagging this — you're right, the PO reference was missing. I've attached a corrected copy of invoice #2024-118 with PO-4471 referenced in the header.\n\nIf your accounting team needs anything else to process it, just let me know.\n\nBest regards,",
    confidence: 92,
    rationale: "Sender asks for an invoice reissue with a PO reference. Matches the 'Invoice corrections' playbook; tone mirrored from previous replies to Nordwind GmbH.",
    citedKnowledge: ["Invoice reissue procedure", "Payment terms (NL/DE clients)"],
  },
  {
    emailId: "e2",
    body: "Hello Thomas,\n\nThat's no problem. I've provisionally moved your maintenance visit from Thursday 10:00 to Thursday 15:00. Could you confirm that time works?\n\nOnce confirmed, you'll receive an updated calendar invitation.\n\nBest regards,",
    confidence: 87,
    rationale: "Routine appointment change with clear constraints (after 14:00). Availability window taken from the scheduling FAQ; final confirmation kept with the customer.",
    citedKnowledge: ["Scheduling & rebooking policy"],
  },
  {
    emailId: "e3",
    body: "Bonjour Pauline,\n\nThank you for thinking of us for the second floor. For ~240m² on a quarterly schedule, our standard rate would come to €920 per visit, including materials.\n\nI'd be happy to schedule a short site visit to confirm the details before we finalise the quote. Would next Tuesday or Wednesday suit you?\n\nBien à vous,",
    confidence: 74,
    rationale: "Quote request matched to the standard pricing table, but floor area is approximate — confidence reduced; site visit proposed before commitment.",
    citedKnowledge: ["Pricing table 2026", "Quote follow-up playbook"],
  },
];

export const demoEscalations = [
  {
    id: "esc1",
    emailId: "e4",
    reason: "Angry tone + refund request + churn risk",
    rule: "Angry or urgent tone",
    status: "open" as const,
    openedAt: "08:05 today",
  },
  {
    id: "esc2",
    emailId: "e5",
    reason: "Contract language detected (liability clause, notice period)",
    rule: "Contract or legal language",
    status: "in_progress" as const,
    openedAt: "Yesterday 16:40",
  },
];

export const demoKnowledge = [
  { id: "k1", type: "faq", title: "Opening hours & holiday coverage", tags: ["general"], updated: "2 days ago" },
  { id: "k2", type: "faq", title: "Scheduling & rebooking policy", tags: ["scheduling"], updated: "5 days ago" },
  { id: "k3", type: "faq", title: "Invoice reissue procedure", tags: ["billing"], updated: "1 week ago" },
  { id: "k4", type: "document", title: "Pricing table 2026", tags: ["sales"], updated: "1 week ago" },
  { id: "k5", type: "document", title: "Service level agreement (standard)", tags: ["legal"], updated: "3 weeks ago" },
  { id: "k6", type: "faq", title: "Payment terms (NL/DE clients)", tags: ["billing"], updated: "1 month ago" },
];

export const demoPlaybooks = [
  {
    id: "p1",
    name: "Invoice corrections",
    trigger: "Billing · invoice error or missing reference",
    strategy: "Apologise briefly, attach corrected invoice, confirm processing details.",
    enabled: true,
  },
  {
    id: "p2",
    name: "Appointment changes",
    trigger: "Scheduling · reschedule request",
    strategy: "Offer nearest available slot, ask for confirmation, send calendar update.",
    enabled: true,
  },
  {
    id: "p3",
    name: "Quote follow-up",
    trigger: "Sales · new quote request",
    strategy: "Use pricing table, propose site visit for non-standard requests.",
    enabled: true,
  },
  {
    id: "p4",
    name: "Holiday auto-FAQ",
    trigger: "FAQ · opening hours",
    strategy: "Answer from knowledge base entry, include emergency contact.",
    enabled: false,
  },
];

export const demoActivity = [
  { id: "a1", actor: "Ruben AI", action: "Draft generated (92% confidence)", target: "Invoice question — K. Meyer", time: "09:14" },
  { id: "a2", actor: "Ruben AI", action: "Escalated: angry tone + refund request", target: "Unacceptable service — M. Rinaldi", time: "08:05" },
  { id: "a3", actor: "Anna V.", action: "Approved & sent draft", target: "Opening hours — J. Kowalski", time: "Yesterday" },
  { id: "a4", actor: "Ruben AI", action: "Classified: contract language (high risk)", target: "Contract renewal — S. Almeida", time: "Yesterday" },
  { id: "a5", actor: "Anna V.", action: "Edited draft before approval", target: "Booking change — T. Janssen", time: "Yesterday" },
];
