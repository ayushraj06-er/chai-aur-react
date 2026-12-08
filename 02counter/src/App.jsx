import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// let counter=5;
function App() {
  let [counter,setCounter]=useState(5);
const addValue=()=>{
  counter=counter+1;
  setCounter(counter);
  console.log("clicked",counter);
}
const removeValue=()=>{
  counter=counter-1;
  setCounter(counter);
}
  return (
    <>
    <h1>Add Or subtract by one </h1>
    <br/>
    <h2>counter value:{counter}</h2>
    <br/>
    <button onClick={addValue}>Add Value {counter}</button>
    <br></br>
    <button onClick={removeValue}>Remove value {counter}</button>
    
    </>
  )
}

export default App
