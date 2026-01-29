import React, { useCallback, useEffect, useRef, useState } from "react";

const App = () => {
  const [length, setLength] = useState(8);
  const [character, setCharacter] = useState(false);
  const [number, setNumber] = useState(false);
  const [password, setPassword] = useState("");
  const inputRef = useRef(null);

  const generatePassword = useCallback(() => {
    let str = "abcdefghizklmnopqrstuvwxyzABCDEFGHIZKLMNOPQRSTUVWXYZ";
    const number = "1234567890";
    const specialChar = "!@#$%^&*";
    let pass = "";
    if (character) str += specialChar;
    if (number) str += number;
    for (let i = 0; i < length; i++) {
      let randomNum = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(randomNum);
    }
    setPassword(pass);
  }, [length, character, number, setPassword]);

  const copyText = () => {
    window.navigator.clipboard.writeText(inputRef.current.value);
    inputRef.current.select();
  };

  useEffect(() => {
    generatePassword();
  }, [length, character, number]);

  return (
    <div className="flex justify-center  py-8 px-10 gap-4">
      <div className="max-w-lg  w-full flex flex-col items-center bg-[#a03de6] rounded-lg py-4 px-6 gap-3">
        <h1 className="text-2xl text-white">Password Generator</h1>
        <div className="flex items-center  w-full">
          <input
            type="text"
            className="bg-slate-300 rounded-l-lg  px-4 py-2 w-md"
            placeholder="password"
            value={password}
            readOnly
            ref={inputRef}
          />
          <button
            className="outline-none rounded-lg px-4 py-2 bg-blue-500"
            onClick={copyText}
          >
            copy
          </button>
        </div>
        <div className="flex w-full justify-around items-center">
          <div className="space-x-1">
            <input
              type="range"
              min={8}
              max={50}
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
            <label>length:{length}</label>
          </div>
          <div>
            <input
              type="checkbox"
              value={character}
              onChange={() => setCharacter((prev) => !prev)}
            />
            <label htmlFor="">character</label>
          </div>
          <div>
            <input
              type="checkbox"
              value={number}
              onChange={() => setNumber((prev) => !prev)}
            />
            <label htmlFor="">number</label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
