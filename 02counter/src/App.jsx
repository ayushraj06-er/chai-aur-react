import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// let counter=5;
function App() {
let [counter,setCounter]=useState(5);
const addValue=()=>{
  // counter=counter+1;


  // setCounter(counter+1);
  // setCounter(counter+1);
  // setCounter(counter+1);     //{ISS trah krne pe ek sath 3 bar counter update nhi hoga kyuki ye sara ek  group of similar work (called batches) hai jo ek ek krke hi update hoga }




  setCounter(prevCounter=>prevCounter+1); //prevCounter phle wale updated counter ki value leta hai fir usko update krta hai jisse har step me cunter update hote rhta hai to iss trh likhne se ek sath 4 bar counter update ho jayega !!
  setCounter(prevCounter=>prevCounter+1);
  setCounter(prevCounter=>prevCounter+1);
  setCounter(prevCounter=>prevCounter+1);
  // if(counter<=20){
  // setCounter(counter);
  //  }else{
  //   setCounter(5);
  //  }
}
const removeValue=()=>{
  counter=counter-1;
  if(counter>=0){
  setCounter(counter);
  }else{
    setCounter(0);
  }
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
