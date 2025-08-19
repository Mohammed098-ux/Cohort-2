import React from "react";
import { RecoilRoot, useSetRecoilState, useRecoilValue } from "recoil";
import "./App.css";
import { counterAtom, evenSelector } from "./stores/atoms/counter";

function App() {
  return (
    <RecoilRoot>
      <Counter />
    </RecoilRoot>
  );
}

function Counter() {
  return (
    <div>
      <Increse />
      <br />
      <Decrese /> <br />
      <CurrentCount />
      <br />
      <IsEven />
      {/* The IsEven component will display whether the count is even or odd */}
      {/* This is a demonstration of using selectors in Recoil */}
      {/* The evenSelector will determine if the count is even or odd */}
      {/* It will display "Even" if the count is even, and "Odd" if the count is odd */}
      {/* This is useful for understanding how to use selectors in Recoil */}
      {/* You can add more functionality or components as needed */}
      {/* This is a simple counter application using Recoil for state management */}
    </div>
  );
}

function CurrentCount() {
  const count = useRecoilValue(counterAtom);
  return (
    <>
      <div>{count}</div>
    </>
  );
}

function Increse() {
  const setCount = useSetRecoilState(counterAtom);
  function add() {
    setCount((count) => count + 2);
  }
  return (
    <div>
      <button onClick={add}>Increse</button>
    </div>
  );
}

function Decrese() {
  const setCount = useSetRecoilState(counterAtom);
  function sub() {
    setCount((count) => count - 1);
  }
  return (
    <div>
      <button onClick={sub}>Decrese</button>
    </div>
  );
}

function IsEven() {
  const isEven = useRecoilValue(evenSelector);
  return <div>{isEven ? "Even" : "Odd"}</div>;
}

export default App;
