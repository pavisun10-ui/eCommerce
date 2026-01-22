import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProductProps from './Components/ProductProps'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <ProductProps/>
    </>
  )
}

export default App
