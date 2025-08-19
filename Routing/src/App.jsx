import React from "react";
import {
  useNavigate,
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          padding: "20px",
          backgroundColor: "#f0f0f0",
          marginBottom: "20px",
        }}
      >
        <Link to="/" style={{ marginRight: "20px" }}>
          Home
        </Link>
        <Link to="/page2" style={{ marginRight: "20px" }}>
          Page 2
        </Link>
        <Link to="/page3">Page 3</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Component1 />} />
        <Route path="/page2" element={<Component2 />} />
        <Route path="/page3" element={<Component3 />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

function Component1() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Landing | Home Page</h2>
      <p>
        This is the home page. Use the navigation above to visit other pages.
      </p>
    </div>
  );
}

function Component2() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Hello from page 2</h2>
      <p>You've successfully navigated to page 2!</p>
    </div>
  );
}

function Component3() {
  const navigate = useNavigate();

  function go() {
    navigate("/");
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Page 3</h2>
      <p>This is Component3. Click the button below to go back home.</p>
      <button onClick={go} style={{ padding: "10px 20px", fontSize: "16px" }}>
        Go home
      </button>
    </div>
  );
}

function ErrorPage() {
  const navigate = useNavigate();
  return (
    <>
      <div>Sorry Page Not Found</div>
      <button onClick={() => navigate("/")}> Go Home</button>
    </>
  );
}
export default App;

// There are 2 ways where u can switch from on e page to another page
// 1. Link  <Link to="/path"> Home </Link>
// 2. useNavigate()
