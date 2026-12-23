import useSavedList from '../useSavedList'

export default function GymLog() {
  const [sets, setSets] = useSavedList('gym', [])

  function addSet(event) {
    event.preventDefault()
    const form = new FormData(event.target)
    const exercise = form.get('exercise').trim().toLowerCase()
    if (!exercise) return

    const newSet = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      exercise,
      weight: Number(form.get('weight')),
      reps: Number(form.get('reps')),
    }
    setSets([newSet, ...sets])
  }

  function removeSet(id) {
    setSets(sets.filter((set) => set.id !== id))
  }

  // Look at every set and remember the heaviest one for each exercise.
  const best = new Map()
  for (const { exercise, weight } of sets) {
    if (!best.has(exercise) || weight > best.get(exercise)) best.set(exercise, weight)
  }

  return (
    <>
      <form onSubmit={addSet}>
        <label>
          exercise
          <input name="exercise" required defaultValue="bench press" />
        </label>
        <label>
          weight (lb)
          <input name="weight" type="number" min="0" max="2000" step="any" required defaultValue="100" />
        </label>
        <label>
          reps
          <input name="reps" type="number" min="1" max="1000" required defaultValue="8" />
        </label>
        <button>add set</button>
      </form>

      {sets.length === 0 && <p className="message">no sets yet.</p>}
      {sets.length > 0 && (
        <>
          <h2>best</h2>
          <ul className="list">
            {[...best].map(([exercise, weight]) => (
              <li key={exercise}>
                <span>{exercise}</span>
                <span>{weight} lb</span>
              </li>
            ))}
          </ul>
          <h2>all sets</h2>
          <ul className="list">
            {sets.map((set) => (
              <li key={set.id}>
                <span>
                  {set.date}: {set.exercise}, {set.weight} lb x {set.reps}
                </span>
                <button className="small" onClick={() => removeSet(set.id)}>
                  remove
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
