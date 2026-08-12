export type BlogSection = { heading: string; body: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  date: string; // display
  iso: string; // machine
  read: string;
  excerpt: string;
  intro: string;
  sections: BlogSection[];
  /** Internal links: contextual, SEO-relevant pages */
  related: { label: string; to: string }[];
  /** Related posts by slug */
  relatedPosts: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "amazon-bestseller-category-strategy",
    title: "How to Hit Amazon #1 in Your Category (Without Gimmicks)",
    h1: "How to hit Amazon #1 in your category without gimmicks",
    metaTitle: "How to Hit Amazon #1 in Your Category | Self Publication Agency",
    metaDescription:
      "A practical, gimmick-free playbook for reaching #1 in an Amazon category: category selection, keyword metadata, pricing, reviews and launch-week ad pacing.",
    category: "Marketing",
    date: "May 12, 2026",
    iso: "2026-05-12",
    read: "8 min",
    excerpt:
      "Category selection, keyword metadata, launch pricing and ad pacing — the four levers that actually move a book to the top of an Amazon chart.",
    intro:
      "Bestseller flags are won with positioning, not tricks. A book ranks #1 when it out-sells its category peers over a rolling window, so the work is to pick a winnable category, be findable inside it, and concentrate demand into a short launch period.",
    sections: [
      {
        heading: "Choose a category you can realistically win",
        body: [
          "Open the Amazon Best Sellers list for three candidate categories and note the sales rank of the #1 and #10 titles. A category whose #1 book sits around a 20,000–60,000 overall rank is usually reachable with a focused launch; one led by a 2,000-rank title is not.",
          "Pick the category that genuinely describes your book. Miscategorising to find an easy chart suppresses your also-boughts and kills long-term sales — the opposite of what a bestseller run is for.",
        ],
      },
      {
        heading: "Make your metadata do the searching for you",
        body: [
          "Your title, subtitle, seven backend keyword fields and description are the only signals Amazon has about intent. Write the subtitle for a reader typing a query, not for a jacket blurb, and spend the keyword fields on phrases that never appear in the title.",
          "A description formatted with headings and short paragraphs converts materially better than a wall of text. This is part of our metadata work inside every publishing package.",
        ],
      },
      {
        heading: "Concentrate demand into launch week",
        body: [
          "Rank is a velocity measure. Twenty copies in a day outperforms two hundred spread over three months. Line up your email list, pre-order window, newsletter placements and paid spend to land inside the same 72 hours.",
          "Start Amazon Ads at a low daily budget two weeks before launch to gather keyword data, then raise budgets on the converting terms during launch week rather than guessing on day one.",
        ],
      },
      {
        heading: "Earn reviews the compliant way",
        body: [
          "Advance reader copies to a genuine reader list, a polite back-matter request and the Amazon Vine programme are the durable routes. Paid or reciprocal reviews risk the listing entirely.",
          "Fifteen to twenty-five honest reviews in the first month is a realistic and sufficient target for most categories.",
        ],
      },
    ],
    related: [
      { label: "Book marketing services", to: "/book-marketing-services" },
      { label: "Publishing packages", to: "/publishing-packages" },
      { label: "Global book distribution", to: "/global-book-distribution" },
    ],
    relatedPosts: ["ingramspark-vs-kdp-print", "author-email-list-back-matter"],
  },
  {
    slug: "four-pass-editing-framework",
    title: "The 4-Pass Editing Framework Used by Major Publishing Houses",
    h1: "The four-pass editing framework used by major publishing houses",
    metaTitle: "The 4-Pass Book Editing Framework Explained | Self Publication Agency",
    metaDescription:
      "Developmental, line, copy and proof editing explained: what each pass fixes, what it costs in time, and the order professional publishers run them in.",
    category: "Editing",
    date: "May 3, 2026",
    iso: "2026-05-03",
    read: "12 min",
    excerpt:
      "Developmental, line, copy and proof: what each editing pass is actually for, and why running them out of order wastes money.",
    intro:
      "Traditional houses never hand a manuscript to one editor and hope. They run four distinct passes, each answering a different question, in a fixed order. Skipping or reordering them is the most common and most expensive mistake self-publishing authors make.",
    sections: [
      {
        heading: "Pass one — developmental editing",
        body: [
          "This pass interrogates structure: does the argument hold, does the arc land, is the point-of-view consistent, is chapter nine actually chapter three? Nothing at sentence level is touched, because whole scenes may still be cut.",
          "Expect a written editorial letter plus margin notes, and expect to rewrite. This is the pass that changes a book's reception more than any other.",
        ],
      },
      {
        heading: "Pass two — line editing",
        body: [
          "Line editing works paragraph by paragraph on rhythm, clarity, repetition and voice. It is the difference between a competent manuscript and one that reads like it came from a major imprint.",
        ],
      },
      {
        heading: "Pass three — copy editing",
        body: [
          "Grammar, punctuation, tense, continuity and house style. A copy editor builds a style sheet — character names, hyphenation choices, timeline — that the proofreader and typesetter later work from.",
        ],
      },
      {
        heading: "Pass four — proofreading",
        body: [
          "Proofreading happens after typesetting, on the laid-out pages, and catches what only appears in layout: bad breaks, widowed lines, running-head errors, a stray double space.",
          "Proofreading a Word file before formatting means paying to do it twice. Our book formatting service always follows the copy edit, never precedes the proof.",
        ],
      },
    ],
    related: [
      { label: "Book editing services", to: "/book-editing-services" },
      { label: "Book formatting services", to: "/book-formatting-services" },
      { label: "The author journey", to: "/author-journey" },
    ],
    relatedPosts: ["cover-design-at-thumbnail-size", "memoir-market-shifts"],
  },
  {
    slug: "cover-design-at-thumbnail-size",
    title: "Cover Design Principles That Sell at 200×300 Pixels",
    h1: "Cover design principles that sell at thumbnail size",
    metaTitle: "Book Cover Design That Sells at Thumbnail Size | Self Publication Agency",
    metaDescription:
      "Most readers first see your cover as a 200×300 pixel thumbnail. Here are the contrast, typography and genre-signalling rules that survive that shrink.",
    category: "Design",
    date: "April 26, 2026",
    iso: "2026-04-26",
    read: "6 min",
    excerpt:
      "Your cover's real job is to work at the size of a postage stamp on a phone screen. Design for that first, the print jacket second.",
    intro:
      "A retail thumbnail is roughly 200×300 pixels. Whatever the cover does at full size is irrelevant if the title is unreadable and the genre unclear at that scale.",
    sections: [
      {
        heading: "Test at thumbnail before you fall in love",
        body: [
          "Export every concept at 200×300 and view it on a phone, in a grid alongside the current category bestsellers. The winner is the one you can still read and place instantly.",
        ],
      },
      {
        heading: "Signal the genre in under a second",
        body: [
          "Readers browse by pattern-matching. Thrillers use high contrast and condensed sans type; literary fiction uses restrained serif and negative space; romance leans on illustration and saturated colour. Break the convention deliberately or not at all.",
        ],
      },
      {
        heading: "Two type sizes, high contrast, no thin strokes",
        body: [
          "Title dominant, author name secondary, everything else cut. Hairline typefaces and low-contrast colour pairings disappear at small sizes and in the greyscale of an e-ink reader.",
        ],
      },
      {
        heading: "Design the spine and back at the same time",
        body: [
          "Paperback and hardcover wraps need bleed, spine width tied to page count, and a back cover with blurb hierarchy. Our cover design service delivers the full wrap alongside the ebook file so nothing is refitted later.",
        ],
      },
    ],
    related: [
      { label: "Book cover design services", to: "/book-cover-design-services" },
      { label: "Book formatting services", to: "/book-formatting-services" },
      { label: "Book a consultation", to: "/consultation" },
    ],
    relatedPosts: ["four-pass-editing-framework", "amazon-bestseller-category-strategy"],
  },
  {
    slug: "ingramspark-vs-kdp-print",
    title: "IngramSpark vs KDP Print: Which Distribution Wins in 2026?",
    h1: "IngramSpark vs KDP Print: which distribution wins in 2026?",
    metaTitle: "IngramSpark vs KDP Print in 2026: Full Comparison | Self Publication Agency",
    metaDescription:
      "Royalties, print quality, bookstore and library reach, returns and setup costs compared — plus why most authors should publish through both, not one.",
    category: "Distribution",
    date: "April 14, 2026",
    iso: "2026-04-14",
    read: "10 min",
    excerpt:
      "The honest comparison: Amazon owns the retail volume, Ingram owns the trade channel. Most books belong on both.",
    intro:
      "This is framed as a choice far more often than it should be. The two networks serve different buyers, and the standard professional setup uses both — with the settings arranged so they never compete on the same listing.",
    sections: [
      {
        heading: "Where each network actually reaches",
        body: [
          "KDP Print serves Amazon's own storefronts, which is where the overwhelming majority of consumer print sales happen. IngramSpark feeds roughly 40,000 retailers, wholesalers, libraries and universities — the channel a bookshop or acquisitions librarian orders from.",
        ],
      },
      {
        heading: "Royalties and unit economics",
        body: [
          "On Amazon, KDP Print typically nets more per copy because there is no wholesale discount taken. Through Ingram you set a 40–55% trade discount, which is the price of being orderable by shops at all.",
        ],
      },
      {
        heading: "Setup cost, hardcover and returns",
        body: [
          "KDP has no setup fee; Ingram charges per title and revision but offers a broader trim, paper and hardcover range, plus a returns programme bookshops expect before they will stock a title.",
        ],
      },
      {
        heading: "The setup we use",
        body: [
          "Publish the paperback and ebook through KDP, publish the same ISBN edition through Ingram with expanded distribution disabled on the Amazon side, and route hardcover through Ingram. That gets the retail margin and the trade reach without a duplicate-listing conflict.",
          "This is exactly how our global distribution service configures every title.",
        ],
      },
    ],
    related: [
      { label: "Global book distribution", to: "/global-book-distribution" },
      { label: "Book publishing services", to: "/book-publishing-services" },
      { label: "Compare publishing packages", to: "/publishing-packages" },
    ],
    relatedPosts: ["amazon-bestseller-category-strategy", "author-email-list-back-matter"],
  },
  {
    slug: "author-email-list-back-matter",
    title: "Building an Author Email List From Your Book's Back Matter",
    h1: "Building an author email list from your book's back matter",
    metaTitle: "Build an Author Email List From Back Matter | Self Publication Agency",
    metaDescription:
      "The last page of your book is the cheapest reader-acquisition channel you own. How to structure back matter, reader magnets and a first welcome sequence.",
    category: "Marketing",
    date: "April 2, 2026",
    iso: "2026-04-02",
    read: "7 min",
    excerpt:
      "The reader who just finished your book is the most likely person on earth to buy the next one. Capture them on the final page.",
    intro:
      "Ad platforms rent you attention; an email list is attention you own. For a working author it is the single asset that makes book two easier to launch than book one.",
    sections: [
      {
        heading: "Put the offer where attention peaks",
        body: [
          "Place the sign-up immediately after the last line of the story or final chapter — before acknowledgements, before the about-the-author page. That is the moment of maximum goodwill.",
        ],
      },
      {
        heading: "Offer something only a reader of this book wants",
        body: [
          "A deleted chapter, an epilogue, a character dossier, the worksheet version of your framework. Generic newsletter invitations convert at a fraction of the rate of a specific, book-native bonus.",
        ],
      },
      {
        heading: "Make the link typable and trackable",
        body: [
          "Print readers cannot tap. Use a short, memorable URL on its own line, and a different one in the ebook so you can attribute the format.",
        ],
      },
      {
        heading: "Write four welcome emails, then stop worrying",
        body: [
          "Deliver the bonus, tell the story behind the book, ask for a review, then introduce what is next. Everything after that can be monthly and informal.",
          "Author websites and launch email sequences are included in our author branding and marketing work.",
        ],
      },
    ],
    related: [
      { label: "Book marketing services", to: "/book-marketing-services" },
      { label: "Book a free consultation", to: "/consultation" },
      { label: "About Self Publication Agency", to: "/about" },
    ],
    relatedPosts: ["amazon-bestseller-category-strategy", "memoir-market-shifts"],
  },
  {
    slug: "memoir-market-shifts",
    title: "Why Memoir Sells: Three Market Shifts in 2026",
    h1: "Why memoir sells: three market shifts in 2026",
    metaTitle: "Why Memoir Sells in 2026: Three Market Shifts | Self Publication Agency",
    metaDescription:
      "Short-form discovery, the expertise-plus-story book, and audio-first readers are reshaping memoir demand. What it means for authors publishing now.",
    category: "Industry",
    date: "March 22, 2026",
    iso: "2026-03-22",
    read: "9 min",
    excerpt:
      "Memoir has quietly become one of the strongest-performing independent categories. Three structural shifts explain it.",
    intro:
      "Memoir used to require a platform before a publisher would look at you. Independent publishing removed the gatekeeper, and three market changes have made the category unusually receptive to first-time authors.",
    sections: [
      {
        heading: "Short-form video is a memoir discovery engine",
        body: [
          "A ninety-second personal story travels further than any ad. Authors who can tell one compelling episode on video convert viewers into readers at rates paid acquisition cannot match.",
        ],
      },
      {
        heading: "The expertise-plus-story hybrid outsells pure how-to",
        body: [
          "Readers increasingly want the practitioner's account, not the abstracted framework. Business, medical and recovery memoirs that carry a method inside a narrative sell to two audiences at once.",
        ],
      },
      {
        heading: "Audio-first readers reward a strong voice",
        body: [
          "Memoir is the best-performing audiobook category per title. Writing with narration in mind — shorter sentences, clear scene breaks — pays back directly, and audio formatting is part of our Best Seller Suite.",
        ],
      },
    ],
    related: [
      { label: "Book publishing services", to: "/book-publishing-services" },
      { label: "Best Seller Suite and packages", to: "/publishing-packages" },
      { label: "Book editing services", to: "/book-editing-services" },
    ],
    relatedPosts: ["four-pass-editing-framework", "cover-design-at-thumbnail-size"],
  },
];

export function getPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
