import { useState } from 'react'
import { useEffect } from 'react'
import ContionalRendering from './ContionalRendering'


function App() {
  return (
    <>
    {/* <Counter /> */}
    <ContionalRendering />
    </>
  )
}

function Counter() {
  const [count, setCount] = useState(0) 

  console.log("rendered")
  useEffect(function(){
    setInterval(function(){
      // setCount(function(count){     // this can also be written setCount(count => count+1)
      //   return count + 1;           // setCount as excepts the function [ syntax == setCount(function(){}) ]
      // }) 
      setCount(count => count +1)
    }, 1000)    // run for every 1 sec

    console.log("mounted")
  }, [])                            // if empty [] renders that function only once

  return(
    <div>
      <h1>{count}</h1>
    </div>
  )
}
export default App
