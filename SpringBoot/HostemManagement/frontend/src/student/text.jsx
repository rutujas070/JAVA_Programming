import { useState } from "react";

export default function Test() {
  const [text, setText] = useState("");

  return (
    <div style={{ padding: 40 }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          border: "2px solid black",
          padding: "10px",
          width: "300px",
        }}
      />

      <h2>{text}</h2>
    </div>
  );
}