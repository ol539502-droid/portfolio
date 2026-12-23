import { useEffect, useState } from 'react'
import ProjectPage from './ProjectPage'
import { projects } from './projects'

// The part after # in the address says which page to show.
// Example: #/bill-splitter
function readSlug() {
  return window.location.hash.replace('#/', '')
}

export default function App() {
  const [slug, setSlug] = useState(readSlug)
  const project = projects.find((project) => project.slug === slug)

  useEffect(() => {
    function changePage() {
      setSlug(readSlug())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', changePage)
    return () => window.removeEventListener('hashchange', changePage)
  }, [])

  useEffect(() => {
    document.title = project ? `${project.title} - ashtray` : 'ashtray'
  }, [project])

  if (project) return <ProjectPage key={slug} project={project} />
  return <Home />
}

function Home() {
  return (
    <main className="home">
      <header>
        <div>
          <h1>ashtray</h1>
          <svg className="stroke" viewBox="0 0 200 14" aria-hidden="true">
            <path d="M3 9c40-6 78-5 112-3 28 2 54 2 82-2" />
          </svg>
        </div>
        <a href="https://github.com/ol539502-droid">github</a>
      </header>
      <p>i build small useful things.</p>

      <div className="columns">
        <ProjectList language="python" />
        <ProjectList language="javascript" />
      </div>
    </main>
  )
}

function ProjectList({ language }) {
  return (
    <section>
      <h2>{language}</h2>
      <ol>
        {projects
          .filter((project) => project.language === language)
          .map((project) => (
            <li key={project.slug}>
              <a href={`#/${project.slug}`}>{project.title}</a>
            </li>
          ))}
      </ol>
    </section>
  )
}
