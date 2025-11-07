import { useState } from "react";
import "./App.css";

const arr=[100,15,115,5156,65,56,231];

function App() {

  const [count, setCount] = useState(0);

  const increment =() =>{
    const num=Math.floor(Math.random(arr)*arr.length);
    setCount(arr[num]);
  }

  return (
    <div>
      <h1> {count} </h1>
      <button onClick={increment}>{count}</button>
    </div>
  );
}

export default App;
