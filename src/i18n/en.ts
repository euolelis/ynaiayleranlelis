import type { LocaleContent } from './types';
import { faqItemsEn } from '../data/faq.en';

export const en: LocaleContent = {
  locale: 'en',
  htmlLang: 'en',
  ogLocale: 'en_US',
  pathPrefix: '/en',
  flag: 'us',
  languageName: 'English',
  meta: {
    title: 'Ynaia Yleran Lelis | Technology Operations and Delivery',
    description:
      'Ynaia Yleran Lelis (Lelis) leads technology operations and delivery: mission-critical airline systems, digital products built from scratch and applied AI.',
    jobTitle: 'Technology Operations and Delivery Leader',
    ogImageAlt: 'Ynaia Yleran Lelis, Technology Operations and Delivery Leader',
    personDescription:
      'Ynaia Yleran Lelis is a professional with more than 15 years in technology and a technology operations and delivery leader working across the full cycle: mission-critical systems operation and contract management in the airline sector, end-to-end delivery of digital products from scratch (such as a sports platform and a solar energy project) and parallel consulting with AI applied to customer service and to the daily routine of companies, with the final decision always in human hands.',
  },
  ui: {
    mainNav: 'Main navigation',
    navPillars: 'Pillars',
    navArticles: 'Articles & Cases',
    navFaq: 'FAQ',
    themeToggle: 'Toggle light/dark theme',
    languageSwitcher: 'Language',
    allTag: '#all',
  },
  hero: {
    name: 'Ynaia Yleran Lelis',
    paragraphs: [
      'For more than 15 years I have made sure technology works in favor of the business, from building new products to running systems that cannot go down.',
      "I build the bridge between what the company needs and what the technology team delivers. My job is to keep essential systems up without surprises, get new projects off the ground on the agreed deadline, and bring Artificial Intelligence into the routine to take repetitive work off the team's plate. Day to day, the team is who solves things; my role is to give direction, process and clarity on the numbers, and to keep clients and operations running predictably.",
    ],
  },
  cards: [
    { label: 'Experience', text: 'More than 15 years in technology, operations and delivery' },
    { label: 'Current operation', text: 'Mission-critical airline systems: SLA, cost and support team' },
    { label: 'Built from scratch', text: 'End-to-end apps and systems (sports and solar energy)' },
    { label: 'Consulting & AI', text: 'AI applied to customer service and to the daily business routine of companies' },
  ],
  articles: {
    kicker: 'Articles & Behind the Scenes',
    title: 'Behind the Scenes of Operations and Delivery',
    subtitle: 'What actually happens running a critical operation, products from scratch and AI applied to business.',
    items: [
      {
        date: 'Coming soon',
        category: 'Incident Management',
        title: 'A regulatory report came out empty for a month: why did the system never raise an alarm?',
        summary:
          'A cargo-per-flight regulatory report went out with zeros for every airport for a month, without a single error in the logs. Why four complaints never became one incident, what the production config was hiding and what became standard for the team.',
        tags: ['#operations', '#governance', '#aviation'],
      },
      {
        date: 'Coming soon',
        category: 'Governance & Scope',
        title: 'Bug or enhancement? The classic fight for anyone running an application support contract',
        summary:
          'When a behavior has lived in production for years and becomes an urgent incident on a Friday. How to use technical judgment to turn rework into an improvement proposal without burning the client relationship.',
        tags: ['#governance', '#scope', '#operations'],
      },
      {
        date: 'Coming soon',
        category: 'Products from Scratch',
        title: 'From paper to production: what changes between supporting legacy and delivering an app from scratch',
        summary:
          'Practical lessons from delivering a sports platform and a solar energy project end to end, controlling scope, deadlines and business expectations from day one.',
        tags: ['#digital-products', '#delivery', '#operations'],
      },
      {
        date: 'Coming soon',
        category: 'AI & Legacy',
        title: 'How we pulled hundreds of business rules out of undocumented legacy code',
        summary:
          'Old systems almost never have an up-to-date manual. What we did with AI to map the real behavior straight from the code and stop depending on the memory of one or two people on the team.',
        tags: ['#applied-ai', '#legacy-systems'],
      },
      {
        date: 'Coming soon',
        category: 'Business & AI',
        title: 'AI in customer service and daily routines: what works outside the lab',
        summary:
          'In a mission-critical aviation operation and in parallel consulting with companies, hallucination is expensive. How to design practical workflows while keeping the final decision always in human hands.',
        tags: ['#applied-ai', '#consulting', '#aviation'],
      },
    ],
  },
  pillars: {
    kicker: 'Full cycle',
    title: 'The 3 pillars of delivery',
    items: [
      {
        number: '01',
        title: 'Mission-critical operations and contract management',
        subtitle: 'SLA, deadlines, cost and scope under control',
        description:
          "In the main airline operation, I am accountable for keeping critical systems up and for the contract delivering results every month. I take care of SLA, deadlines, cost, contracted capacity, the monthly results report and alignment with the client's leadership. I know code, logs and databases well enough to prioritize, measure risk and tell a bug from an enhancement without needing a translator. The team is who investigates and solves: I structure the root cause analysis, remove blockers and make sure what we learn becomes process.",
        items: [
          'Management of SLA, deadlines, cost, contracted capacity and sizing of the support team',
          "Monthly results report and straight talk with the client's leadership",
          'Technical judgment for priority and risk, root cause analysis as a process, and scope defense',
        ],
      },
      {
        number: '02',
        title: 'Delivering digital products from scratch',
        subtitle: 'From business discovery to production',
        description:
          'With more than 15 years in the field, my experience is not limited to keeping legacy running. I have led and delivered complete apps and systems from scratch, connecting business rules, architecture, the development team and a real launch date. End-to-end deliveries include a sports platform and a solar energy project.',
        items: [
          'Conception, scope, execution and go-live, end to end',
          'Sports platform: a digital product built from scratch all the way to the end user',
          'Solar energy project: a system designed for real business operation and control',
        ],
      },
      {
        number: '03',
        title: 'Business leadership and applied AI',
        subtitle: 'In the critical operation and in the parallel consulting practice',
        description:
          'I use AI where it removes friction from the operation and produces measurable business results, with the final decision always in human hands. In the critical operation, I set up AI-assisted ticket diagnosis, intake triage between bug and enhancement, and the mapping of hundreds of business rules straight from undocumented legacy code. In parallel, I run a consulting practice helping companies put AI into customer service and daily routines.',
        items: [
          'AI-assisted ticket diagnosis and intake triage, with the final decision always in human hands',
          'A base of hundreds of business rules extracted from the code and used by the whole team',
          'Parallel consulting: AI applied to customer service and to the daily operations of companies',
        ],
      },
    ],
  },
  faq: {
    kicker: 'FAQ',
    title: 'Frequently asked questions',
    items: faqItemsEn,
  },
  allTags: [
    '#operations',
    '#governance',
    '#digital-products',
    '#applied-ai',
    '#consulting',
    '#legacy-systems',
    '#aviation',
    '#scope',
    '#delivery',
  ],
};
