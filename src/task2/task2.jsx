import { useState } from "react";
import JsonNode from "./JsonNode";


export default function Task2 () {

    // стани компонента
    const [text, setText] = useState('')
    const [jsonData, setJsonData] = useState(null);
    const [error, setError] = useState("");


    const handleSubmit = () => {
    setError("");
    let inputToParse = text;

    if (text === "default") {
      inputToParse = JSON.stringify({
        team: "Розробники",
        active: true,
        members: [
          { id: 1, name: "Олексій", role: "Frontend" },
          { id: 2, name: "Марія", role: "Backend" },
          { id: 3, name: "Іван", role: "Design" },
        ],
        project: {
          name: "E-commerce Platform",
          version: 1.5,
        },
      });
    }

    try {
      const parsed = JSON.parse(inputToParse);
      setJsonData(parsed);
      setText(""); // Clear textarea on success
    } catch (e) {
      setError("Invalid JSON format: " + e.message);
      setJsonData(null);
    }
  };



    return (
        <div style={{ padding: "20px" }}>
        <h2>JSON Tree Viewer</h2>
        <textarea
            value={text}
            placeholder='Type "default" or paste JSON here...'
            //виконується кожен раз коли змінюється зміст textarea
            onChange={(e) => {//(e) об'єкт події
            setText(e.target.value);
            e.target.style.height = "auto";
            e.target.style.height = e.target.scrollHeight + "px";
            }}
            style={{
            width: "100%",
            maxWidth: "60rem",
            minHeight: "100px",
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            }}
        />
        <br />
        <button 
            onClick={handleSubmit} 
            style={{ marginTop: "10px", padding: "8px 16px", cursor: "pointer" }}
        >
            Show Tree
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <div id="result" style={{ marginTop: "20px", background: "#f9f9f9", padding: "15px", borderRadius: "8px" }}>
            {jsonData && <JsonNode label="root" value={jsonData} />}
        </div>
        </div>
    );



}