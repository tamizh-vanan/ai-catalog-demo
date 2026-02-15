"use client";
import { useState } from "react";

export default function Quote() {
  const [quantity, setQuantity] = useState(1);
  const [result, setResult] = useState("");

  const generateQuote = async () => {
    const res = await fetch("/api/quote", {
      method: "POST",
      body: JSON.stringify({ quantity })
    });
    const data = await res.json();
    setResult(data.message);
  };

  return (
    <div>
      <h1>Quote Generator</h1>
      <input
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      />
      <button onClick={generateQuote}>Generate</button>
      <p>{result}</p>
    </div>
  );
}
