// Single source of truth for the visible FAQ section AND the FAQPage JSON-LD,
// so the on-page answers and structured data can never drift apart.
// Answers lead with the direct answer (AEO) and stay within 40–60 words.

export const FAQ_ITEMS = [
  {
    q: "Who is Muhammad Bin Naveed?",
    a: "Muhammad Bin Naveed is a Full Stack MERN and Frontend Developer and AI-augmented SEO, GEO and AEO specialist based in Lahore, Pakistan. With over one year of experience, he builds fast React and Node.js web applications and optimizes them to rank on Google and be cited by AI search engines.",
  },
  {
    q: "What services does Muhammad Bin Naveed offer?",
    a: "Muhammad Bin Naveed offers full-stack MERN and React web development, interactive 3D frontend interfaces, workflow automation with Google APIs and PHP, and AI-augmented SEO, GEO and AEO growth optimization. He works with businesses in the UK, Pakistan and globally, from first design to deployment and search visibility.",
  },
  {
    q: "How does AI-augmented SEO, GEO and AEO improve website visibility?",
    a: "Combining technical SEO with Generative Engine Optimization and Answer Engine Optimization helps a website rank in traditional Google results while also being cited inside Google AI Overviews, ChatGPT and Perplexity answers. It relies on crawlable content, clear entity data, structured schema and concise, answer-first copy.",
  },
  {
    q: "How can I hire Muhammad Bin Naveed?",
    a: "You can hire Muhammad Bin Naveed by emailing muhammadbinnaveed01@gmail.com, calling or messaging +92 321 5081609, or using the contact form on this website. He is available for freelance projects, long-term collaborations and remote roles in full-stack web development, SEO and AEO.",
  },
];

export const faqSchema = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});
