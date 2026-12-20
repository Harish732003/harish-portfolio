export type CaseStudyCategory = 'All' | 'SEO & GEO' | 'Lead Gen & Ops' | 'Web & Apps'

export interface CaseStudy {
  id: string
  index: string
  title: string
  subtitle: string
  tag: string
  categories: Exclude<CaseStudyCategory, 'All'>[]
  metricNumber: number
  metricPrefix?: string
  metricSuffix?: string
  metricLabel: string
  secondaryStat?: {
    number: number
    suffix: string
    label: string
  }
  problem: string
  whatIDid: string
  result: string
  tools: string[]
  links?: {
    label: string
    href: string
  }[]
}

export interface ExperienceDetail {
  label: string
  text: string
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  location?: string
  context: string
  detailsHeading: string
  details: ExperienceDetail[]
  flowHeading: string
  flowSteps: string[]
  achievements: string[]
}

export interface Pillar {
  index: string
  title: string
  description: string
  key: 'search' | 'sparkles' | 'workflow' | 'fileText'
  focusTags: string[]
}

export interface SprintStep {
  number: string
  title: string
  description: string
  output: string
}

export interface StackTool {
  name: string
  short: string
  icon: string
  group: string
}

export interface StackGroup {
  category: string
  description: string
  items: StackTool[]
}

export interface FlyerItem {
  id: string
  title: string
  category: string
  src: string
}

