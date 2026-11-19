// @ts-check
/**
 * Project registry. To add a project: append an object here — the grid,
 * the detail view and the highlight counters pick it up automatically.
 *
 * Feature status values:
 *   'live'      verified on the public deployment
 *   'progress'  being built
 *   'planned'   not started
 *   'scope'     part of the project's scope (set to live/progress/planned once confirmed)
 *   'built'     implemented — per the project's README, or confirmed by the author
 *
 * URLs: only real, user-supplied URLs are listed. null = not published.
 *
 * @typedef {'live'|'progress'|'planned'|'scope'|'built'} FeatureStatus
 * @typedef {{ text: string, status: FeatureStatus }} Feature
 * @typedef {{
 *   id: string, order: number, layout: 'ecosystem'|'split'|'wide'|'tile',
 *   name: string, alias?: string, kicker: string, summary: string,
 *   problem: string, features: Feature[], contribution: string[],
 *   tech: string[], status: { label: string, tone: 'live'|'build'|'quiet' },
 *   links: { github: string|null, live: string|null, liveLabel?: string, huggingface?: string|null },
 *   visual: string, hue: number, caveats?: string[], disclosure?: string, year?: string
 * }} Project
 */

/** @type {Project[]} */
export const projects = [
  {
    id: 'sri-anantha-cart',
    order: 1,
    layout: 'ecosystem',
    name: 'Sri Anantha Cart',
    kicker: 'Full-Stack E-Commerce & Quick-Commerce Platform',
    summary:
      'A devotional and pooja-products e-commerce platform built for online shopping and quick-commerce delivery, initially targeting Tirupati. A practical multi-application system: customer storefront, admin dashboard, backend API, background worker and a React Native app on PostgreSQL.',
    problem:
      'Pooja essentials are bought around fixed occasions and need to arrive quickly. The platform gives customers one storefront and gives the business one place to run catalogue, orders, payments and delivery, starting with Tirupati.',
    features: [
      { text: 'Product catalogue and discovery across pooja categories', status: 'live' },
      { text: 'Cart, wishlist, search and customer sign-in', status: 'live' },
      { text: 'Delivery PIN check for serviceability', status: 'live' },
      { text: 'Payment options: UPI, cards, netbanking and Cash on Delivery', status: 'live' },
      { text: 'Order tracking for customers', status: 'live' },
      { text: 'Google and OTP authentication workflows', status: 'built' },
      { text: 'Razorpay payment integration', status: 'built' },
      { text: 'Admin dashboard: inventory, catalogue and order management', status: 'built' },
      { text: 'Delivery-partner workflows and order status management', status: 'built' },
      { text: 'Location and pincode-based delivery', status: 'built' },
      { text: 'Returns and refunds', status: 'built' },
      { text: 'React Native mobile application', status: 'built' },
    ],
    contribution: [
      'Built in collaboration with one co-intern — a two-person team',
      'Multi-application architecture and how the apps connect',
      'Frontend and backend integration across storefront, admin and mobile',
      'Database design and migrations on PostgreSQL',
      'Google and OTP authentication workflows',
      'E-commerce flows and Razorpay payment integration',
      'Admin operations, delivery-partner workflows and returns',
      'Staging and deployment coordination',
      'Integration testing and debugging',
    ],
    tech: [
      'React / Next.js',
      'React Native',
      'Backend API',
      'Background worker',
      'PostgreSQL',
      'Supabase',
      'Authentication & authorization',
      'Razorpay',
      'Cloud deployment',
    ],
    status: { label: 'Live storefront', tone: 'live' },
    links: { github: null, live: 'https://www.sriananthacart.com', liveLabel: 'Visit live store' },
    visual: 'ecosystem',
    hue: 24,
    disclosure:
      'Client project built with one co-intern as a two-person team — not solely my work. Source, credentials and internal environments are private.',
    caveats: [
      'The panels in the showcase are illustrative mockups of each application, not screenshots.',
    ],
    year: 'Client project',
  },
  {
    id: 'ai-resume-ranker',
    order: 2,
    layout: 'split',
    name: 'AI Resume Ranker',
    alias: 'TalentLens',
    kicker: 'Resume screening dashboard',
    summary:
      'A Flask web app that screens PDF resumes against a job description. It extracts text, scores each resume for text similarity with TF-IDF and cosine similarity, and ranks the candidates with term-overlap explanations.',
    problem:
      'Reading a pile of resumes against one job description is slow and inconsistent. This gives a first-pass ranking with a visible reason (matching terms) behind every score.',
    features: [
      { text: 'Upload up to 20 PDF resumes per screening', status: 'built' },
      { text: 'Candidate ranking with filename search and score filters', status: 'built' },
      { text: 'Keyword-overlap explanations for each score', status: 'built' },
      { text: 'Saved screening sessions, candidate detail view and CSV export', status: 'built' },
      { text: 'JSON API, health-check endpoint and CI-run backend tests', status: 'built' },
    ],
    contribution: ['Personal project, built and deployed end to end.'],
    tech: ['Python', 'Flask', 'scikit-learn', 'TF-IDF', 'Cosine similarity', 'NLP', 'PyPDF2', 'SQLite', 'GitHub Actions', 'Render'],
    status: { label: 'Live demo', tone: 'live' },
    links: {
      github: 'https://github.com/gagan76565/ai-resume-ranker',
      live: 'https://ai-resume-ranker-lowa.onrender.com',
      liveLabel: 'Open live demo',
    },
    visual: 'ranking',
    hue: 190,
    caveats: [
      'The score measures text overlap only. It is not a hiring recommendation or a validated ATS score.',
      'Scanned or image-only PDFs need OCR, which the app does not perform.',
      'Hosted on a free tier — the first load may take a moment to wake.',
    ],
  },
  {
    id: 'eventpulse-ai',
    order: 3,
    layout: 'wide',
    name: 'EventPulse AI',
    kicker: 'Event feedback analysis',
    summary:
      'An AI-powered tool for event organisers: paste attendee comments or upload a CSV/TXT file of feedback, click Analyze, and get a quick summary of positive highlights, recurring complaints and overall sentiment.',
    problem:
      'After an event, feedback arrives as a long unstructured pile of comments. This turns it into a short readable summary an organiser can act on.',
    features: [
      { text: 'Paste comments directly or upload a CSV / TXT file', status: 'built' },
      { text: 'One-click Analyze producing a quick summary', status: 'built' },
      { text: 'Highlights of positives, recurring complaints and overall sentiment', status: 'built' },
    ],
    contribution: ['Personal project, deployed as a Hugging Face Space.'],
    tech: ['NLP', 'Sentiment analysis', 'Hugging Face Spaces'],
    status: { label: 'Live on Hugging Face', tone: 'live' },
    links: {
      github: null,
      live: 'https://huggingface.co/spaces/gagan76565/eventpulse-ai',
      liveLabel: 'Open the Space',
    },
    visual: 'sentiment',
    hue: 268,
    caveats: ['Spaces go to sleep when idle — you may need to press Restart on the Hugging Face page.'],
  },
  {
    id: 'janmitra-ai',
    order: 4,
    layout: 'tile',
    name: 'JanMitra AI',
    kicker: 'Government scheme discovery & citizen assistance',
    summary:
      'A citizen-focused AI application that helps people discover government schemes, understand eligibility and reach the right information, in English, Hindi and Telugu.',
    problem:
      'Government schemes are scattered, written in dense language, and hard to match to your own situation. JanMitra aims to match people to schemes and explain eligibility in plain words and their own language.',
    features: [
      { text: 'Government scheme discovery', status: 'scope' },
      { text: 'Eligibility assessment', status: 'scope' },
      { text: 'Multilingual support: English, Hindi and Telugu', status: 'scope' },
      { text: 'Retrieval-based information access (RAG over scheme data)', status: 'scope' },
      { text: 'AI-powered citizen guidance', status: 'scope' },
    ],
    contribution: ['Personal project.'],
    tech: ['React', 'FastAPI', 'PostgreSQL', 'pgvector', 'RAG', 'LLM integrations'],
    status: { label: 'Links not published yet', tone: 'quiet' },
    links: { github: null, live: null },
    visual: 'chat',
    hue: 160,
  },
  {
    id: 'triageflow-ai',
    order: 5,
    layout: 'tile',
    name: 'TriageFlow AI',
    kicker: 'Support-ticket triage dashboard',
    summary:
      'A Flask app that organises incoming support messages: it classifies each ticket, estimates urgency, suggests a team, flags similar existing tickets and stores everything for dashboard review.',
    problem:
      'Support inboxes mix billing, bugs and feature requests in one stream. Triage is repetitive; this automates the first pass and keeps a reviewable record.',
    features: [
      { text: 'Category prediction with a saved scikit-learn model and confidence score', status: 'built' },
      { text: 'Keyword-rule urgency levels and suggested team mapping', status: 'built' },
      { text: 'Similar-ticket detection using TF-IDF and cosine similarity', status: 'built' },
      { text: 'Dashboard with search, filters and resolve actions', status: 'built' },
      { text: 'Bulk CSV analysis (up to 500 tickets) with export', status: 'built' },
      { text: 'Google Forms / Sheets ingestion through an authenticated webhook', status: 'built' },
    ],
    contribution: ['Personal project, built and deployed end to end.'],
    tech: ['Python', 'Flask', 'scikit-learn', 'TF-IDF', 'SQLAlchemy', 'SQLite / PostgreSQL', 'Render'],
    status: { label: 'Live demo', tone: 'live' },
    links: {
      github: 'https://github.com/gagan76565/triageflow-ai',
      live: 'https://triageflow-ai.onrender.com',
      liveLabel: 'Open live demo',
    },
    visual: 'tickets',
    hue: 215,
    caveats: [
      'Urgency is keyword-based, and the confidence score is not a calibrated probability.',
      'No user authentication yet, so it should not be exposed with sensitive messages.',
    ],
  },
  {
    id: 'smartstock-ai',
    order: 6,
    layout: 'tile',
    name: 'SmartStock AI',
    kicker: 'Small-store inventory & restocking',
    summary:
      'A Flask web app for small-store inventory. It records stock and sales, summarises inventory health, estimates how long stock will last and suggests reorders from sales history and lead time.',
    problem:
      'Small shops decide what to reorder by gut feeling. This turns their own sales records into a simple, explainable restocking suggestion.',
    features: [
      { text: 'Dashboard: totals, low-stock count, sales and inventory-health summary', status: 'built' },
      { text: 'Inventory CRUD with search, category filter and pagination', status: 'built' },
      { text: 'Sales entry that reduces current stock automatically', status: 'built' },
      { text: 'Forecast view: days to stockout, reorder quantity, risk level and trend', status: 'built' },
      { text: 'CSV export of inventory records', status: 'built' },
    ],
    contribution: ['Personal project, built and deployed end to end.'],
    tech: ['Python', 'Flask', 'SQLAlchemy', 'NumPy', 'SQLite', 'Render'],
    status: { label: 'Live demo', tone: 'live' },
    links: {
      github: 'https://github.com/gagan76565/smartStock-ai',
      live: 'https://smartstock-ai-tv9f.onrender.com',
      liveLabel: 'Open live demo',
    },
    visual: 'inventory',
    hue: 140,
    caveats: [
      'The forecast is a transparent heuristic over recorded sales, not a trained ML model, and not a guarantee of demand.',
    ],
  },
  {
    id: 'ai-mental-wellness',
    order: 7,
    layout: 'tile',
    name: 'AI Mental Wellness Ecosystem',
    kicker: 'Modular wellness application',
    summary:
      'A modular mental-wellness application with a modern interface and a structured, component-based architecture.',
    problem:
      'An exploration of building a calm, well-organised wellness product with clean state management and reusable UI modules.',
    features: [
      { text: 'Modular application architecture', status: 'built' },
      { text: 'Shared state through the Context API', status: 'built' },
      { text: 'Modern interface styled with Tailwind CSS', status: 'built' },
    ],
    contribution: ['Personal project.'],
    tech: ['React 19', 'Vite', 'Context API', 'Tailwind CSS', 'Render'],
    status: { label: 'Links not published yet', tone: 'quiet' },
    links: { github: null, live: null },
    visual: 'calm',
    hue: 300,
    caveats: ['A software project only — not a medical or clinical tool and not a substitute for professional care.'],
  },
];

export const sortedProjects = [...projects].sort((a, b) => a.order - b.order);
