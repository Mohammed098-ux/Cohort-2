import React from "react";

import "./App.css";
import { useState } from "react";
import { useEffect } from "react";

import { memo } from "react";


function App() {
  return (
 
      <Counter />
    
  );
}

function Counter() {
  const [count,setCount] = useState(0)



useEffect(()=>{
    setInterval(()=>{
      setCount(count => count + 1)
    },3000)
  },[count])

  return (
    <div>
      <CurrentCount />
      <Increse  />
      <Decrese  />
    </div>
  );
}

const CurrentCount = memo(function() {
  return(
    <>
    <div>
   1
    </div>
    </>
  ) 
  
})

const Increse = memo(function() {

  function add() {

  }

  return (
    <div>
      <button onClick={add}>Increse</button>
    </div>
  );
})

const Decrese = memo(function() {
 
  function sub() {

  }

  return (
    <div>
      <button onClick={sub}>Decrese</button>
    </div>
  );
}
)
export default App;
