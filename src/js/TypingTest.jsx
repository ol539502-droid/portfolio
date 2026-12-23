import { useState } from 'react'

const sentences = [
  'small steps every day are better than one big step a year.',
  'the best way to learn code is to break it and fix it again.',
  'my cat sat on the keyboard and now the program works.',
]

export default function TypingTest() {
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [startTime, setStartTime] = useState(0)
  const [speed, setSpeed] = useState(null)

  const sentence = sentences[index]

  function type(event) {
    const text = event.target.value
    setTyped(text)

    if (typed === '') setStartTime(Date.now())
    if (text === sentence) {
      const minutes = (Date.now() - startTime) / 60000
      // In typing tests one "word" is always 5 letters.
      setSpeed(Math.round(sentence.length / 5 / minutes))
    }
  }

  function nextSentence() {
    setIndex((index + 1) % sentences.length)
    setTyped('')
    setSpeed(null)
  }

  function letterClass(letter, i) {
    if (i >= typed.length) return 'waiting'
    return typed[i] === letter ? '' : 'wrong'
  }

  return (
    <>
      <p className="big">
        {sentence.split('').map((letter, i) => (
          <span key={i} className={letterClass(letter, i)}>
            {letter}
          </span>
        ))}
      </p>
      <form onSubmit={(event) => event.preventDefault()}>
        <label>
          type it here
          <input
            value={typed}
            onChange={type}
            onPaste={(event) => event.preventDefault()}
            onDrop={(event) => event.preventDefault()}
            disabled={speed !== null}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck="false"
          />
        </label>
      </form>
      <p aria-live="polite">{speed !== null && `${speed} words per minute`}</p>
      <button onClick={nextSentence}>next sentence</button>
    </>
  )
}
