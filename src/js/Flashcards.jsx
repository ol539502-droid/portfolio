import { useState } from 'react'
import useSavedList from '../useSavedList'

const startCards = [
  { front: 'const', back: 'makes a variable that you can not assign again' },
  { front: 'filter()', back: 'makes a new list with only the items you want' },
  { front: 'map()', back: 'makes a new list by changing every item' },
]

export default function Flashcards() {
  const [cards, setCards] = useSavedList('cards', startCards)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const card = cards[index]

  function goTo(newIndex) {
    setIndex(newIndex)
    setFlipped(false)
  }

  function addCard(event) {
    event.preventDefault()
    const form = new FormData(event.target)
    const front = form.get('front').trim()
    const back = form.get('back').trim()
    if (!front || !back) return
    setCards([...cards, { front, back }])
    goTo(cards.length)
    event.target.reset()
  }

  function removeCard() {
    setCards(cards.filter((_, i) => i !== index))
    goTo(0)
  }

  return (
    <>
      {card ? (
        <>
          <p className="message">
            card {index + 1} of {cards.length}
          </p>
          <p className="big" aria-live="polite">
            {flipped ? card.back : card.front}
          </p>
          <div className="buttons">
            <button onClick={() => setFlipped(!flipped)}>flip</button>
            {/* % brings us back to 0 after the last card */}
            <button onClick={() => goTo((index + 1) % cards.length)}>next</button>
            <button className="small" onClick={removeCard}>
              remove
            </button>
          </div>
        </>
      ) : (
        <p className="message">no cards yet. add one.</p>
      )}

      <h2>new card</h2>
      <form onSubmit={addCard}>
        <label>
          front
          <input name="front" required autoComplete="off" />
        </label>
        <label>
          back
          <input name="back" required autoComplete="off" />
        </label>
        <button>add</button>
      </form>
    </>
  )
}
