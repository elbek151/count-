import { useState } from "react";
import "./App.css";
import Banner from "./components/banner/Banner";
import Navbar from "./components/navbar/Navbar";

function App() {
  const [count, setCount] = useState(0); 
  console.log("App render");
  

  return (
    <>
      <Banner />
      <Navbar  title={{name: "Salom"}}/>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </>
  );
}

export default App;
