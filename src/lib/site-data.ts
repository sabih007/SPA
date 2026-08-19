export const BRAND = {
  name: "Self Publication Agency",
  short: "SPA",
  tagline: "Transform your story into a professionally published book",
  email: "Sales@selfpublicationagency.com",
  phone: "774 518 6553",
  whatsapp: "+17745186553",
  address: "229 Main St, Marlborough MA, 01752",
};

export type VideoReview = {
  name: string;
  book: string;
  quote?: string;
  videoUrl: string;
  thumbnail?: string;
  /** Portrait for phone-recorded clips, landscape for 16:9. Defaults to landscape. */
  orientation?: "portrait" | "landscape";
};

export const VIDEO_REVIEWS: VideoReview[] = [
  {
    name: "Verified Author",
    book: "Published with Self Publication Agency",
    quote: "",
    videoUrl: "/testimonials/author-testimonial-1.mp4",
    orientation: "portrait",
  },
  {
    name: "Verified Author",
    book: "Published with Self Publication Agency",
    quote: "",
    videoUrl: "/testimonials/author-testimonial-2.mp4",
    orientation: "portrait",
  },
  {
    name: "Verified Author",
    book: "Published with Self Publication Agency",
    quote: "",
    videoUrl: "/testimonials/author-testimonial-3.mp4",
    orientation: "portrait",
  },
  {
    name: "Verified Author",
    book: "Published with Self Publication Agency",
    quote: "",
    videoUrl: "/testimonials/author-testimonial-4.mp4",
    orientation: "portrait",
  },
];

export type NavItem = { label: string; to: string };

export const NAV: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Packages", to: "/publishing-packages" },
  { label: "Author Journey", to: "/author-journey" },
  { label: "Blog", to: "/publishing-blog" },
  { label: "Contact", to: "/contact" },

];

export const SERVICES = [
  { title: "Book Publishing", href: "/book-publishing-services", desc: "End-to-end publishing on Amazon KDP, Ingram, Barnes & Noble and 40+ global platforms." },
  { title: "Book Editing", href: "/book-editing-services", desc: "Developmental, copy and proof editing by senior editors from major publishing houses." },
  { title: "Book Formatting", href: "/book-formatting-services", desc: "Print & digital formatting engineered for KDP, EPUB, IngramSpark and Apple Books." },
  { title: "Cover Design", href: "/book-cover-design-services", desc: "Bestseller-grade covers designed by award-winning illustrators and typographers." },
  { title: "Book Marketing", href: "/book-marketing-services", desc: "SEO, PR, Amazon ads, blogs and press campaigns engineered for bestseller lists." },
  { title: "Global Distribution", href: "/global-book-distribution", desc: "Get your book into 40,000+ retailers, libraries and universities worldwide." },
  { title: "ISBN & Copyright", href: "/book-publishing-services", desc: "ISBN assignment, LCCN registration and copyright protection handled for you." },
  { title: "Author Branding", href: "/book-marketing-services", desc: "Author websites, media exposure and personal brand systems that build a following." },
];

export const JOURNEY = [
  { step: "01", title: "Manuscript Submission", desc: "Share your title, genre, word count and manuscript status. A senior consultant is assigned within 24 hours." },
  { step: "02", title: "Manuscript Evaluation", desc: "We review editing needs, publishing strategy and market positioning against comparable titles." },
  { step: "03", title: "Professional Editing", desc: "Developmental, copy and proof editing performed by editors from major publishing houses." },
  { step: "04", title: "Book Design", desc: "Cover design, interior formatting, eBook conversion and paperback typesetting." },
  { step: "05", title: "Publishing & Distribution", desc: "Amazon KDP, Barnes & Noble, IngramSpark and 40+ global platforms — print and digital." },
  { step: "06", title: "Marketing & Bestseller Growth", desc: "SEO, blogs, press releases, Amazon ads and social campaigns to build sales momentum." },
];

export type PkgCategory = "publishing" | "writing" | "bestseller";

export const PACKAGE_CATEGORIES: { key: PkgCategory; label: string; blurb: string }[] = [
  { key: "publishing", label: "Publishing", blurb: "Editing, design, formatting and worldwide distribution for a finished manuscript." },
  { key: "writing", label: "Writing", blurb: "Ghostwriting and manuscript development — we write the book with you, from concept to final draft." },
  { key: "bestseller", label: "Best Seller", blurb: "Full-scale launch, advertising and PR engineered to chase category bestseller lists." },
];

export type Pkg = {
  name: string;
  badge?: string;
  price: number;
  original: number;
  ideal: string;
  features: string[];
  featured?: boolean;
  category?: PkgCategory;
};

