import React, { useState } from 'react';
import { db } from './firebase';
import {
  doc,
  getDoc,
  updateDoc,
  arrayUnion,
  collection,
  addDoc
} from 'firebase/firestore';
import './RoomBooking.css';

const floors = {
  "Ground": [...Array(23)].map((_, i) => `${2001 + i}`).concat(["GR1", "GR2", "WO"]),
  "1st": [...Array(27)].map((_, i) => `${2101 + i}`).concat(["GR3"]),
  "2nd": [...Array(28)].map((_, i) => `${2201 + i}`)
};

const RoomBooking = () => {
  const [name, setName] = useState('');
  const [floor, setFloor] = useState('');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [message, setMessage] = useState('');

  const getColor = (occupants) => {
    if (occupants.length === 2) return '#aaa';       // Full = Grey
    if (occupants.length === 1) return '#ffd700';    // 1 Person = Yellow
    return '#7fff7f';                                 // Empty = Green
  };

  const loadRooms = async (selectedFloor) => {
    const roomList = floors[selectedFloor];
    const promises = roomList.map(async (roomNum) => {
      const roomId = `${selectedFloor}_${roomNum.trim()}`;
      const roomRef = doc(db, 'rooms', roomId);
      const snap = await getDoc(roomRef);
      if (snap.exists()) {
        const occupants = snap.data().occupants || [];
        return { roomNum, occupants };
      } else {
        return null;
      }
    });

    const results = await Promise.all(promises);
    const filteredRooms = results.filter((room) => room !== null);
    setRooms(filteredRooms);
  };

  const handleBooking = async () => {
    if (!name || !floor || !selectedRoom) {
      setMessage('❗ Please fill all fields.');
      return;
    }

    const roomId = `${floor}_${selectedRoom}`;
    const roomRef = doc(db, 'rooms', roomId);
    const snap = await getDoc(roomRef);

    if (!snap.exists()) {
      setMessage('❌ Room not found.');
      return;
    }

    const occupants = snap.data().occupants || [];
    if (occupants.length >= 2) {
      setMessage('🚫 Room full. Choose another one.');
      return;
    }

    await updateDoc(roomRef, {
      occupants: arrayUnion(name.trim())
    });

    await addDoc(collection(db, 'submissions'), {
      name: name.trim(),
      floor,
      room: selectedRoom,
      timestamp: new Date()
    });

    setMessage(`✅ Booked ${selectedRoom} on ${floor}`);
    loadRooms(floor);
  };

  return (
    <div className="booking-container">
      <h2>🏠 Room Booking</h2>

      <div className="form-group">
        <label>Name:</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name"
        />
      </div>

      <div className="form-group">
        <label>Select Floor:</label>
        <select
          value={floor}
          onChange={(e) => {
            const selected = e.target.value;
            setFloor(selected);
            loadRooms(selected);
          }}
        >
          <option value="">-- Select Floor --</option>
          <option value="Ground">Ground Floor</option>
          <option value="1st">1st Floor</option>
          <option value="2nd">2nd Floor</option>
        </select>
      </div>

      {floor && (
        <div className="room-grid">
          {rooms.map(({ roomNum, occupants }) => (
            <button
              key={roomNum}
              className="room-button"
              style={{
                backgroundColor: getColor(occupants),
                border: selectedRoom === roomNum ? '3px solid black' : '1px solid #ccc'
              }}
              onClick={() => {
                if (occupants.length < 2) setSelectedRoom(roomNum);
              }}
            >
              {roomNum} ({occupants.length}/2)
            </button>
          ))}
        </div>
      )}

      {selectedRoom && (
        <div className="confirm-box">
          <p>🛏️ Selected Room: {selectedRoom}</p>
          <button onClick={handleBooking}>✅ Confirm Booking</button>
        </div>
      )}

      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default RoomBooking;
