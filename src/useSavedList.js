import { useEffect, useState } from 'react'

// Like useState for a list, but the list is still there after you close the page.
// ponytail: two open tabs overwrite each other, listen to the "storage" event if that matters
export default function useSavedList(name, startList) {
  const [list, setList] = useState(() => load(name) ?? startList)

  useEffect(() => {
    try {
      localStorage.setItem(name, JSON.stringify(list))
    } catch {
      // The browser does not let us save. The page still works until you close it.
    }
  }, [name, list])

  return [list, setList]
}

function load(name) {
  try {
    const saved = JSON.parse(localStorage.getItem(name))
    return Array.isArray(saved) ? saved : null
  } catch {
    return null
  }
}
