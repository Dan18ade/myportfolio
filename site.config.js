// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE FIRST.
//  Everything wrapped in [] is a placeholder waiting for your details.
//  Projects and services live as markdown in /content — not here.
// ─────────────────────────────────────────────────────────────

export const site = {
  // Identity
  name: "[Your Name]",
  wordmark: "[YOURNAME]", // shown top-left, keep it short
  role: "Website developer for small businesses",
  domain: "yourdomain.com",
  location: "[City] — and remote",

  // Contact
  email: "hello@yourdomain.com",
  phone: "+000 000 0000",
  whatsapp: "0000000000", // digits only, with country code, no + or spaces

  // Which action the site pushes hardest.
  // "whatsapp" | "email" | "phone"
  primaryCta: "whatsapp",

  // Availability marker in the header. Set to false to hide it.
  available: true,
  availabilityNote: "Taking on two projects this month",

  // Hero
  hero: {
    eyebrow: "Websites for small businesses",
    // Rendered on separate lines. Keep to 2–4 short lines.
    headline: ["Your website should", "bring in work,", "not just exist."],
    sub: "I build fast, straightforward websites for [the kind of business you serve]. Fixed price, fixed timeline, and you own everything at the end.",
  },

  // The proof strip under the hero. Replace with numbers you can defend —
  // an unverifiable claim here costs you more than an empty slot.
  proof: [
    { value: "[6]", label: "Sites live and in use" },
    { value: "[1.2s]", label: "Median load time" },
    { value: "[2 wks]", label: "Typical build" },
    { value: "[RC-000000]", label: "Registered business" },
  ],

  about: {
    heading: "Who you'd be working with",
    // One paragraph per string.
    body: [
      "[Two or three sentences on your background and why you build websites. Concrete beats impressive — how long you've been writing code, what you did before, what kind of businesses you like working with.]",
      "[A second paragraph on how you work: what a project looks like from first call to launch, and what happens after. This is where you kill the fear of being abandoned mid-build.]",
    ],
    photo: null, // e.g. "/me.jpg" — drop the file in /public. null hides the photo.
  },

  // How you actually run a project. Edit freely — or cut the section
  // from app/page.js if you'd rather not commit to a process publicly.
  process: [
    {
      title: "A call, then a written scope",
      body: "We talk through what the site needs to do. You get a document with pages, timeline, price, and what's not included — before you pay anything.",
    },
    {
      title: "Build, with checkpoints",
      body: "You see the design before it's coded and a working link before it's live. Payment is split across milestones, not taken up front.",
    },
    {
      title: "Launch and handover",
      body: "Domain, hosting, and code are in your name. You get a short walkthrough of how to update the parts you'll want to change yourself.",
    },
  ],

  // Set to null to hide the testimonial section until you have a real one.
  // Never invent one — clients call each other.
  testimonial: {
    quote: "[One or two sentences in the client's own words. Specific praise beats warm praise — 'we stopped missing enquiries' is worth more than 'great to work with'.]",
    person: "[Client Name]",
    company: "[Business Name]",
  },

  // Remove any you don't want shown.
  links: {
    github: "https://github.com/[username]",
    linkedin: "https://linkedin.com/in/[username]",
  },
};

// Builds the href for the primary call to action.
export function primaryCtaHref() {
  if (site.primaryCta === "whatsapp") {
    return `https://wa.me/${site.whatsapp}`;
  }
  if (site.primaryCta === "phone") {
    return `tel:${site.phone.replace(/\s+/g, "")}`;
  }
  return `mailto:${site.email}?subject=Website%20enquiry`;
}

export function primaryCtaLabel() {
  if (site.primaryCta === "whatsapp") return "Message me on WhatsApp";
  if (site.primaryCta === "phone") return "Call me";
  return "Send me an email";
}