export const PORTFOLIO_CONFIG = {
  name: 'Harish Kumar R',
  primaryTitle: 'SEO, GEO (AI Search) and Marketing Operations Specialist',
  location: 'Chennai, Tamil Nadu, India',
  workPreference: '100% Remote India / Global Overlap or Coimbatore On-Site',
  experienceLevel: '~2 Years Hands-On (Full-Time + Internships)',
  education: {
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    year: '2024',
    summary:
      'Information retrieval, vector search, and ML basics directly guide how I structure pages for AI citations (GEO/AEO) and build automated marketing workflows at minimal software cost.',
  },
  contact: {
    email: 'harishchronaze@gmail.com',
    phone: '+91 8508888500',
    whatsappUrl: 'https://wa.me/918508888500',
    linkedinUrl: 'https://www.linkedin.com/in/harish-kumar666/',
    liveSiteUrl: 'https://www.orglinked.com',
    resumeUrl: './Harish-Kumar-R-SEO.pdf',
    resumeFilename: 'Harish-Kumar-R-SEO.pdf',
  },
  navLinks: [
    { label: 'Work', href: '#work' },
    { label: 'Approach', href: '#approach' },
    { label: 'Experience', href: '#experience' },
    { label: 'Stack', href: '#stack' },
    { label: 'Flyers', href: '#samples' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    subheadline:
      'SEO, GEO (AI search), zero-cost B2B lead enrichment, website builds, and workflow automation. B.Tech in AI & Data Science with ~2 years of hands-on execution.',
    metrics: [
      { value: 5000, suffix: '+', label: 'Qualified leads enriched in 3 months at ₹0 tool cost' },
      { value: 89, suffix: '%', label: 'Verified success ratio on LinkedIn gated data' },
      { value: 30, prefix: '+', suffix: '%', label: 'Organic traffic growth at Elint Systems' },
      { value: 0, prefix: '₹', suffix: '', label: 'Tool cost to build and launch orglinked.com' },
    ],
  },
  pillars: [
    {
      index: '01',
      title: 'Technical & On-Page SEO',
      description:
        'Site architecture, clean URLs, crawl and index fixes in Google Search Console, JSON-LD schema, Core Web Vitals, internal linking, and local Google Business Profile setup.',
      key: 'search',
      focusTags: ['GSC', 'JSON-LD', 'Core Web Vitals', 'GBP'],
    },
    {
      index: '02',
      title: 'GEO & AI Search Visibility',
      description:
        'Structuring pages so ChatGPT, Perplexity, Gemini, Claude, and Google AI Overviews cite the brand. Answer-first headings, entity consistency, comparison pages, and listicle outreach.',
      key: 'sparkles',
      focusTags: ['ChatGPT', 'Perplexity', 'Gemini', 'Claude'],
    },
    {
      index: '03',
      title: 'Lead Enrichment & Automation',
      description:
        'Zero-cost gated B2B lead discovery and phone/email enrichment pipelines, plus n8n, Make, Google Apps Script, and Zoho Deluge automation across CRM, Recruit, Flow, and Desk.',
      key: 'workflow',
      focusTags: ['Apollo.io', 'Clay', 'PhantomBuster', 'Zoho'],
    },
    {
      index: '04',
      title: 'B2B Content & Brand Collateral',
      description:
        'Buyer-intent website copy, technical SEO blogs, customer case studies, daily LinkedIn management, and clean marketing flyers and brochures designed in Canva.',
      key: 'fileText',
      focusTags: ['Copywriting', 'Case Studies', 'LinkedIn', 'Canva'],
    },
  ] as Pillar[],
  caseStudies: [
    {
      id: 'linkedin-lead-gen',
      index: '01',
      title: 'Zero-Cost B2B Lead Generation & Enrichment Engine',
      subtitle: 'Gated LinkedIn prospecting with phone & email enrichment',
      tag: 'Lead Gen & Enrichment',
      categories: ['Lead Gen & Ops'],
      metricNumber: 5000,
      metricSuffix: '+',
      metricLabel: 'Qualified leads enriched in 3 months',
      secondaryStat: {
        number: 89,
        suffix: '%',
        label: 'Success ratio at ₹0 paid tool cost',
      },
      problem:
        'Outbound teams needed high-volume, accurate decision-maker contacts (emails and phone numbers) from gated platforms like LinkedIn without paying for expensive SaaS enrichment subscriptions.',
      whatIDid:
        'Chained free-tier workflows and custom enrichment logic across LinkedIn Sales Navigator, Serper.dev, Apollo.io, PhantomBuster, Clay, and Google Apps Script to extract, verify, deduplicate, and structure prospect profiles with phone numbers and emails at ₹0 recurring premium tool cost.',
      result:
        'Delivered 5,000+ qualified B2B leads within 3 months with an 89% verification success ratio, including direct emails and phone numbers pulled from gated platforms at zero paid enrichment cost.',
      tools: [
        'LinkedIn Sales Navigator',
        'Apollo.io',
        'PhantomBuster',
        'Clay',
        'Serper.dev',
        'Google Apps Script',
        'Google Sheets',
      ],
    },
    {
      id: 'elint-systems',
      index: '02',
      title: 'Elint Systems: +30% Organic Traffic Growth',
      subtitle: 'Commercial keyword capture and full-site content rewrite',
      tag: 'SEO & Content',
      categories: ['SEO & GEO'],
      metricNumber: 30,
      metricPrefix: '+',
      metricSuffix: '%',
      metricLabel: 'Organic web traffic increase',
      problem:
        'Product pages were written around internal specs instead of real buyer queries, leaving high-intent generator-monitoring keywords uncaptured.',
      whatIDid:
        'Ran competitor content-gap research, rewrote the full website copy around buyer intent, fixed meta titles, descriptions, headings, and internal links, and published 3 technical SEO articles, a blog, and a customer case study.',
      result:
        'Achieved a 30% increase in organic web traffic and stronger visibility across commercial search terms.',
      tools: [
        'Technical SEO',
        'On-Page SEO',
        'Competitor Gap Analysis',
        'Website Copywriting',
        'Case Studies',
      ],
    },
    {
      id: 'orglinked',
      index: '03',
      title: 'Org Linked (orglinked.com): Zero-Cost Build & Resume Ops',
      subtitle: 'From blank repo to live corporate site with automated intake',
      tag: 'SEO, Web & Automation',
      categories: ['SEO & GEO', 'Web & Apps', 'Lead Gen & Ops'],
      metricNumber: 0,
      metricPrefix: '₹',
      metricLabel: 'Recurring software tool cost',
      problem:
        'Needed a fast corporate web presence, local search visibility, and an automated candidate intake workflow without recurring SaaS overhead.',
      whatIDid:
        'Built and launched orglinked.com from scratch using HTML, CSS, and JavaScript. Set up clean URLs, on-page SEO, local entity signals, Google Business Profile verification, and ongoing Google Search Console monitoring. Built a custom resume intake and tracking pipeline using Google Apps Script, Google Drive, Google Sheets, and Gmail.',
      result:
        'Live production site launched at ₹0 tool cost with automated candidate tracking and active GSC and GBP monitoring.',
      tools: [
        'HTML',
        'CSS',
        'JavaScript',
        'Google Search Console',
        'GBP',
        'Google Apps Script',
        'Sheets & Drive',
      ],
      links: [
        {
          label: 'Visit orglinked.com',
          href: 'https://www.orglinked.com',
        },
      ],
    },
    {
      id: 'geo-system',
      index: '04',
      title: 'GEO & AI Search Visibility System',
      subtitle: 'Retrieval-ready structure for modern AI answer engines',
      tag: 'GEO & AEO',
      categories: ['SEO & GEO'],
      metricNumber: 5,
      metricSuffix: ' Engines',
      metricLabel: 'ChatGPT, Perplexity, Gemini, Claude, AI Overviews',
      problem:
        'Traditional long-form SEO posts lose visibility when buyers ask ChatGPT, Perplexity, Claude, or Google AI Overviews for direct recommendations.',
      whatIDid:
        'Applied AI and Data Science retrieval fundamentals to content structure. Removed filler intros, placed concise direct answers under H2 and H3 buyer questions, implemented JSON-LD schema, standardized brand entities, and paired on-site pages with third-party listicle outreach.',
      result:
        'Repeatable SEO and GEO audit framework adaptable across B2B SaaS and Shopify/e-commerce stores.',
      tools: [
        'GEO / AEO',
        'JSON-LD Schema',
        'Entity SEO',
        'Answer-First Structure',
        'Digital PR',
      ],
    },
    {
      id: 'optimuss-orglinked',
      index: '05',
      title: 'Optimuss Orglinked: Internal KPI & Operations Web App',
      subtitle: 'Attendance, task, and KPI dashboard built with React and Supabase',
      tag: 'Web & Apps',
      categories: ['Web & Apps'],
      metricNumber: 1,
      metricSuffix: ' Workspace',
      metricLabel: 'Replaced scattered manual sheets',
      problem:
        'Team attendance, daily tasks, and KPI tracking were scattered across manual sheets.',
      whatIDid:
        'Built an internal employee KPI, attendance, and task monitoring web application using React, Vite, and Supabase.',
      result: 'Centralized daily tracking and reporting inside one clean internal dashboard.',
      tools: ['React', 'Vite', 'Supabase', 'Internal Ops UI'],
    },
    {
      id: 'zoho-ecosystem',
      index: '06',
      title: 'Zoho Ecosystem & Cross-Module Sync Automation',
      subtitle: 'CRM, Recruit, Flow, Desk, and Deluge orchestration',
      tag: 'Automation & Ops',
      categories: ['Lead Gen & Ops'],
      metricNumber: 4,
      metricSuffix: ' Modules',
      metricLabel: 'Synced automatically via Deluge and Flow',
      problem:
        'Manual CRM-to-ATS updates and repetitive handoffs across recruitment and support slowed down daily delivery.',
      whatIDid:
        'Administered Zoho One (CRM, Recruit, Flow, Desk, People, Mail, Cliq), wrote Zoho Deluge scripts for cross-module stage syncing, documented team SOPs, and connected daily outreach pipelines.',
      result:
        'Faster operations, cleaner stage tracking across teams, and reusable outreach SOPs directly transferable to link building and digital PR.',
      tools: ['Zoho CRM', 'Zoho Recruit', 'Zoho Flow', 'Zoho Desk', 'Zoho Deluge', 'n8n'],
    },
  ] as CaseStudy[],
  sprintSteps: [
    {
      number: '01',
      title: 'Audit & Baseline',
      description:
        'Crawl health, GSC impressions and drops, GA4 conversions, competitor gaps, and AI citation checks across ChatGPT, Perplexity, and AI Overviews.',
      output: 'Baseline Sheet & Gap List',
    },
    {
      number: '02',
      title: 'Technical & Entity Fix',
      description:
        'Indexing blockers, canonicals, URL hygiene, JSON-LD schema markup, internal links, and local GBP alignment.',
      output: 'Clean Crawl + Schema',
    },
    {
      number: '03',
      title: 'Ship & Optimize',
      description:
        'Commercial landing pages, comparison pages, answer-first blogs, and off-page outreach or listicle placements.',
      output: 'Live Pages & Citations',
    },
    {
      number: '04',
      title: 'Plain-English Reporting',
      description:
        'Weekly updates covering four things only: what shipped, what moved, what slipped, and what gets fixed next.',
      output: '4-Line Status Loop',
    },
  ] as SprintStep[],
  experience: [
    {
      role: 'Digital Marketing Executive',
      company: 'ORG LINKED India Pvt. Ltd.',
      period: 'Jul 2025 - Present',
      location: 'Chennai',
      context:
        'Org Linked is a technical recruitment firm hiring across Aerospace, Automotive, Semiconductor, Civil/BIM, and Engineering roles in the UK, India, and Sri Lanka. They needed a live company website, steady organic visibility, active LinkedIn presence, and cleaner internal operations without spending heavily on outside agencies or extra SaaS tools.',
      detailsHeading: 'What I actually do here',
      details: [
        {
          label: 'Website Build & Technical SEO',
          text: 'Built and launched orglinked.com from scratch using HTML, CSS, and JavaScript (covering Home, Jobs, Sectors, Career Guidance, Resume Upload, and Contact pages). Set up clean URLs, on-page SEO, local entity signals, and Google Business Profile verification. I check Google Search Console regularly to catch indexing issues, track impressions, and update pages when rankings slip.',
        },
        {
          label: 'Automation & Internal Tools',
          text: 'Instead of letting the team sort resumes and tracker sheets manually, I built a Google Apps Script pipeline connecting the website form directly to Google Drive, Google Sheets, and email alerts. I also built Optimuss Orglinked, an internal React, Vite, and Supabase web app to track daily employee activity and KPIs.',
        },
        {
          label: 'CRM, ATS & B2B Outbound Ops',
          text: "I manage the company's Zoho One stack (CRM, Recruit, People, Mail, Cliq) and Microsoft 365 setup. I set up a 7-tag lead tracking system, custom hiring-volume scoring fields, and Zoho Deluge sync scripts to keep CRM deals aligned with Recruit job openings. Alongside ops, I run daily B2B prospecting and contact enrichment using Apollo.io, PhantomBuster, LinkedIn Sales Navigator, and Serper.dev.",
        },
        {
          label: 'Content & Brand Execution',
          text: 'I run the full company LinkedIn page, writing daily CIPD-level B2B articles, and design recruitment flyers, carousels, and brochures in Canva whenever hiring drives need quick visual assets.',
        },
      ],
      flowHeading: 'How I built the flow',
      flowSteps: [
        'Zero-Cost Web Build (HTML/CSS/JS)',
        'GSC & Local GBP Setup',
        'Automated Resume Intake (Apps Script + Drive + Sheets)',
        'Daily LinkedIn + Outbound Prospecting',
        'Zoho CRM/Recruit Tracking',
      ],
      achievements: [
        'Built and shipped orglinked.com end to end at ₹0 software/tool cost, owning everything from frontend code to Search Console indexing.',
        'Replaced manual resume handling with an automated website-to-Drive-and-Sheets intake pipeline.',
        'Shipped an internal KPI and activity tracking web app (React, Vite, Supabase) used for daily operations.',
        'Standardized sales and delivery workflows by rolling out a 7-tag CRM lead system, custom scoring fields, and consolidated departmental SOPs.',
        'Kept a consistent daily LinkedIn publishing rhythm while running B2B lead sourcing across four technical engineering sectors.',
      ],
    },
    {
      role: 'Digital Marketing Content Creator / SEO Specialist',
      company: 'Elint Systems',
      period: 'Feb 2025 - May 2025',
      context:
        'Elint Systems builds industrial IoT and diesel generator monitoring products (Elint DG Monitoring). Their site pages were written like internal product brochures rather than answering what plant managers and B2B buyers actually type into Google.',
      detailsHeading: 'What I actually did here',
      details: [
        {
          label: 'Competitor Gap Research',
          text: 'Audited direct competitors to find the exact commercial keywords, technical buyer questions, and product topics they ranked for that Elint Systems was missing.',
        },
        {
          label: 'Website Copy & On-Page Fixes',
          text: 'Rewrote the main website copy around real customer problems instead of vague feature lists. Fixed meta titles, meta descriptions, heading hierarchy (H1-H3), and internal links between core product pages and supporting content.',
        },
        {
          label: 'Technical Content & Proof Assets',
          text: 'Researched and wrote 3 technical SEO articles, a blog post, and a detailed customer case study built to capture high-intent search queries and help sales teams explain product value.',
        },
      ],
      flowHeading: 'How I ran the flow',
      flowSteps: [
        'Competitor Keyword Gap Check',
        'Commercial Intent Mapping',
        'Core Website Copy & On-Page Rewrite',
        'Technical Blogs & Case Study Publishing',
        'Traffic Tracking',
      ],
      achievements: [
        'Grew organic website traffic by 30% through targeted competitor gap research, core page rewrites, and technical SEO content.',
        'Delivered a full website copy overhaul plus 3 SEO articles, a blog, and a B2B case study within a 4-month sprint.',
        'Shifted product pages from technical jargon to buyer-focused positioning structured for both Google search and AI answer snippets.',
      ],
    },
    {
      role: 'Digital Marketing & QA Assistant (Intern)',
      company: 'Nucaza Innovations Pvt. Ltd.',
      period: 'Jul 2024 - Oct 2024',
      context:
        'This was my entry point into live production websites, sitting right between digital marketing analytics and basic quality assurance.',
      detailsHeading: 'What I actually did here',
      details: [
        {
          label: 'Analytics & User Behavior',
          text: 'Tracked visitor paths, bounce points, and page performance inside Google Analytics (GA4) to see where users dropped off instead of guessing.',
        },
        {
          label: 'A/B Testing & Content Outlines',
          text: 'Supported A/B tests on page layouts and messaging to see which variations held attention better, and prepared structured keyword outlines for upcoming SEO content.',
        },
        {
          label: 'Reporting & QA Checks',
          text: 'Tested pages before publishing to catch broken elements or tracking slips, and put together clear weekly performance reports so the team knew what changed each week.',
        },
      ],
      flowHeading: 'How I ran the flow',
      flowSteps: [
        'GA4 Behavior Tracking',
        'Keyword Outline Prep',
        'Pre-Launch QA Check',
        'A/B Test Execution',
        'Weekly Performance Report',
      ],
      achievements: [
        'Built a repeatable weekly analytics reporting habit that gave the team plain numbers instead of raw dashboard screenshots.',
        'Combined QA testing with GA4 tracking so broken layouts and missed events were caught before campaigns went live.',
        'Turned keyword research into ready-to-write SEO outlines that sped up content production.',
      ],
    },
    {
      role: 'Frontend Development Intern',
      company: 'Gateway Solutions',
      period: 'Internship',
      context:
        'Coming out of a B.Tech in AI and Data Science, I wanted real frontend coding experience so I could build and fix web pages myself instead of relying on other people.',
      detailsHeading: 'What I actually did here',
      details: [
        {
          label: 'Frontend Builds',
          text: 'Coded responsive web pages and UI components from scratch using HTML, CSS, and JavaScript.',
        },
        {
          label: 'Code Hygiene',
          text: 'Focused on clean DOM structure, mobile responsiveness, and fast-loading layouts: the exact technical base I now use to build SEO-ready websites, inspect crawl issues, and write JSON-LD schema without waiting on a developer.',
        },
      ],
      flowHeading: 'How I ran the flow',
      flowSteps: [
        'UI Layout Breakdown',
        'Clean HTML/CSS Structure',
        'JavaScript Interactivity',
        'Mobile & Browser Testing',
      ],
      achievements: [
        'Built responsive frontend components in HTML, CSS, and JavaScript that formed the technical foundation for later building orglinked.com solo.',
        'Gained hands-on fluency in reading and editing raw page code, which directly speeds up technical SEO audits and Core Web Vitals fixes today.',
      ],
    },
  ] as ExperienceItem[],
  stackGroups: [
    {
      category: 'Lead Gen & Enrichment',
      description: 'Zero-cost enrichment, email discovery & LinkedIn prospecting',
      items: [
        { name: 'Apollo.io', short: 'Apollo.io', icon: './tools/apollo.webp', group: 'Lead Gen' },
        { name: 'ContactOut', short: 'ContactOut', icon: './tools/contactout.webp', group: 'Lead Gen' },
        { name: 'EmailAwesome', short: 'EmailAwesome', icon: './tools/emailawesome.webp', group: 'Lead Gen' },
        { name: 'PhantomBuster', short: 'PhantomBuster', icon: './tools/phantombuster.webp', group: 'Lead Gen' },
        { name: 'Clay', short: 'Clay', icon: './tools/clay.webp', group: 'Lead Gen' },
      ],
    },
    {
      category: 'Zoho & Automation',
      description: 'CRM, ATS, ticketing, flows & script orchestration',
      items: [
        { name: 'Zoho CRM', short: 'Zoho CRM', icon: './tools/zoho-crm.webp', group: 'Zoho & Auto' },
        { name: 'Zoho Recruit', short: 'Zoho Recruit', icon: './tools/zoho-recruit.webp', group: 'Zoho & Auto' },
        { name: 'Zoho Flow', short: 'Zoho Flow', icon: './tools/zoho-flow.webp', group: 'Zoho & Auto' },
        { name: 'Zoho Desk', short: 'Zoho Desk', icon: './tools/zoho-desk.webp', group: 'Zoho & Auto' },
        { name: 'Zoho Sheet', short: 'Zoho Sheet', icon: './tools/zoho-sheet.webp', group: 'Zoho & Auto' },
        { name: 'n8n', short: 'n8n', icon: './tools/n8n.webp', group: 'Zoho & Auto' },
        { name: 'Microsoft Power Automate', short: 'Power Automate', icon: './tools/power-automate.webp', group: 'Zoho & Auto' },
        { name: 'Google Apps Script', short: 'Apps Script', icon: './tools/apps-script.webp', group: 'Zoho & Auto' },
      ],
    },
    {
      category: 'AI Models & Agentic Tools',
      description: 'GEO citation audits, research agents & daily AI workflows',
      items: [
        { name: 'ChatGPT', short: 'ChatGPT', icon: './tools/chatgpt.webp', group: 'AI Stack' },
        { name: 'Google Gemini', short: 'Gemini', icon: './tools/antigravity.webp', group: 'AI Stack' },
        { name: 'Claude', short: 'Claude', icon: './tools/claude.webp', group: 'AI Stack' },
        { name: 'Qwen', short: 'Qwen', icon: './tools/qwen.webp', group: 'AI Stack' },
        { name: 'Google Antigravity', short: 'Antigravity', icon: './tools/gemini.webp', group: 'AI Stack' },
        { name: 'Manus', short: 'Manus', icon: './tools/manus.webp', group: 'AI Stack' },
        { name: 'Microsoft Copilot', short: 'Copilot', icon: './tools/copilot.webp', group: 'AI Stack' },
      ],
    },
    {
      category: 'SEO, Analytics & Build',
      description: 'Search console, tracking, spreadsheets, code & databases',
      items: [
        { name: 'Google Search Console (GSC)', short: 'GSC', icon: './tools/gsc.webp', group: 'SEO & Build' },
        { name: 'Google Tag Manager', short: 'GTM', icon: './tools/gtm.webp', group: 'SEO & Build' },
        { name: 'Google Analytics', short: 'Analytics', icon: './tools/ga.webp', group: 'SEO & Build' },
        { name: 'Microsoft Excel', short: 'Excel', icon: './tools/excel.webp', group: 'SEO & Build' },
        { name: 'Google Docs', short: 'Docs', icon: './tools/docs.webp', group: 'SEO & Build' },
        { name: 'Python', short: 'Python', icon: './tools/python.webp', group: 'SEO & Build' },
        { name: 'Supabase', short: 'Supabase', icon: './tools/supabase.webp', group: 'SEO & Build' },
        { name: 'GitHub', short: 'GitHub', icon: './tools/github.webp', group: 'SEO & Build' },
        { name: 'Git', short: 'Git', icon: './tools/git.webp', group: 'SEO & Build' },
      ],
    },
  ] as StackGroup[],
  flyers: [
    { id: '01', title: 'Architecture Design', category: 'Engineering', src: './flyers/flyer-01.webp' },
    { id: '02', title: 'BDA UK Market', category: 'International Hiring', src: './flyers/flyer-02.webp' },
    { id: '03', title: 'BDE Campaign', category: 'Sales Hiring', src: './flyers/flyer-03.webp' },
    { id: '04', title: 'Business Development Executive', category: 'Sales Hiring', src: './flyers/flyer-04.webp' },
    { id: '05', title: 'Business Development Interns', category: 'Campus & Interns', src: './flyers/flyer-05.webp' },
    { id: '06', title: 'Digital Marketing Intern', category: 'Marketing Hiring', src: './flyers/flyer-06.webp' },
    { id: '07', title: 'Facade Engineer', category: 'Engineering', src: './flyers/flyer-07.webp' },
    { id: '08', title: 'DFT Engineer', category: 'Semiconductor', src: './flyers/flyer-08.webp' },
    { id: '09', title: 'Sales Executive', category: 'Sales Hiring', src: './flyers/flyer-09.webp' },
    { id: '10', title: 'SOCIP Campaign', category: 'Brand Collateral', src: './flyers/flyer-10.webp' },
    { id: '11', title: 'Technical HR', category: 'HR Hiring', src: './flyers/flyer-11.webp' },
    { id: '12', title: 'Technical Recruiter', category: 'Recruitment', src: './flyers/flyer-12.webp' },
  ] as FlyerItem[],
}
