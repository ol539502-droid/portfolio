import { useState } from 'react'

export default function BookSearch() {
  const [books, setBooks] = useState([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function findBooks(event) {
    event.preventDefault()
    const search = new FormData(event.target).get('search')
    const question = new URLSearchParams({
      q: search,
      limit: 8,
      fields: 'key,title,author_name,first_publish_year',
    })

    setLoading(true)
    setMessage('')
    setBooks([])
    try {
      const response = await fetch(`https://openlibrary.org/search.json?${question}`)
      if (!response.ok) throw new Error('search failed')
      const data = await response.json()
      setBooks(data.docs)
      if (data.docs.length === 0) setMessage('no books found.')
    } catch {
      setMessage('the library is not answering. try again in a minute.')
    }
    setLoading(false)
  }

  return (
    <>
      <form onSubmit={findBooks}>
        <label>
          title or author
          <input name="search" required minLength="3" defaultValue="dune" />
        </label>
        <button disabled={loading}>{loading ? 'looking...' : 'search'}</button>
      </form>

      <p className="message" aria-live="polite">
        {message}
      </p>
      <ul className="list">
        {books.map((book) => (
          <li key={book.key}>
            <span>
              <a href={`https://openlibrary.org${book.key}`} target="_blank" rel="noreferrer">
                {book.title}
              </a>
              {book.author_name && ` by ${book.author_name[0]}`}
            </span>
            <span>{book.first_publish_year}</span>
          </li>
        ))}
      </ul>
    </>
  )
}
