// @ts-check
/**
 * Journey timeline. Education years come from the resume. Project periods are practical,
 * approximate ranges (project start dates were not supplied) — edit `when` to the real months any time.
 * No employment is listed.
 */
export const journey = [
  {
    id: 'foundations',
    when: '2023 – 2025',
    title: 'School and first principles',
    body: 'Completed CBSE schooling while learning Python, JavaScript, Java, C++ and SQL — and taking on student leadership and peer mentoring.',
    tags: ['Python', 'JavaScript', 'Java', 'C++', 'SQL'],
  },
  {
    id: 'degrees',
    when: '2025',
    title: 'Started two computer science degrees',
    body: 'Began the B.Sc. at BITS Pilani and the B.Tech at NIAT, Hyderabad, studying both side by side.',
    tags: ['BITS Pilani', 'NIAT'],
  },
  {
    id: 'independent',
    when: '2025 – 2026',
    title: 'Shipping small, complete tools',
    body: 'Built and deployed Flask applications on my own — resume screening, ticket triage and inventory forecasting — each with a database, a UI and a live demo.',
    tags: ['Flask', 'scikit-learn', 'SQLite', 'Render'],
  },
  {
    id: 'sac',
    when: '2026',
    title: 'Sri Anantha Cart — client platform',
    body: 'Built with one co-intern: a multi-application commerce platform with storefront, admin dashboard, API, worker and React Native app on PostgreSQL — covering authentication, Razorpay payments, delivery workflows, migrations, staging and debugging.',
    tags: ['Next.js', 'React Native', 'PostgreSQL', 'Supabase', 'Razorpay'],
    featured: true,
  },
  {
    id: 'ai',
    when: '2026',
    title: 'Applied AI and certifications',
    body: 'Explored RAG and LLM integrations in JanMitra AI, NLP in EventPulse AI and clean architecture in the wellness app. Took part in the Bharatiya Antariksh Hackathon 2026 and earned Google Certified Educator (Level 1).',
    tags: ['RAG', 'pgvector', 'FastAPI', 'LLMs', 'NLP'],
  },
  {
    id: 'bits',
    when: 'Expected 2028',
    title: 'B.Sc. Computer Science — BITS Pilani',
    body: 'Degree in progress.',
    tags: ['In progress'],
  },
  {
    id: 'niat',
    when: 'Expected 2029',
    title: 'B.Tech Computer Science — NIAT',
    body: 'Degree in progress.',
    tags: ['In progress'],
  },
];
