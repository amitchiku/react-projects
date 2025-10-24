import { useState } from "react";
import "./index.css";

function App() {
  const [color, setColor] = useState("orange");

  return (
    <>
      <div
        style={{
          backgroundColor: color,
          width: "100vw",
          height: "100vh",
        }}
      >
        <div className="bottom-box">
        
          <button
           onClick={() => setColor("red")}
           className="red-btn">red</button>


          <button
          onClick={() => setColor("green")}
           className="green-btn">green</button>


          <button 
          onClick={() => setColor("black")}
          className="black-btn">black</button>

          <button 
          onClick={() => setColor("yellow")}
           className="yellow-btn"> yellow 
           </button>

           <button
           onClick={() => setColor("violet")}
           className="violet-btn">violet</button>


          </div>
        </div>
      
    </>
  );
}

export default App

