import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from "./components/card.jsx"

function App() {

  return (
    <>
     <h1 className="bg-green-400 text-black p-4 rounded-xl">
        Tailwind Test
      </h1>
      <Card username="Ayush" btnText="click here"/>
    </>
  )
}

export default App
