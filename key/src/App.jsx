import React from 'react'
import { useState } from 'react'

const App = () => {

  const [todos,setTodo]=useState([
    {
      id:1,
      title:"Gi to gym",
      description:"At 5am"
    },
    {
      id:2,
      title:"Running",
      description:"go fro 4am"
    },
    {
      id:3,
      title:"wake up early",
      description:"to outwork every one"
    }
  ])

  function addTodo(){
    setTodo([...todos,
      {
        id:4,
        title:Math.random(),
        description:Math.random()
      }
    ])
  }


  return(
    <>
    <button onClick={addTodo}>Add Todo</button>
    {todos.map(todo =>
      <Todo key={todo.id} title={todo.title} description={todo.description} />
    )}
    </>
  )
}

function Todo({title,description}){
  return(
   <>
    <h1>
      {title}
    </h1>
    <h2>
      {description}
    </h2>
   </>
  )
}

export default App
