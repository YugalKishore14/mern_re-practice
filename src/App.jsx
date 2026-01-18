import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(2);

  return (
    <>
      <div className="card">
        <button onClick={() => setCount((count) => count * 2)}>
          count is {count}
        </button>
      </div>
    </>
  )
}

export default App
