// Every visible string and every link on the site lives here.
// An empty link renders nothing: no icon, no button, no card.

export const links = {
  youtube: "", // not created yet
  tiktok: "", // not created yet
  instagram: "", // not created yet
  github: "https://www.github.com/4us9",
  linkedin: "https://www.linkedin.com/in/austinpang9",
  email: "mailto:austinpang19@gmail.com",
};

export type Platform = keyof typeof links;

export const platformNames: Record<Platform, string> = {
  youtube: "YouTube",
  tiktok: "TikTok",
  instagram: "Instagram",
  github: "GitHub",
  linkedin: "LinkedIn",
  email: "Email",
};

export const metadata = {
  url: "https://austinpang.com",
  title: "Austin Pang",
  description:
    "I build AI tools and show the work, including what broke. Final-year computer science student at the University of Saskatchewan.",
  image: { url: "/icon.png", width: 192, height: 192, alt: "Austin Pang" },
};

export const nav = {
  label: "Main",
  projects: "Projects",
  findMe: "Find me",
  story: "Story",
  contact: "Message me",
};

export const hero = {
  eyebrow: "HELLO! 👋 I'M",
  name: "Austin Pang",
  line: "I build AI tools and show the work, including what broke.",
  highlight: "AI tools", // the part of `line` shown in sky blue
  secondLine:
    "Final-year computer science student at the University of Saskatchewan. I graduate in April 2027.",
  watchButton: "Watch the final term", // shows once links.youtube is set
  projectsButton: "See what I've built",
  contactButton: "Message me", // shows until links.youtube is set
  photo: { src: "/landing_page.jpeg", alt: "Austin Pang", width: 2316, height: 3088 },
};

// `count` is the part that counts up. Leave it out for text that stays still.
export type Fact = { before?: string; count?: number; after?: string; label: string };

// Dates are inclusive and read in the America/Regina time zone.
// The first phase that hasn't ended is shown. After the last one, the fact is hidden.
type TermPhase =
  | { until: string; text: string; label: string }
  | { until: string; weeksFrom: string; firstWeek: number };

export const term = {
  before: "Week ",
  after: " of 13",
  label: "of my final term",
  phases: [
    { until: "2027-01-05", text: "Jan 6", label: "my final term starts" },
    { until: "2027-02-14", weeksFrom: "2027-01-04", firstWeek: 1 },
    { until: "2027-02-21", text: "Break", label: "back Feb 22" },
    { until: "2027-04-08", weeksFrom: "2027-02-22", firstWeek: 7 },
    { until: "2027-04-30", text: "Finals", label: "last ones" },
  ] as TermPhase[],
};

// "term" is the calendar fact above.
export const facts: (Fact | "term")[] = [
  { before: "1st of ", count: 35, label: "Co.Hack 2026, with CrashCode" },
  "term",
  { count: 200000, after: "+", label: "views on one video, from my music and gaming days" },
];

export type Project = {
  id: string; // used in data-cta
  image: string;
  badge?: string; // the big win strip
  label?: string;
  title: string;
  does: string;
  did: string;
  result: string;
  tags: string[];
  links: { id: string; text: string; href: string }[]; // empty shows `launchingSoon`
};

