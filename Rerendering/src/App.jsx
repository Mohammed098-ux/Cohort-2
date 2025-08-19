import React, { useState } from 'react'

const App = () => {
  const [state,setState]=useState("My name is mohammed")
  function changeState(){
      setState("My name is"+ Math.random())
  }

  return (
    <div>
       <button onClick={changeState}>Change my state</button>
      <p>{state}</p>
     <Header />
    </div>
  )
}

// one way to avoid reRender --> push the state down in order to redender only wich is being updated not the whole application
/*function HeaderWithButton(){
  const [state,setState]=useState("My name is mohammed")
  function changeState(){
      setState("My name is"+ Math.random())
  }

return(<>
     <button onClick={changeState}>Change my state</button>
      <p>{state}</p>
</>)
}
*/



// We use "memo" in order to avoid the re-rendering of the application

//Memo --> let's you skip the re-rendering a component when it sprops are unchanged

const Header = React.memo(function Header(){
  return(
     <p> I am a wrestler</p>
  )
});



export default App
