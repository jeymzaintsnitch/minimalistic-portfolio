import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import projects from './data/projects.json'
import { formatDocumentTitle, hobbies, nowItems, workExperience } from './data/portfolio'

const sections = {
  work: workExperience,
  projects,
  hobbies,
  now: nowItems,
}

export const pages = [
  { path: '/', title: formatDocumentTitle(), description: 'Portfolio of James Rolmer V. Catalan, an IT student and web developer in the Philippines. Explore his projects and DOST-MIMAROPA internship.', index: true },
  { path: '/work', title: formatDocumentTitle('Work and education'), description: 'James Catalan’s IT education at PUP-Taguig and internship at DOST-MIMAROPA.', index: true },
  { path: '/projects', title: formatDocumentTitle('Projects'), description: 'Software projects by James Catalan, including ICTrack inventory improvements and an AI-assisted parking deterrence capstone.', index: true },
  { path: '/hobbies', title: formatDocumentTitle('Hobbies'), description: 'Personal interests and hobbies of James Catalan.', index: false },
]

for (const [section, entries] of Object.entries(sections)) {
  for (const entry of entries) {
    const slug = entry.slug || entry.id
    if (!slug || entry.detailPage === false || entry.href || entry.headingLink) continue
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`Invalid portfolio route: /${section}/${slug}`)
    pages.push({
      path: `/${section}/${slug}`,
      title: formatDocumentTitle(entry.title || entry.role || entry.topic),
      description: entry.description || entry.detail || '',
      index: section === 'projects',
    })
  }
}

export function renderPage(path) {
  return renderToString(<StaticRouter location={path}><App /></StaticRouter>)
}

