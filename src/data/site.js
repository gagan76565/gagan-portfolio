// @ts-check
/**
 * Central configuration — everything personal lives here.
 * Edit this file (and ./projects.js) to change what the site says.
 * Anything left as "" / null is treated as "not configured yet" and is
 * hidden or handled gracefully by the UI. Nothing here is invented.
 */

export const site = {
  name: 'I.Gagan',
  wordmark: 'I.GAGAN',
  shortName: 'Gagan',
  monogram: 'IG',
  title: 'Full-Stack Developer & AI Engineer',
  roles: ['Full-Stack Developer', 'AI Engineer', 'Software Developer'],
  headline:
    'I build intelligent products and digital experiences that turn complex ideas into reality.',
  intro:
    'Computer science student passionate about full-stack engineering, artificial intelligence, and building practical software products.',
};

export const links = {
  github: 'https://github.com/gagan76565',
  /** Supplied and confirmed by Gagan. */
  linkedin: 'https://www.linkedin.com/in/igagan76565',
  linkedinVerified: true,
  /** Your previous portfolio (kept as a reference link, not the new deployment). */
  previousPortfolio: 'https://gagan-portfolio-idj9.onrender.com',
};

export const contact = {
  /** Public contact email (supplied by Gagan). */
  email: 'igagan76565@gmail.com',
  /**
   * Optional: a form-backend endpoint (e.g. Formspree / Web3Forms URL).
   * When set, the form POSTs JSON there and reports the real result.
   * When empty, the form falls back to opening the visitor's mail app (mailto:).
   */
  endpoint: '',
  headline: "Have an idea? Let's build something meaningful.",
};

export const resume = {
  /** Drop your PDF at public/resume/ using this name. The button switches itself on when the file exists. */
  file: '/resume/I-Gagan-Resume.pdf',
  downloadName: 'I-Gagan-Resume.pdf',
};

/** Shown in the hero strip and education section. Years come from the resume. */
export const education = [
  {
    id: 'bits',
    school: 'BITS Pilani',
    degree: 'B.Sc. in Computer Science',
    start: 2025,
    expected: 2028,
    note: 'Dual-degree programme alongside NIAT. 2025 – 2028, in progress.',
  },
  {
    id: 'niat',
    school: 'NIAT',
    degree: 'B.Tech in Computer Science',
    start: 2025,
    expected: 2029,
    note: 'Based in Hyderabad. 2025 – 2029, in progress.',
  },
];

/** Certifications — taken from the resume. Hackathon entry is participation only, not an award. */
export const credentials = [
  { title: 'Google Certified Educator — Level 1', issuer: 'Google for Education', when: 'Aug 2026 – Aug 2029' },
  { title: 'Google Generative AI Foundations', issuer: 'Google Cloud', when: '' },
  { title: 'Bharatiya Antariksh Hackathon 2026', issuer: 'ISRO & Hack2skill', when: 'Certificate of participation' },
];

/** Leadership and community — taken from the resume. */
export const leadership = [
  { title: 'Campus Financial Head & Student Council Member', org: 'NSGC', body: 'Managed event budgeting, resource allocation and team coordination.' },
  { title: 'Peer Mentor', org: '', body: 'Ran educational workshops for student peers on communication, problem-solving and technical readiness.' },
];

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Highlights' },
  { id: 'contact', label: 'Contact' },
];

/** Hero portrait. Run tools/make_cutout.py on your photo to generate these three files. */
export const portrait = {
  cutout: '/images/gagan-avatar.webp', // stylised pop-art avatar (tools/make_avatar.py). Use /images/gagan-cutout.webp for the realistic cut-out.
  plate: '/images/gagan-plate.jpg', // blurred background plate (optional)
  photo: '/images/gagan.jpg', // original, used only if no cutout exists
  alt: 'Illustrated, pop-art style avatar of I. Gagan',
};
