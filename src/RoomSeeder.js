import React from 'react';
import { db } from './firebase';
import { doc, setDoc } from 'firebase/firestore';

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const RoomSeeder = () => {
  const generateRooms = async () => {
    
      const floors = {
  "Ground": [...Array(23)].map((_, i) => `${2001 + i}`).concat(["GR1", "GR2", "WO"]),
  "1st": [...Array(27)].map((_, i) => `${2101 + i}`).concat(["GR3"]),
  "2nd": [...Array(28)].map((_, i) => `${2201 + i}`)
};



    let total = 0;

    // ...existing code...
for (const floor in floors) {
  for (const room of floors[floor]) {
    const roomId = `${floor}_${room.trim()}`; // ✅ this must be used
    console.log("🛠️ Attempting to create:", roomId);
    try {
      await setDoc(doc(db, 'rooms', roomId), {
        occupants: []
      });
      console.log(`✅ Created: ${roomId}`);
      total++;
      await delay(100); // 🔁 Adds 100ms delay between writes
    } catch (err) {
      console.error(`❌ Failed to create ${roomId}`, err);
    }
  }
}
// ...existing code...

    alert(`🚀 Done! ${total} rooms created.`);
  };

  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h2>🛠️ Admin: Seed All Rooms</h2>
      <button onClick={generateRooms} style={{
        padding: '12px 24px',
        fontSize: '16px',
        background: '#1f7cff',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer'
      }}>
        🚀 Seed 82 Rooms to Firestore
      </button>
    </div>
  );
};

export default RoomSeeder;