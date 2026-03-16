import { useState } from "react";

// Recursive component to render each level of the JSON tree
const JsonNode = ({ label, value }) => {
  const [isOpen, setIsOpen] = useState(true);
  
  // Check if the value is an object or array (i.e., needs a folder/accordion)
  const isExpandable = value !== null && typeof value === "object";
  const isArray = Array.isArray(value);

  const toggle = () => setIsOpen(!isOpen);

  // Styling constants
  const nodeStyle = { marginLeft: "20px", fontFamily: "monospace", fontSize: "14px" };
  const toggleStyle = { cursor: "pointer", marginRight: "5px", color: "#007bff", fontWeight: "bold" };

  return (
    <div style={nodeStyle}>
      <div onClick={isExpandable ? toggle : null} style={isExpandable ? { cursor: "pointer" } : {}}>
        {isExpandable && (
          <span style={toggleStyle}>{isOpen ? "▼" : "▶"}</span>
        )}
        
        <span style={{ fontWeight: "600", color: "#881391" }}>{label}</span>
        {label && ": "}

        {!isExpandable ? (
          // Render Primitives (Strings, Numbers, Booleans)
          <span style={{ color: typeof value === "string" ? "#c41a16" : "#1c00cf" }}>
            {String(value)}
          </span>
        ) : (
          // Render Object/Array brackets
          <span style={{ color: "#555" }}>{isArray ? `Array [${value.length}]` : "Object {}"}</span>
        )}
      </div>

      {/* Recursive call: if open and expandable, map through children */}
      {isExpandable && isOpen && (
        <div style={{ borderLeft: "1px solid #ddd", marginLeft: "10px" }}>
          {Object.entries(value).map(([key, val]) => (
            <JsonNode key={key} label={key} value={val} />
          ))}
        </div>
      )}
    </div>
  );
};

export default JsonNode;