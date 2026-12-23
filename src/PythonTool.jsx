import { useState } from 'react'

// One form for all Python projects. It sends the fields to the backend
// and shows the text that Python sends back.
export default function PythonTool({ slug, fields }) {
  const [answer, setAnswer] = useState(null)
  const [loading, setLoading] = useState(false)

  async function runPython(event) {
    event.preventDefault()
    const form = Object.fromEntries(new FormData(event.target))

    setLoading(true)
    try {
      const response = await fetch(`/api/${slug}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      setAnswer(await response.json())
    } catch {
      setAnswer({ error: 'python is not answering. is the backend running?' })
    }
    setLoading(false)
  }

  return (
    <>
      <form onSubmit={runPython}>
        {fields.map((field) => (
          <label key={field.name}>
            {field.label}
            <Field field={field} />
          </label>
        ))}
        <button disabled={loading}>{loading ? 'running...' : 'run'}</button>
      </form>
      <div aria-live="polite">
        {answer?.result && <pre className="result">{answer.result}</pre>}
        {answer?.error && <p className="message">{answer.error}</p>}
      </div>
    </>
  )
}

function Field({ field }) {
  const { name, type, value } = field

  if (type === 'long text') {
    return <textarea name={name} defaultValue={value} rows="5" />
  }
  if (type === 'yes or no') {
    return (
      <select name={name} defaultValue={value}>
        <option>yes</option>
        <option>no</option>
      </select>
    )
  }
  if (type === 'date') {
    return <input name={name} type="date" defaultValue={value} />
  }
  return <input name={name} inputMode="decimal" autoComplete="off" defaultValue={value} />
}
