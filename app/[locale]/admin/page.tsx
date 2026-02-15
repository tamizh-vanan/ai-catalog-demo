"use client";
import { useState } from "react";

export default function Admin() {
  const [title, setTitle] = useState("");

  const createProduct = async () => {
    await fetch("/api/products", {
      method: "POST",
      body: JSON.stringify({
        title: { en: title, fr: title },
        description: { en: "Demo desc", fr: "Demo desc" },
        price: 100,
        featured: false,
        slug: title.toLowerCase()
      })
    });
    alert("Product Created");
  };

  return (
    <div>
      <h1>Admin</h1>
      <input
        placeholder="Product name"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={createProduct}>Create</button>
    </div>
  );
}
