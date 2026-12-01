import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='container py-4 text-center'>
      <h1>Giełda podręczników</h1>
      <p>Książki</p>
    </div>
  )
}

export default App
