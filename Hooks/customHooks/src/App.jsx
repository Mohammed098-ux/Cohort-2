import { useState } from "react";
import "./App.css";
import usePostTitle, { useFetch } from "./useFetch";

// 1. Counter Custom Hook

function useCounter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }
  return {
    count: count,
    increment: increment,
  };
}

function App() {
  const [currentPost, setCurrentPost] = useState(1);
  const postTitle = usePostTitle();

  const { count, increment } = useCounter();

  const { finalData, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/posts/" + currentPost
  );

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      {postTitle} <br /> <br />
      // from the static fetch call
      <br />
      <button onClick={increment}>Count {count}</button>
      <br />
      {JSON.stringify(finalData)} <br /> <br /> // from the standard useFetch
      hook
      <br />
      <br />
      <br />
      <button onClick={() => setCurrentPost(1)}>Todo 1</button>
      <button onClick={() => setCurrentPost(2)}>Todo 2</button>
      <button onClick={() => setCurrentPost(3)}>Todo 3</button>
    </>
  );
}
export default App;