export const PACKAGES: Pkg[] = [
  {
    name: "Starter Author Plan",
    category: "publishing",
    price: 399,
    original: 699,
    ideal: "First-time authors publishing a single title on Amazon KDP.",
    features: [
      "Proofreading (up to 40,000 words)",
      "eBook & paperback interior formatting",
      "Custom cover design (2 concepts)",
      "ISBN assignment",
      "Amazon KDP publishing & setup",
      "Author profile creation",
      "30-day post-launch support",
    ],
  },
  {
    name: "Professional Publishing Plan",
    category: "publishing",
    badge: "Most Popular",
    price: 699,
    original: 1199,
    ideal: "Serious authors targeting global platforms and steady sales.",
    features: [
      "Copy editing + proofreading (up to 70,000 words)",
      "Print, eBook & hardcover formatting",
      "Premium cover design (4 concepts, unlimited revisions)",
      "ISBN + LCCN + copyright registration",
      "Amazon KDP, Barnes & Noble & IngramSpark publishing",
      "Global distribution to 40,000+ retailers",
      "Author bio, blurb & metadata optimization",
      "Launch checklist + 90-day support",
    ],
    featured: true,
  },
  {
    name: "Children's Book Plan",
    category: "publishing",
    price: 699,
    original: 1199,
    ideal: "Picture books and illustrated stories for young readers.",
    features: [
      "Story editing (up to 3,000 words)",
      "Custom illustrations (up to 12 full-colour pages)",
      "Character design & consistency sheet",
      "Illustrated cover + interior layout",
      "Print, eBook & fixed-layout formatting",
      "ISBN assignment + KDP publishing",
      "Age-group & category positioning",
      "60-day post-launch support",
    ],
  },

  {
    name: "Story Starter Writing Plan",
    category: "writing",
    price: 599,
    original: 999,
    ideal: "Short books, novellas and lead-magnet titles up to 15,000 words.",
    features: [
      "Discovery call + concept development",
      "Chapter outline & story structure",
      "Ghostwriting up to 15,000 words",
      "Two revision rounds",
      "Line editing & proofreading",
      "Title & subtitle suggestions",
      "Full manuscript delivered in Word & PDF",
    ],
  },
  {
    name: "Signature Ghostwriting Plan",
    category: "writing",
    badge: "Best Value",
    price: 1099,
    original: 1699,
    ideal: "Full-length memoirs, business books and novels up to 40,000 words.",
    features: [
      "In-depth author interviews (up to 5 sessions)",
      "Detailed outline & voice-matching sample chapter",
      "Ghostwriting up to 40,000 words",
      "Unlimited revisions during drafting",
      "Developmental + line editing",
      "Chapter-by-chapter progress reviews",
      "Copyright transferred 100% to you",
    ],
    featured: true,
  },
  {
    name: "Premium Manuscript Plan",
    category: "writing",
    price: 1699,
    original: 2499,
    ideal: "Ambitious, research-heavy manuscripts up to 80,000 words.",
    features: [
      "Dedicated senior ghostwriter + project manager",
      "Research, interviews & fact-checking",
      "Ghostwriting up to 80,000 words",
      "Developmental, copy & proof editing",
      "Beta-reader feedback round",
      "Publishing-ready manuscript & synopsis",
      "Query letter or KDP-ready handoff",
    ],
  },

  {
    name: "Best Seller Suite",
    category: "bestseller",
    badge: "Premium",
    price: 2499,
    original: 3999,
    ideal: "Authors pursuing bestseller lists and long-term brand growth.",
    features: [
      "Developmental + copy + proof editing",
      "Signature cover design + illustrated interior",
      "Print, eBook, hardcover & audiobook formatting",
      "ISBN + LCCN + copyright filing",
      "Full global distribution (print, digital & audio)",
      "Amazon Ads management (90 days)",
      "PR campaign + 5 press releases",
      "Blog & SEO campaign (12 posts)",
      "Social media launch campaign",
      "Author website + personal branding kit",
      "12-month growth & royalty support",
    ],
    featured: true,
  },
];

export const TESTIMONIALS = [
  { name: "Elena Marchetti", book: "The Cartographer's Daughter", quote: "They took my manuscript and gave it a spine, a jacket and a global audience. Hit #3 in historical fiction on Amazon in month two." },
  { name: "Dr. Marcus Whitfield", book: "Signal in the Noise", quote: "Every editor, designer and marketer felt like they'd worked at a major house — because they had. Worth every dollar." },
  { name: "Aisha Rahman", book: "Small Rooms, Large Windows", quote: "From a Word document to Barnes & Noble shelves in six months. The distribution reach was the game changer." },
  { name: "James O'Connor", book: "Cold Iron", quote: "The cover alone tripled my click-through on Amazon ads. Bestseller flag in week three." },
];

export const STATS = [
  { value: "12,400+", label: "Books published" },
  { value: "63", label: "Amazon #1 bestsellers" },
  { value: "40,000+", label: "Global retail partners" },
  { value: "98%", label: "Author satisfaction" },
];

export const FAQS = [
  { q: "Do I keep 100% of my royalties and rights?", a: "Yes. You retain full copyright, ownership and 100% of royalties. We are a service, not a publisher taking equity in your book." },
  { q: "How long does the publishing process take?", a: "Typical timelines run 8–16 weeks depending on editing depth, cover complexity and distribution scope. Bestseller Suite includes a launch runway of 4–6 weeks." },
  { q: "Which platforms do you publish to?", a: "Amazon KDP, Barnes & Noble Press, IngramSpark (which distributes to 40,000+ retailers, libraries and universities), Apple Books, Kobo, Google Play Books and more." },
  { q: "Do you offer payment plans?", a: "Yes. All packages can be split into 2–4 milestone payments tied to editing, design, publishing and marketing stages." },
  { q: "What if I already have a cover or edited manuscript?", a: "We build custom packages. Any completed stage is deducted from your quote — you never pay for work you already own." },
];
