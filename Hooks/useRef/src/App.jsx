import { useState,useRef } from 'react'

import './App.css'

function App() {

  return (
    <>
    <FocusInput />
    <Clock />
    </>
  )
}

//1. Focussing on Input --> use case for useRef  [In this referncing the DOM]
function FocusInput(){
  const inputRef = useRef();

  function handleFocus(){
    inputRef.current.focus()
  }
  return(
    <>
    <div style={{display:'flex', justifyContent:'center'}}>
      <input style={{margin:10, padding:10}} ref={inputRef} type="text" placeholder='Name'/>
      <input style={{margin:10,padding:10}} type="text" placeholder='Email' />
      <button onClick={handleFocus}>Click me</button>
    </div>
    </>
  )
}


//2. [In this refernceing the value] Clock with start and stop functionality
//useRef ==> reference to a value, such that when u change the value, the component DOES NOT re-render


function Clock(){
  const [currentCount,setCurrentCount]=useState(0)
  const timer = useRef();

  function startClock(){
    let value = setInterval(()=>{
      setCurrentCount(cur => cur + 1)
    },1000)
    timer.current = value
  }

  function stopClock(){
    clearInterval(timer.current)
  }

    return(
    <>
    <div>
      {currentCount}
      <br />
      <button onClick={startClock}>Start</button>
      <button onClick={stopClock}>Stop</button>
    </div>
    </>
  )
}

export default App
