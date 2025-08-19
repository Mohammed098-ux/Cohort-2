import { useState, createContext} from 'react'
import './App.css'
import { useContext } from 'react';

const BulbContext = createContext();

function App() {
const [bulbOn,setbulbOn]=useState(true)
  return (
    <>
      <BulbContext.Provider value={{
        bulbOn:bulbOn,
        setbulbOn:setbulbOn 
      }}>
        <LightBulb />
      </BulbContext.Provider>
    </>
  )
}


function LightBulb(){
  return(
    <>
      <BulbState />
      <br />
      <ToggleBulbState />
    </>
  )
}

function BulbState(){
  const {bulbOn} = useContext(BulbContext);
  return(
    <>
    {bulbOn ? <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2NFjr1gdYAw9EKa4unAje360OE2BG0YXgrg9qNf9dCJJA952p3rOxaUW1WKfjQC4Cyho&usqp=CAU" alt="" /> : <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQok0LRSXB-Ues7u90Wdk8KSqhovJtf22ssMJ30xc7skkan5P2dqyZL7G8G_tRp1izvMnU&usqp=CAU" alt="" /> }
    </>
  )
}

function ToggleBulbState(){
  const {bulbOn,setbulbOn} = useContext(BulbContext )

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
