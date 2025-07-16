import React, { useEffect, useState } from 'react';
import { db } from './firebase';
import { collection, getDocs } from 'firebase/firestore';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      const snapshot = await getDocs(collection(db, 'rooms'));
      const roomData = snapshot.docs.map(doc => ({
        id: doc.id,
        occupants: doc.data().occupants || []
      }));
      setRooms(roomData);
    };

    fetchRooms();
  }, []);

  const getColor = (occupants) => {
    if (occupants.length === 2) return '#aaa';       // Full = Grey
    if (occupants.length === 1) return '#ffd700';    // One occupant = Yellow
    return '#7fff7f';                                // Empty = Green
  };

  return (
    <div className="admin-dashboard">
      <h2>📊 Admin Dashboard – Room Status</h2>
      <div className="room-grid">
        {rooms.map(({ id, occupants }) => (
          <div
            key={id}
            className="room-box"
            style={{
              backgroundColor: getColor(occupants),
              border: '1px solid #999',
              padding: '10px',
              margin: '5px',
              borderRadius: '6px',
              minWidth: '120px',
              textAlign: 'center'
            }}
          >
            <strong>{id}</strong>
            <p>{occupants.length}/2 booked</p>
            {occupants.map((name, i) => (
              <div key={i} style={{ fontSize: '0.9rem' }}>👤 {name}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
