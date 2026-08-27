import { useState } from 'react'
import Forms from './components/Forms'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='App'>
      <h1>Forms no React, functions, Arrow functions e UseStates </h1>
      <Forms/>
    </div>
  )
}

export default App
