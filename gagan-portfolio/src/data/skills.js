// @ts-check
import { sortedProjects } from './projects.js';

/**
 * Skill groups. No proficiency percentages are claimed — instead each tile
 * shows how many of the listed projects actually use it (computed from projects.js).
 * `match` = lowercase substrings searched for inside a project's `tech` list.
 */
export const skillGroups = [
  {
    id: 'programming',
    label: 'Programming',
    blurb: 'Languages I write to solve problems and build products.',
    items: [
      { name: 'Python', short: 'Py', match: ['python'] },
      { name: 'JavaScript', short: 'JS', match: ['javascript', 'react', 'next.js'] },
      { name: 'Java', short: 'Jv', match: [] },
      { name: 'C++', short: 'C++', match: [] },
      { name: 'SQL', short: 'SQL', match: ['postgresql', 'sqlite', 'sqlalchemy'] },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    blurb: 'Interfaces that feel fast, clear and considered.',
    items: [
      { name: 'React', short: 'Re', match: ['react'] },
      { name: 'React 19', short: '19', match: ['react 19'] },
      { name: 'HTML', short: 'H5', match: [] },
      { name: 'CSS', short: 'C3', match: [] },
      { name: 'Tailwind CSS', short: 'Tw', match: ['tailwind'] },
      { name: 'Vite', short: 'Vt', match: ['vite'] },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    blurb: 'APIs and services that hold the product together.',
    items: [
      { name: 'FastAPI', short: 'Fa', match: ['fastapi'] },
      { name: 'Flask', short: 'Fl', match: ['flask'] },
      { name: 'REST APIs', short: 'API', match: ['flask', 'fastapi', 'backend api'] },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    blurb: 'Schemas, migrations and vector search.',
    items: [
      { name: 'PostgreSQL', short: 'Pg', match: ['postgresql'] },
      { name: 'pgvector', short: 'pgv', match: ['pgvector'] },
    ],
  },
  {
    id: 'ai',
    label: 'AI',
    blurb: 'Applied AI: retrieval, language models and NLP inside real products.',
    items: [
      { name: 'RAG', short: 'RAG', match: ['rag'] },
      { name: 'LLM integrations', short: 'LLM', match: ['llm'] },
      { name: 'NLP', short: 'NLP', match: ['nlp', 'tf-idf', 'sentiment'] },
      { name: 'AI application development', short: 'AI', match: ['rag', 'llm', 'nlp', 'scikit-learn', 'sentiment'] },
    ],
  },
];

/** @param {string[]} match @returns {string[]} names of projects that use the skill */
export function projectsUsing(match) {
  if (!match.length) return [];
  return sortedProjects
    .filter((p) => p.tech.some((t) => match.some((m) => t.toLowerCase().includes(m))))
    .map((p) => p.name);
}
