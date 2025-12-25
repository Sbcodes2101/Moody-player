import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FacialExpression from './components/FacialExpression'
import MoodSongs from './components/Songs'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <FacialExpression />
      <MoodSongs />
    </>
  )
}

export default App
