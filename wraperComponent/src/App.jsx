
// WrapperComponent --> This is basically a component or a method so that we can use if we styling the various components the same style 

/*

In this there is a CardWrapper wich holds all the styles wich we are gonna apply
It is reciving an prop called innerComponent

In the App return we are rendering the CardWrapper Component and passing the prop such as innerComponent={<TextComponent/>}  

We are passing the TextComponent as the prop to the CardWrapper through prop in the name of innerComponent

*/

/*
import React from 'react'

const App = () => {
  return (
    <div>
      <CardWrapper innerComponent={<TextComponent/>}/>
      <CardWrapper innerComponent={<TextComponent1/>}/>
    </div>
  )
}

function CardWrapper({innerComponent}){
  return(
    <div style={{
      border:"2px solid white",
      padding:20,
      margin:10,
      color:"white",
      backgroundColor:"black",

    }}>
       {innerComponent}
    </div>
   
  )
}

function TextComponent(){
  return(
    <h1>Hello</h1>
  )
}

function TextComponent1(){
  return(
    <h1>Hello1</h1>
  )
}

*/


// The Standard way is this 

import React from 'react'

const App = () => {
  return (
    <div>
      <CardWrapper >
        <div>
            <Hello/>
        </div>
      </CardWrapper>

      <CardWrapper >
          <div>
            Welcome
        </div>
      </CardWrapper>
    </div>
  )
}

function CardWrapper({children}){
  return(
    <div style={{
      border:"4px solid black",
      padding:20,
      margin:10,
      color:"black",
      backgroundColor:"white",

    }}>
       {children}
    </div>
   
  )
}

function Hello(){
  return(
    <>
    Mohammed Shaizan
    </>
  )
}

export default App
