import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { db } from './firebase';
import {
  doc,
  getDoc,
  updateDoc,
  arrayUnion,
  collection,
  addDoc,
} from 'firebase/firestore';
import './FloorRooms.css';

const FloorRooms = () => {
  const { floorId } = useParams();
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const floors = {
    "Ground": [...Array(23)].map((_, i) => `${2001 + i}`).concat(["GR1", "GR2", "WO"]),
    "1st": [...Array(27)].map((_, i) => `${2101 + i}`).concat(["GR3"]),
    "2nd": [...Array(28)].map((_, i) => `${2201 + i}`)
  };

  const getColor = (occupants, roomNum) => {
    if (selectedRoom === roomNum) return '#ff4d4d'; // 🔴 Selected
    if (occupants.length === 2) return '#aaa';       // Full = Grey
    if (occupants.length === 1) return '#ffd700';    // Half = Yellow
    return '#7fff7f';                                // Empty = Green
  };

  useEffect(() => {
    const loadRooms = async () => {
      const roomNums = floors[floorId] || [];
      const results = await Promise.all(
        roomNums.map(async (roomNum) => {
          const roomRef = doc(db, 'rooms', `${floorId}_${roomNum}`);
          const snap = await getDoc(roomRef);
          if (snap.exists()) {
            const occupants = snap.data().occupants || [];
            return { roomNum, occupants };
          }
          return null;
        })
      );
      setRooms(results.filter(Boolean));
    };

    loadRooms();
  }, [floorId]);

  const handleRoomClick = (roomNum, occupants) => {
    if (occupants.length === 2) return; // Full, can't select
    setSelectedRoom(roomNum); // Always just 1 room selected
  };

  const handleSubmit = async () => {
    if (!name || !selectedRoom) {
      setMessage('❗ Please enter your name and select a room.');
      return;
    }

    const roomId = `${floorId}_${selectedRoom}`;
    const roomRef = doc(db, 'rooms', roomId);
    const snap = await getDoc(roomRef);
    const occupants = snap.data().occupants || [];

    if (occupants.length >= 2) {
      setMessage('🚫 Room already full. Try another one.');
      return;
    }

    await updateDoc(roomRef, {
      occupants: arrayUnion(name.trim())
    });

    await addDoc(collection(db, 'submissions'), {
      name: name.trim(),
      floor: floorId,
      room: selectedRoom,
      timestamp: new Date()
    });

    setMessage(`✅ Booking confirmed for ${selectedRoom} on ${floorId}`);
    setSelectedRoom(null);
    setName('');
  };

  return (
    <div className="floor-rooms">
      <h2>🏠 Booking Room on {floorId}</h2>

      <div className="room-grid">
        {rooms.map(({ roomNum, occupants }) => (
          <button
            key={roomNum}
            className="room-button"
            style={{
              backgroundColor: getColor(occupants, roomNum),
              border: selectedRoom === roomNum ? '3px solid black' : '1px solid #ccc',
              cursor: occupants.length === 2 ? 'not-allowed' : 'pointer'
            }}
            onClick={() => handleRoomClick(roomNum, occupants)}
          >
            {roomNum} ({occupants.length}/2)
          </button>
        ))}
      </div>

      {selectedRoom && (
        <div style={{ marginTop: '30px' }}>
          <input
            type="text"
            placeholder="Enter your team name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ padding: '10px', fontSize: '16px', marginBottom: '10px' }}
          />
          <br />
          <button
            onClick={handleSubmit}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              backgroundColor: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            🚀 Confirm Booking
          </button>
        </div>
      )}

      {message && (
        <p style={{ marginTop: '20px', color: message.includes('✅') ? 'green' : 'red' }}>
          {message}
        </p>
      )}
    </div>
  );
};

export default FloorRooms;
