import { useState, useCallback } from 'react'
import "./index.css";

function App() {
  const [length, setLength] = useState(8);
  // initial password length

  const [numberAllowed, setNumberAllowed] = useState(false);
  // toggle numbers in password

  const [charAllowed, setCharAllowed] = useState(false);
  // toggle special characters in password

  const [password, setPassword] = useState("");
  // generated password

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+[]{}|;:,.<>?/`~-\\";
    
    for (let i = 0; i < length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  return (
    <div className="custom-box">
      <h2>Password Generator</h2>

      <div className="custom-container">
        <input
          type="text"
          value={password}
          className="custom-input"
          placeholder="password"
          readOnly
        />

        <button className="custom-button" onClick={passwordGenerator}>
          Generate
        </button>
      </div>

      <div className="custom-flex">
        {/* Length Slider */}
        <div className="range-container">
          <input
            type="range"
            min={5}
            max={50}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
          <label> Length: {length} </label>
        </div>

        {/* Number Checkbox */}
        <div className="flex-items-gap">
          <input
            type="checkbox"
            checked={numberAllowed}
            id="numberInput"
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
          <label htmlFor="numberInput">Include Numbers</label>
        </div>

        {/* Special Characters Checkbox */}
        <div className="flex-items-gap">
          <input
            type="checkbox"
            checked={charAllowed}
            id="charInput"
            onChange={() => setCharAllowed((prev) => !prev)}
          />
          <label htmlFor="charInput">Include Special Characters</label>
        </div>
      </div>
    </div>
  );
}

export default App;

