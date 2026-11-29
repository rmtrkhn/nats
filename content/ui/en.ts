export const ui = {
  nav: {
    realizacje: "Projects",
    dziennik: "Journal",
    studio: "About",
    kontakt: "Contact",
    menu: "Menu",
    close: "Close",
  },
  footer: {
    privacy: "Privacy policy",
  },
  home: {
    journalSubtitle: "Portfolio",
    issueTitle: "Projects",
    contactKicker: "Contact",
    contactTitle: "Let's work together",
    offerTitle: "Project offer",
  },
  journal: {
    title: "Journal",
    subtitle: "Project",
    prev: "Back",
    next: "Next",
    prevPage: "Previous page",
    nextPage: "Next page",
    aria: "Journal",
  },
  carousel: {
    roles: {
      idea: "concept",
      plan: "layout",
      light: "light",
      node: "detail",
      material: "material",
    },
    hint: (title: string) => `${title}. Arrow keys change the frame; click to enlarge.`,
    covers: "Projects",
    named: (title: string) => `Project “${title}”`,
    realizacja: "Realisation",
    wizualizacja: "Visualisation",
    open: (title: string) => `Open photos of ${title}`,
    preview: (title: string) => `Photos of ${title}`,
    frames: "Frames",
    ask: "Ask about this layout",
    close: "Close",
    back: "Back",
    forward: "Next",
  },
  form: {
    ok: "Message received. We will reply to the address you provided.",
    projectRef: (title: string) => `This message is about the project “${title}”.`,
    name: "Name",
    email: "Email",
    message: "Project description",
    requiredNote: "Fields marked * are required.",
    consent:
      "I agree to the processing of my name, email address and message content in order to respond to my inquiry.",
    privacy: "Privacy policy",
    error: "Could not send. Please email",
    send: "Send",
    sending: "Sending",
    subject: "NATS — inquiry",
    subjectProject: (title: string) => `NATS — inquiry: ${title}`,
    prefilled: (title: string) => `I would like to discuss the project “${title}”.`,
  },
  thanks: {
    kicker: "Contact",
    title: "Message received.",
    body: "We will reply to the address you provided.",
    back: "Back to home",
  },
  privacy: {
    kicker: "NATS",
    title: "Privacy policy",
    sections: [
      {
        heading: "1. Data controller",
        paragraphs: [
          "The controller of your personal data is Nataliia Laptinova / NATS by Nataliia Laptinova, with its registered office in Warsaw, ul. Szwedzka 43, 03-420, NIP: 1133155682 (hereinafter: the “Controller”).",
          "For matters related to personal data protection you may contact us at: nats.architects@gmail.com.",
        ],
      },
      {
        heading: "2. Scope, purposes and legal bases of processing",
        paragraphs: ["The Controller processes your personal data for the following purposes:"],
        list: [
          "Handling the contact form and correspondence (name, email address, message about a project) — to reply to your enquiry and prepare a preliminary offer at your request (Article 6(1)(b) GDPR — steps prior to entering into a contract, and Article 6(1)(f) GDPR — the Controller’s legitimate interest).",
          "Marketing and analytics (Meta Pixel) — to measure the effectiveness of advertising campaigns on Facebook and Instagram and to tailor advertising content, solely on the basis of your voluntary consent given via the cookie banner (Article 6(1)(a) GDPR).",
        ],
      },
      {
        heading: "3. Marketing tools — Meta Pixel (Meta Platforms)",
        paragraphs: [
          "The website uses the Meta Pixel analytics and advertising tool provided by Meta Platforms Ireland Limited (4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Ireland).",
          "The tool collects information about your activity on the website (for example pages visited, clicks, and submission of the contact form) and may associate it with your Facebook or Instagram account using cookies.",
          "The Controller uses this data only in aggregated, statistical form to assess advertising performance and to direct advertising to people interested in the studio’s offer.",
          "In connection with Meta tools, data may be transferred outside the European Economic Area (to the USA) to Meta Platforms, Inc. This transfer is based on the EU–US Data Privacy Framework or standard contractual clauses approved by the European Commission.",
        ],
        afterList: [
          {
            before: "Detailed information on how Meta processes data is available in Meta’s Privacy Policy: ",
            href: "https://www.facebook.com/privacy/policy",
            label: "https://www.facebook.com/privacy/policy",
            after: ".",
          },
        ],
      },
      {
        heading: "4. Recipients of data",
        paragraphs: [
          "Your data may be entrusted to trusted providers that support the website and communication — in particular the hosting provider, the contact-form service, email, and analytics and advertising tools (Meta Platforms Ireland Ltd.) — only to the extent necessary to achieve the purposes described above.",
        ],
      },
      {
        heading: "5. Retention period",
        list: [
          "Data from the contact form is stored for as long as needed to conduct correspondence and any subsequent collaboration, and then until potential claims become time-barred.",
          "Data processed on the basis of consent (Meta Pixel cookies) is processed until you withdraw consent or delete cookies from your browser.",
        ],
      },
      {
        heading: "6. Your rights",
        paragraphs: ["You have the right to:"],
        list: [
          "access your data and receive a copy of it,",
          "rectify (correct) your data,",
          "erase your data or restrict its processing,",
          "data portability and to object to processing,",
          "withdraw consent to marketing cookies at any time (without affecting the lawfulness of processing before withdrawal),",
          "lodge a complaint with the supervisory authority — the President of the Personal Data Protection Office (ul. Stawki 2, 00-193 Warsaw).",
        ],
      },
      {
        heading: "7. Voluntary provision of data",
        paragraphs: [
          "Providing data in the contact form is voluntary, but necessary to receive a reply. Consent to marketing cookies is fully voluntary and does not affect your ability to browse the website.",
        ],
      },
      {
        heading: "8. Cookies",
        paragraphs: ["The website uses two types of cookies:"],
        list: [
          "Essential (technical) — required for the website to display correctly and for the contact form to work.",
          "Marketing (Meta Pixel) — activated only after you click the accept button in the cookie banner. You may change your preferences at any time or delete cookies in your browser settings.",
        ],
      },
    ],
    back: "Back to home",
  },
} as const;
