
import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';


//Condition Rendering

const ContionalRendering = () => {
  const  [counterVisible,SetCountervisible] = useState(true);   //if true the component appers if not it console.log

   useEffect(()=>{
     setInterval(()=>{
     
        SetCountervisible(count => !count)  
     },5000)
    },[])

  return (
    <>
     { counterVisible? <Counter />: null} //condtional redering after every 5sec
    </>
  
  )
}

//mounting, re-rendering, unmounting

function Counter() {
  const [count, setCount] = useState(0) 


  // this logic runs on mount
  useEffect(function(){
   let clock = setInterval(function(){
     console.log("from inside setinterval")
      setCount(count => count +1)
    }, 1000)    // run for every 1 sec


    // this logic run on unmount
    return function(){
      console.log("onn unmount")
      clearInterval(clock)
    }
  }, [])                            // if empty [] renders that function only once

  return(
    <div>
      <h1>{count}</h1>
    </div>
  )
}



export default ContionalRendering


