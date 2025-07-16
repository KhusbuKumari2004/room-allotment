// src/FloorList.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FloorList.css';

const FloorList = () => {
  const navigate = useNavigate();
  const floors = ["Ground", "1st", "2nd"];

  return (
    <div className="floor-list">
      <h2>🏢 Choose a Floor</h2>
      {floors.map((floor) => (
        <div
          key={floor}
          className="floor-card"
          onClick={() => navigate(`/floors/${floor}`)}
        >
          {floor} Floor →
        </div>
      ))}
    </div>
  );
};

export default FloorList;
