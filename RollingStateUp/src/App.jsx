import { useState } from 'react'
import './App.css'

function App() {

  return (
    <>
      <LightBulb />
    </>
  )
}


function LightBulb(){
  const [bulbOn,setbulbOn]=useState(true)
  return(
    <>
      <BulbState bulbOn={bulbOn}/>
      <br />
      <ToggleBulbState setbulbOn={setbulbOn} bulbOn={bulbOn}/>
    </>
  )
}

function BulbState({bulbOn}){
  return(
    <>
    {bulbOn ? <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2NFjr1gdYAw9EKa4unAje360OE2BG0YXgrg9qNf9dCJJA952p3rOxaUW1WKfjQC4Cyho&usqp=CAU" alt="" /> : <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQok0LRSXB-Ues7u90Wdk8KSqhovJtf22ssMJ30xc7skkan5P2dqyZL7G8G_tRp1izvMnU&usqp=CAU" alt="" /> }
    </>
  )
}

function ToggleBulbState({setbulbOn,bulbOn}){

  function handleBulb(){
    setbulbOn(currenState => !currenState)
    //or
    // setbulbOn(!bulbOn)
  }
  return(
    <>
    <button onClick={handleBulb}>Toggle the bulb</button>
    </>
  )
}
export default App
