import PythonTool from './PythonTool'

// ?raw gives us the text of a file, so the page always shows the real code.
const codeFiles = import.meta.glob(['./js/*.jsx', '../backend/*.py', '!../backend/test_*.py'], {
  query: '?raw',
  import: 'default',
  eager: true,
})

export default function ProjectPage({ project }) {
  const { title, language, short, how, next, file, fields, Tool } = project
  const folder = language === 'python' ? '../backend/' : './js/'

  return (
    <main className="project">
      <a href="#/">back</a>
      <h1>{title}</h1>
      <p>{short}</p>

      <section className="tool" aria-label={title}>
        {Tool ? <Tool /> : <PythonTool slug={project.slug} fields={fields} />}
      </section>

      <h2>how it works</h2>
      <p>{how}</p>

      <h2>try next</h2>
      <p>{next}</p>

      <h2>{file}</h2>
      <pre tabIndex="0">{codeFiles[folder + file]}</pre>
    </main>
  )
}
