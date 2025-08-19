import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearInterval(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

function App() {
  const [inputVal, setinputVal] = useState("");
  const debouncedValue = useDebounce(inputVal, 200);

  function change(e) {
   setinputVal(e.target.value)
  }

  useEffect(() => {
    //expensive operation
    console.log("expensive operation");
  }, [debouncedValue]);

  return (
    <>
      <input type="text" onChange={change} placeholder="Search..." />
    </>
  );
}

export default App;
