import { useEffect, useState } from "react";

// fetching data from a end point this function have the hardcoded url

export default function usePostTitle() {
  const [post, setpost] = useState({});

  async function getPosts() {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1"
    );
    const json = await response.json();
    setpost(json);
  }

  useEffect(() => {
    getPosts();
  }, []);

  return post.title;
}

// useFetch --> fetching data from any backend URL specified by the user

// u can u use this hook any ware in order to fetch the data from the backend
// using inthe app.jsx

export function useFetch(url) {
  const [finalData, setFinalData] = useState({});
  const [loading, setloading] = useState(true);

  async function getData() {
    setloading(true);
    const response = await fetch(url);
    const json = await response.json();
    setFinalData(json);
    setloading(false);
  }

  useEffect(() => {
    getData();
  }, [url]); // when ever the url changes the data will be refetchedd fropm the backend

  return { finalData, loading };
}
