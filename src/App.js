import React, { useState, useCallback, useEffect } from "react";

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);

  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);

  const [copied, setCopied] = useState(false);

  // Generate password
  const generatePassword = useCallback(() => {
    let chars = "";
    if (uppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (numbers) chars += "0123456789";
    if (symbols) chars += "!@#$%^&*()";

    if (!chars) {
      setPassword("Select options");
      return;
    }

    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }

    setPassword(result);
  }, [length, uppercase, lowercase, numbers, symbols]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  // Copy
  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-md p-6">

        {/* Title */}
        <h1 className="text-2xl font-semibold text-gray-800 mb-4">
          Password Generator
        </h1>

        <hr className="mb-5" />

        {/* Password Box */}
        <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50 mb-6">
          <input
            type="text"
            value={password}
            readOnly
            className="w-full bg-transparent outline-none text-gray-700"
          />
          <button
            onClick={copyToClipboard}
            className="text-gray-500 hover:text-black transition"
          >
            {copied ? "✓" : "📋"}
          </button>
        </div>

        {/* Length */}
        <div className="flex justify-between mb-2 text-gray-700">
          <span>Length</span>
          <span>{length}</span>
        </div>

        <input
          type="range"
          min="6"
          max="20"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full accent-indigo-500 mb-6"
        />

        {/* Options */}
        <h2 className="text-gray-800 font-medium mb-3">
          Include Characters
        </h2>

        <div className="grid grid-cols-2 gap-3 mb-6 text-gray-700">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={() => setUppercase(!uppercase)}
              className="accent-indigo-500"
            />
            Uppercase (A-Z)
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={lowercase}
              onChange={() => setLowercase(!lowercase)}
              className="accent-indigo-500"
            />
            Lowercase (a-z)
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={numbers}
              onChange={() => setNumbers(!numbers)}
              className="accent-indigo-500"
            />
            Numbers (0-9)
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={symbols}
              onChange={() => setSymbols(!symbols)}
              className="accent-indigo-500"
            />
            Symbols (!@#$%)
          </label>
        </div>

        {/* Button */}
        <button
          onClick={generatePassword}
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl font-medium transition"
        >
          Generate Password
        </button>
      </div>
    </div>
  );
}

export default App;