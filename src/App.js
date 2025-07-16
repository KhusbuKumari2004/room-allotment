// src/App.js
import React, { useState } from 'react';
import { db } from './firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom'; // <-- Add this line
import './App.css'; // optional for your styles

function App() {
  const [name, setName] = useState('');
  const [roommate, setRoommate] = useState('');
  const [floor, setFloor] = useState('Ground'); // default floor
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Submitted form:", name, roommate, floor); // debug log

    try {
      await addDoc(collection(db, 'submissions'), {
        name: name.trim(),
        roommate: roommate.trim() || null,
        floor,
        timestamp: new Date() // fallback to JS date
      });
      console.log("✅ Submitted!");
      setSubmitted(true);
    } catch (error) {
      console.error("❌ Firestore error:", error);
      alert("Something went wrong. Try again.");
    }
  };

  return (
    <div className="App">
      <h2>🏠 Roommate Preference Form</h2>

      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <label>Your Full Name:</label><br />
          <input
            type="text"
            placeholder="e.g. Khusbu Kumari"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          /><br /><br />

          <label>Roommate Preference (optional):</label><br />
          <input
            type="text"
            placeholder="e.g. Ananya Das"
            value={roommate}
            onChange={(e) => setRoommate(e.target.value)}
          /><br /><br />

        <label>Select Floor:</label><br />
<div style={{ marginBottom: '20px' }}>
  {['Ground', '1st', '2nd'].map((flr) => (
    <button
      key={flr}
      onClick={() => navigate(`/floors/${flr}`)}
      style={{
        marginRight: '10px',
        padding: '10px 16px',
        backgroundColor: '#f0f0f0',
        color: '#000',
        border: '1px solid #ccc',
        borderRadius: '6px',
        cursor: 'pointer'
      }}
    >
      {flr} Floor →
    </button>
  ))}
</div>
          <button type="submit">Submit</button>
        </form>
      ) : (
        <p style={{ color: 'green' }}>✅ Form submitted successfully!</p>
      )}
    </div>
  );
}

export default App;
