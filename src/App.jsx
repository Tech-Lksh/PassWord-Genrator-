import React, { useState, useCallback, useEffect, useRef } from "react";

const App = () => {
  {
    /* Hooks States */
  }
  const [length, setLength] = useState(8);
  const [numderAllowed, setNumderAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const generatePassword = useCallback( ()=> {
    let password = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

    if (charAllowed) str += "!@#$%^&*()_+?><:{}[]";
    if (numderAllowed) str += "0123456789";

    for (let i = 1; i < length; i++) {
      const index = Math.floor(Math.random() * str.length + 1);
      password += str.charAt(index);
    }
    setPassword(password)
  }, [length, charAllowed, numderAllowed]);

  const copyPasswordToClipboard = () => {
    window.navigator.clipboard.writeText(password)
    passwordRef.current?.select()
  }

  useEffect(() => {
    generatePassword()
  }, [length, charAllowed, numderAllowed])


  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-[#202124] text-orange-500">
      <h1 className="text-white text-center my-3">Password Generator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
          readOnly
          type="text"
          value={password}
          className="outline-none px-3 py-1 w-full"
          placeholder="Your Secure Password"
          ref={passwordRef}
        />
        <button
        onClick={copyPasswordToClipboard} 
        className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 active:scale-95">
          Copy
        </button>
      </div>

      <div className="flex text-center gap-x-2">
        <div className="flex items-center gap-x-1">
          <input
            type="range"
            min={6}
            max={100}
            value={length}
            className="cursor-pointer"
            onChange={(e) => {
              setLength(e.target.value);
            }}
            name=""
            id=""
          />
          <label htmlFor="length">Length: {length}</label>
        </div>

        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={numderAllowed}
            onChange={() => {
              setNumderAllowed((prev) => !prev);
            }}
            name=""
            id=""
          />
          <label htmlFor="numder">Number</label>
        </div>

        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={charAllowed}
            onChange={() => {
              setCharAllowed((prev) => !prev);
            }}
            name=""
            id=""
          />
          <label htmlFor="charInput">Charector</label>
        </div>
      </div>
    </div>
  );
};

export default App;
