// Client-facing copy and contact details in one place.
// Edit wording here; the sections read from this file.

export const EMAIL = "abdulmaleek.odetunde.dev@gmail.com";

// International format, digits only, for wa.me links.
export const WHATSAPP_NUMBER = "2349132999117";
export const WHATSAPP_DISPLAY = "+234 913 299 9117";
const WHATSAPP_MESSAGE =
  "Hi Abdulmaleek, I found your portfolio and I'd like to talk about a website for my business.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

// What I build. `examples` are project slugs from src/data/projects.json.
export const services = [
  {
    title: "Booking websites",
    for: "Any business that takes bookings: studios, salons, clinics, coaches and more",
    summary:
      "Customers book on your own site and appointments land in your dashboard, not on a marketplace that takes a cut.",
    includes: [
      "Online booking",
      "Services and prices",
      "Product shop with cart",
      "Admin dashboard",
    ],
    examples: ["afrohair", "bimgold"],
  },
  {
    title: "Business websites",
    for: "Brands and creative businesses",
    summary:
      "A fast, mobile-first site that shows what you do and turns visitors into enquiries.",
    includes: [
      "Service and portfolio pages",
      "WhatsApp and contact forms",
      "SEO basics",
      "Works on every phone",
    ],
    examples: ["planet9"],
  },
  {
    title: "Landing pages",
    for: "Launches, campaigns and offers",
    summary:
      "One focused page built to get people to take a single action: sign up, book or buy.",
    includes: [
      "Clear call to action",
      "Interactive charts",
      "Contact forms",
      "Fast on mobile data",
    ],
    examples: ["tradewithnifemi"],
  },
  {
    title: "Web apps",
    for: "Founders with a product idea",
    summary:
      "Sign-in, dashboards and AI features, built with Next.js, TypeScript and Supabase.",
    includes: [
      "User accounts",
      "Database and dashboards",
      "AI integrations",
      "PDF and file exports",
    ],
    examples: ["resumeiq"],
  },
];

// Big-type band. Facts only: each line is backed by a project or by /hire.
export const outcomes = [
  { title: "70+ bookings. Zero double-bookings" },
  { title: "Paid only when Stripe confirms it" },
  { title: "Live in about three weeks" },
  { title: "No marketplace taking a cut" },
];

export const process = [
  {
    title: "Free call",
    body: "We talk about your business, what the site needs to do and your deadline. WhatsApp or video, whichever suits you.",
  },
  {
    title: "Plan",
    body: "You share your logo, photos, services and a few sites you like. I confirm the pages, features and timeline before any work starts.",
  },
  {
    title: "Build",
    note: "Unlimited revisions",
    body: "I build the site and send you a live preview link. Ask for as many changes as you like before launch, within the scope we agreed.",
  },
  {
    title: "Launch",
    note: "About 3 weeks",
    body: "Your site goes live on your domain, usually in about 3 weeks, and I walk you through your dashboard.",
  },
];

export const carePlan = [
  {
    title: "Monitoring and backups",
    body: "Regular checks that the site and booking system work, plus backups of your data.",
  },
  {
    title: "Security updates",
    body: "Framework and package updates so your site stays secure and fast.",
  },
  {
    title: "Updates and revisions",
    body: "Send changes whenever you need them: text, photos, new sections and anything your dashboard can't do.",
  },
  {
    title: "Small improvements",
    body: "Minor tweaks and new features each month as your business grows.",
  },
];

// Trimmed to the five objections owners actually raise.
export const faqs = [
  {
    q: "How much does a website cost?",
    a: "It depends on what you need. A booking site with a shop takes more work than a simple business site. Tell me about your project and I'll send you a clear quote, with no obligation."
  },
  {
    q: "How long does it take?",
    a: "Most sites go live in about 3 weeks. Bigger projects can take longer, and having your logo, photos and service list ready speeds things up."
  },
  {
    q: "Can I update the site myself?",
    a: "Yes. From your dashboard you can change opening hours, services, products and prices, manage bookings and run promotions. Bigger changes I handle for you, or they're covered by a care plan."
  },
  {
    q: "Do you work with clients in other countries?",
    a: "Yes, wherever you are. I'm based in Lagos and work remotely, and I've already built sites for businesses abroad, including in the UK. We can work over WhatsApp, email or video calls, around your time zone."
  },
  {
    q: "Do you use AI to build sites?",
    a: "Yes. I use AI tools like Claude Code, ChatGPT and GitHub Copilot to work faster, which means a quicker turnaround for you. Everything is still reviewed and tested by me before it goes live, and the site is built around your business, not a generic template."
  }
];

// Options for the "What do you need?" field on the enquiry form.
export const projectTypes = [
  "Booking website",
  "Business website",
  "Landing page",
  "Web app",
  "Not sure yet",
];

// About section profile. To show a photo, put it in public/assets/ and set
// photo: "/assets/your-photo.jpg". Until then the initials badge is shown.
export const profile = {
  photo: "/assets/abdulmaleek.webp",
  initials: "AO",
  name: "Abdulmaleek Odetunde",
  facts: [
    "Based in Lagos, Nigeria",
    "Works remotely, worldwide",
    "Fastest reply: WhatsApp",
    "Builds with TypeScript, React, Next.js and Supabase",
  ],
};
