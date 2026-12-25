import { useState,useCallback,useEffect,useRef} from 'react'

function App() {
  const [length,setLength]=useState(8);
  const [number,setNumber]=useState(false)
  const [charAllowed,setCharAllowed]=useState(false);
  const [Password,setPassword]=useState("")
  
  //useRef Hook

  const passwordRef=useRef(null)  //useRef Hook ka use ham reference lene ke liye krte hain


  const passwordGenerator=useCallback( ()=>{  //useCallback ek special react hook hai jo function ko cache ke under store krke rakhta hai taki in future kabhi agr fir dubara uss fn ki need pri to ham direct call kr skte hai....iske under 2 chijen pass hoti hai ek function aur dusra dependency (array ke form me) 

    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(number)str+="0123456789"
    if(charAllowed)str+="@%^*()_!~#&:{}[]"
    for(let i=0;i<=length;i++){
      let char=Math.floor(Math.random()*str.length +1)

      pass+=str.charAt(char); // string ke under charAt() krke ek method hoti hai jo uss index ki char return krti hai 

    }
    setPassword(pass)
  },[length,number,charAllowed,setPassword]) 

  const copyPasswordOnClipboard=()=>{
    passwordRef.current?.select()  // '?' --> means optinal select bcz ho skta hai ki value NULL ho
    passwordRef.current?.setSelectionRange(0,5)  // iss method ke through ham password ka ek range fix kr dete hai ki password chahe kitna v long ho hame 5 tak hi select krna hai 

    const selectedText=Password.slice(0,5); // yha maine uss selected password ko slice method ke through cut kr diya (ie: length of password is 5)!!

    window.navigator.clipboard.writeText(selectedText)
  }

  useEffect(()=>{    // useEffect Hook ka main kam :-- page load hote hi kaam karna hai bina koi button dbaye ya kuchh command diye automatic API call krega data lake dega page load hote hi---->iske under bhi 2 chijen pass hoti hai ek function (jo kaam krwana ho)aur dusra dependency (array ke form me)

    passwordGenerator()
  },[length,number,charAllowed,setPassword])
  

  return (
    <>
     <div className='w-full bg-gray-700 text-orange-400 mx-auto max-w-150 shadow-md px-5 py-8 my-4 rounded-lg'>
      <h1 className='text-4xl text-center text-white py-3'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4 '>
       <input
        type="text"
        value={Password}
        className='outline-none w-full py-3 px-2 bg-white text-black font-medium text-2xl'
        placeholder='password'
        readOnly 
        ref={passwordRef}  //useRef (reference hook) ke liye hame reference pass krni hoti hai jisse abb ye line no.55 line no.11 se bat kar skta hai to ab mai isme jo chahe kr skta hu uss variable (passwordRef) ke through 

        />
        <button 
        onClick={copyPasswordOnClipboard}
        className='bg-blue-700 text-white px-5 py-3 shrink-0 outline-none hover:cursor-pointer text-2xl text-center'>copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
         <div className='flex items-center gap-x-1'>
        <input 
        type="range"
        min={6}
        max={100}
        value={length}
        className='cursor-pointer gap-1'
        onChange={(e)=>{setLength(e.target.value)}}
        />
        <label className='px-1 text-2xl'>Length:{length}</label>
      </div>
      <div className='flex items-center gap-x-1'>
        <input
         type="checkbox"
         id="numberInput"
         defaultChecked={number}
         className='w-5 h-5'
         onClick={()=>{
            setNumber((prev)=>!prev);
         }}
        />
        <label className='text-2xl'>Number</label>
         <input
         type="checkbox"
         id="characterInput"
         defaultChecked={charAllowed}
         className='w-5 h-5'
         onClick={()=>{
            setCharAllowed((prev)=>!prev);
         }}
        />
        <label className='text-2xl'>Characters</label>
      </div>
    </div>
     
      
     </div>
     {/* <button 
     onClick={passwordGenerator}
     className='bg-white text-black flex items-center mx-auto max-w-150 cursor-pointer  '>Generate Password</button> */}

    </>
  )
}

export default App
