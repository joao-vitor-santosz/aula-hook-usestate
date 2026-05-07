import { useState } from 'react'
import './App.css'
import Myinput from './components/MyInput'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => {
      setCount(prev => prev + 1)
    }

    const decrement = () => {
      setCount(prev => prev - 1)
    }
  
    const resetCounter = () => {
      setCount(0)
    }

  return (
    <>
      {/* <button onClick={increment}>Incrementar Contador</button>
      <button onClick={decrement}>Decrementar Contador</button>
      <button onClick={resetCounter}>Resetar contador</button>
      <p>Contagem: {count}</p> */}

      <Myinput />
    </>
  )
}

export default App
