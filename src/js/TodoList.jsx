import { useState } from 'react'
import useSavedList from '../useSavedList'

export default function TodoList() {
  const [tasks, setTasks] = useSavedList('tasks', [])
  const [text, setText] = useState('')

  function addTask(event) {
    event.preventDefault()
    if (!text.trim()) return
    setTasks([...tasks, { id: Date.now(), text: text.trim(), done: false }])
    setText('')
  }

  function changeDone(id) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))
  }

  function removeTask(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const left = tasks.filter((task) => !task.done).length

  return (
    <>
      <form onSubmit={addTask}>
        <label>
          new task
          <input value={text} onChange={(event) => setText(event.target.value)} />
        </label>
        <button>add</button>
      </form>

      <ul className="list">
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input type="checkbox" checked={task.done} onChange={() => changeDone(task.id)} />
              <span className={task.done ? 'done' : ''}>{task.text}</span>
            </label>
            <button className="small" onClick={() => removeTask(task.id)}>
              remove
            </button>
          </li>
        ))}
      </ul>
      <p>left to do: {left}</p>
    </>
  )
}