export const projects = {
  heading: "What I've built",
  doesLabel: "What it does",
  didLabel: "What I did",
  resultLabel: "Result",
  launchingSoon: "🚀 Launching soon",
  // The first one is the full-width feature card.
  items: [
    {
      id: "crashcode",
      image: "/crashcode.png",
      badge: "1st place, Co.Hack 2026",
      title: "CrashCode: AI agents that test a website for accessibility",
      does: "Seven AI agents, each simulating a user with a disability, go through a real website in parallel browsers and report the accessibility issues they hit, with code fixes.",
      did: "I was on a team of four. I built the frontend, including the live view that streams each agent's cursor, clicks and reasoning while it works, and I pitched the live demo to the judges.",
      result: "1st place among 35 participants at Co.Hack, a 24-hour hackathon, in September 2026.",
      tags: ["React", "TypeScript", "Tailwind", "LLM Agents", "WebSockets"],
      links: [],
    },
    {
      id: "sentra",
      image: "/sentra.png",
      label: "PayPal AI Hackathon, Nov 2026. Solo project.",
      title: "Sentra: a firewall between AI agents and money",
      does: "An AI agent that can pay for things can be tricked by a web page into sending money where it shouldn't. Sentra sits between the agent and PayPal or Stripe. It checks every payment against limits a person set, blocks the ones that break them, and writes each decision to a hash-chained ledger.",
      did: "I built all of it: the four checks every payment goes through (schema, rules, anomaly, intent), the ledger and the dashboard.",
      result: "In the demo, a prompt-injected agent tries to send $5,000 to an unknown wallet, and the payment is blocked before it reaches the processor. No real money moves. PayPal runs in sandbox and Stripe in test mode.",
      tags: ["Next.js", "TypeScript", "Fastify", "Prisma", "PayPal", "Stripe", "MCP"],
      links: [
        { id: "demo", text: "Live demo", href: "https://sentra-x8zr.onrender.com" },
        { id: "video", text: "Watch the 2:15 demo", href: "https://youtu.be/4RoAkJbKLI4" },
        { id: "github", text: "GitHub", href: "https://github.com/4us9/sentra" },
      ],
    },
    {
      id: "dna",
      image: "/dna-ml.png",
      label: "Machine learning, May 2026. Personal project.",
      title: "DNA promoter classifier: 95% test accuracy",
      does: "Paste a DNA sequence of 50 base pairs or more and it tells you whether it's a promoter or not.",
      did: "I trained a Random Forest model on 6-mer features and built the web app around it with React and FastAPI.",
      result: "95% accuracy on the test set.",
      tags: ["React", "Tailwind", "FastAPI", "scikit-learn", "Python"],
      links: [{ id: "github", text: "GitHub", href: "https://github.com/4us9/dna-seq-classifier" }],
    },
  ] as Project[],
};

export const findMe = {
  heading: "Where to find me",
  // A card shows if any of its platforms has a link, with one button per link.
  cards: [
    {
      text: "My final term, one video a week. Each one covers something I built and how the week went.",
      buttons: [{ platform: "youtube", text: "Watch" }],
    },
    {
      text: "The short ones. An AI build one day, the gym another.",
      buttons: [
        { platform: "tiktok", text: "TikTok" },
        { platform: "instagram", text: "Instagram" },
      ],
    },
    {
      text: "The code for Sentra, the DNA classifier and whatever I build next.",
      buttons: [{ platform: "github", text: "GitHub" }],
    },
    {
      text: "The best place to reach me about work.",
      buttons: [{ platform: "linkedin", text: "LinkedIn" }],
    },
  ] as { text: string; buttons: { platform: Platform; text: string }[] }[],
};

export type StoryEntry = {
  when: string;
  title: string;
  line: string;
  icon: "video" | "award" | "cpu" | "growth" | "school";
  now?: { from: string; until: string }; // when to show the NOW mark
};

export const story = {
  heading: "How I got here",
  nowLabel: "NOW",
  entries: [
    {
      when: "2021 to 2024",
      title: "Content creator",
      line: "60+ music, gaming and comedy videos on YouTube, TikTok and Instagram. One reached 200,000+ views.",
      icon: "video",
    },
    {
      when: "Sept 2026",
      title: "1st place, Co.Hack",
      line: "Won with CrashCode, among 35 participants, in a 24-hour hackathon.",
      icon: "award",
    },
    {
      when: "Oct 2026 to now",
      title: "AI Automation Developer, EdVisingU",
      line: "Building AI automation for content and marketing.",
      icon: "cpu",
    },
    {
      when: "Nov 2026 to now",
      title: "Head of Growth, Covora AI Marketing",
      line: "I lead its brand and content.",
      icon: "growth",
    },
    {
      when: "Jan to Apr 2027",
      title: "Final term, University of Saskatchewan",
      line: "My last term of computer science.",
      icon: "school",
      now: { from: "2027-01-06", until: "2027-04-30" },
    },
  ] as StoryEntry[],
  certificates:
    "Certificates: Machine Learning Specialization (DeepLearning.AI), AWS Cloud Practitioner Essentials (AWS), Hands-on Introduction to Linux Commands and Shell Scripting (IBM), Claude Code in Action (Anthropic).",
};

export const contact = {
  heading: "Message me",
  text: "If you run a business and someone does the same task by hand every week, tell me what it is. I'm collecting real problems to build for.",
  secondLine: "For hiring, a talk, or a question about something I built, it's the same inbox.",
  button: "Email me",
};

export const footer = {
  location: "Saskatoon, Saskatchewan",
};
