import { useState } from 'react';
import './App.css'
import { usePrev } from './usePrev'

function App() {
  const [state,setState] = useState(0);
  const prev = usePrev(state);

  return (
    <>
    <p>{state}</p>
    <br />
    <button onClick={()=> setState(curr => curr +1)}>Click me</button>
    <br />
    <p>
      The previous Value was {prev}
    </p>
    </>

  )
}

export default App
