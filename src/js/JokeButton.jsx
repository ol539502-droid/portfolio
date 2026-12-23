import { useState } from 'react'

const address = 'https://v2.jokeapi.dev/joke/Programming,Pun?safe-mode&type=twopart'

export default function JokeButton() {
  const [joke, setJoke] = useState(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function getJoke() {
    setLoading(true)
    setMessage('')
    try {
      const response = await fetch(address)
      const data = await response.json()
      if (!response.ok || data.error) throw new Error('no joke')
      setJoke(data)
      setShowAnswer(false)
    } catch {
      setMessage('no joke this time. try again in a minute.')
    }
    setLoading(false)
  }

  return (
    <>
      <div className="buttons">
        <button onClick={getJoke} disabled={loading}>
          {loading ? 'thinking...' : 'get a joke'}
        </button>
        {joke && !showAnswer && <button onClick={() => setShowAnswer(true)}>show the answer</button>}
      </div>
      <div aria-live="polite">
        {message && <p className="message">{message}</p>}
        {joke && <p className="big">{joke.setup}</p>}
        {joke && showAnswer && <p className="big">{joke.delivery}</p>}
      </div>
    </>
  )
}
