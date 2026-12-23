import { useState } from 'react'
import useSavedList from '../useSavedList'

export default function QuickNotes() {
  const [notes, setNotes] = useSavedList('notes', [])
  const [text, setText] = useState('')
  const [search, setSearch] = useState('')

  function addNote(event) {
    event.preventDefault()
    if (!text.trim()) return
    setNotes([{ id: Date.now(), text: text.trim() }, ...notes])
    setText('')
  }

  function removeNote(id) {
    setNotes(notes.filter((note) => note.id !== id))
  }

  const found = notes.filter((note) => note.text.toLowerCase().includes(search.toLowerCase()))

  return (
    <>
      <form onSubmit={addNote}>
        <label>
          new note
          <textarea rows="4" value={text} onChange={(event) => setText(event.target.value)} />
        </label>
        <button>save</button>
      </form>

      <label>
        search
        <input value={search} onChange={(event) => setSearch(event.target.value)} />
      </label>

      <ul className="list">
        {found.map((note) => (
          <li key={note.id}>
            <span>{note.text}</span>
            <button className="small" onClick={() => removeNote(note.id)}>
              remove
            </button>
          </li>
        ))}
      </ul>
      {found.length === 0 && <p className="message">no notes here.</p>}
    </>
  )
}
