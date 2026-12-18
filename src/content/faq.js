// The visible answers and FAQPage markup use the same route-specific entries.
export const FAQ_BY_PAGE = {
  home: [
    {
      q: "Who is Muhammad Bin Naveed?",
      a: "Muhammad Bin Naveed is a full-stack MERN developer and AI-augmented SEO specialist based in Lahore, Pakistan. He builds React websites and Node.js applications for local and international clients. His search marketing work includes technical SEO, generative engine optimization (GEO) and answer engine optimization (AEO).",
    },
    {
      q: "What does a technical SEO audit for a React website cover?",
      a: "I compare the HTML a server sends with the page a visitor sees after JavaScript runs. I check whether key content, links and headings are present, then review indexing rules, canonical URLs, page speed, sitemaps and structured data to identify what needs fixing first.",
    },
    {
      q: "How do GEO and AEO help a business website?",
      a: "Generative engine optimization helps AI search systems understand who provides a service and what it involves. Answer engine optimization makes specific answers easy to find. For example, a printing page can explain material choices, minimum quantities and how to get a quote in one place.",
    },
    {
      q: "Can AI help with keyword research for a small business?",
      a: "Yes. I use AI to organize related searches around a customer’s goal. For example, someone comparing packaging materials needs different information from someone ready to order custom boxes. I check each group against the actual services before writing or updating a page.",
    },
  ],
  about: [
    {
      q: "What is Muhammad Bin Naveed’s role at IQX?",
      a: "I work part-time as a full-stack web developer at IQX Intelligence Quotient in Lahore. I build React interfaces and REST APIs, work with MongoDB and PostgreSQL, and automate recurring tasks with Google Apps Script.",
    },
    {
      q: "What is the difference between MERN and PERN?",
      a: "Both use React, Express and Node.js. MERN uses MongoDB, which stores documents. PERN uses PostgreSQL, which works well when records such as customers, orders and payments need clear relationships.",
    },
    {
      q: "How do you combine web development with search marketing?",
      a: "I start with the questions people ask before contacting a business. I use those questions to plan headings, internal links and calls to action, then check that the answers appear in the HTML and work on mobile.",
    },
  ],
  project: [
    {
      q: "Where can I see examples of business website development?",
      a: "Open the live project links above. Click2Print shows how customers explore printing and packaging options before requesting a quote. FamilyCon 2026 brings the conference programme, faculty and registration information together.",
    },
    {
      q: "Which projects show online verification workflows?",
      a: "The IHRM verification project lets visitors check membership or an official document. The public human rights website explains the organization and directs visitors to membership and verification services.",
    },
    {
      q: "How can a service website help customers choose what to book?",
      a: "Group services by the problem a visitor needs to solve. For example, Legal Bridge LLP organizes legal topics by practice area and gives visitors a route to request a consultation.",
    },
  ],
  games: [
    { q: "Where does my puzzle photo go?", a: "Your browser opens it locally. The game never sends it to a server. Closing the board clears your puzzle." },
    { q: "Can I play chess with a friend?", a: "Yes. Take turns on the same device. White starts. The board checks legal moves and supports castling, en passant and promotion." },
    { q: "Who built these mini games?", a: "I’m Muhammad Bin Naveed, a web developer based in Lahore. I build interactive React websites for clients in Pakistan and abroad." },
  ],
  contact: [
    {
      q: "How can I hire a freelance MERN developer in Lahore?",
      a: "Message Muhammad Bin Naveed on WhatsApp at +92 321 5081609 or use the contact form. Include the business goal, the features you need and your preferred launch date.",
    },
    {
      q: "Can I request an SEO audit without a website redesign?",
      a: "Yes. Send your website URL, target locations and the services you want customers to find. I can review crawlability, page copy, internal links and structured data while keeping your current visual design.",
    },
    {
      q: "Do you work remotely with UK businesses?",
      a: "Yes. I work from Lahore, Pakistan and take on remote development and AI search marketing projects for clients in the UK and elsewhere. Share your time zone and preferred meeting hours with your brief.",
    },
    {
      q: "How much does a React website or SEO project cost?",
      a: "Pricing depends on the pages, features, integrations and content involved. Send an existing site or a short brief so I can estimate the work and suggest which changes to prioritize.",
    },
  ],
};

export const FAQ_ITEMS = FAQ_BY_PAGE.home;

export const faqSchema = (page = "home") => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_BY_PAGE[page].map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});
