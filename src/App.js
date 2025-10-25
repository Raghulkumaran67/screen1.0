import React, { useState } from "react";
import "./App.css";

const schemaOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

function App() {
  const [showPopup, setShowPopup] = useState(false);
  const [segmentName, setSegmentName] = useState("last_10_days_blog_visits");
  const [selectedSchemas, setSelectedSchemas] = useState([]);
  const [currentSchema, setCurrentSchema] = useState("");

  const handleAddSchema = () => {
    if (!currentSchema) return;
    const selectedOption = schemaOptions.find((s) => s.value === currentSchema);
    setSelectedSchemas([...selectedSchemas, selectedOption]);
    setCurrentSchema("");
  };

  const handleSchemaChange = (index, newValue) => {
    const updatedSchemas = [...selectedSchemas];
    updatedSchemas[index] = schemaOptions.find((s) => s.value === newValue);
    setSelectedSchemas(updatedSchemas);
  };

  const handleSaveSegment = async () => {
    const schemaData = selectedSchemas.map(s => ({ [s.value]: s.label }));
    const data = { segment_name: segmentName, schema: schemaData };
  
    try {
      const response = await fetch(
        "http://localhost:5000/save-segment",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );
  
      if (response.ok) {
        alert("Segment saved and sent to webhook!");
      } else {
        alert("Failed to send data to webhook.");
      }
    } catch (err) {
      console.error(err);
      alert("Error sending data: " + err.message);
    }

    setShowPopup(false);
    setSegmentName("");
    setSelectedSchemas([]);
  };
  
  
    
  const availableOptions = schemaOptions.filter(
    (opt) => !selectedSchemas.some((s) => s.value === opt.value)
  );

  return (
    <div className="app">
      <button className="btn" onClick={() => setShowPopup(true)}>
        Save segment
      </button>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <h2>Save Segment</h2>

            <label>Segment Name</label>
            <input
              type="text"
              value={segmentName}
              onChange={(e) => setSegmentName(e.target.value)}
              placeholder="Enter segment name"
            />

            <div className="blue-box">
              {selectedSchemas.map((schema, index) => (
                <select
                  key={index}
                  value={schema.value}
                  onChange={(e) => handleSchemaChange(index, e.target.value)}
                >
                  {schemaOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ))}
            </div>

            <label>Add schema to segment</label>
            <select
              value={currentSchema}
              onChange={(e) => setCurrentSchema(e.target.value)}
            >
              <option value="">Select schema</option>
              {availableOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <button className="link-btn" onClick={handleAddSchema}>
              + Add new schema
            </button>

            <div className="popup-buttons">
              <button className="btn cancel" onClick={() => setShowPopup(false)}>
                Cancel
              </button>
              <button className="btn save" onClick={handleSaveSegment}>
                Save the segment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
