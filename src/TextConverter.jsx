import { useState } from "react";

function TextConverter() {
  const [inputText, setInputText] = useState("");

  const convertUppercase = () => {
    setInputText(inputText.toUpperCase());
  };

  const convertLowercase = () => {
    setInputText(inputText.toLowerCase());
  };

  const clearText = () => {
    setInputText("");
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "50px auto",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1>Text Converter</h1>

      <input
        type="text"
        placeholder="Enter text..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          fontSize: "16px",
        }}
      />

      <div style={{ marginTop: "15px" }}>
        <button onClick={convertUppercase}>
          UPPERCASE
        </button>

        <button
          onClick={convertLowercase}
          style={{ marginLeft: "10px" }}
        >
          LOWERCASE
        </button>

        <button
          onClick={clearText}
          style={{ marginLeft: "10px" }}
        >
          CLEAR
        </button>
      </div>

      <div style={{ marginTop: "30px" }}>
        <h3>Output</h3>
        <p>{inputText}</p>
      </div>
    </div>
  );
}

export default TextConverter;