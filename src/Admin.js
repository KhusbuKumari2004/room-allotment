// src/Admin.js
import React, { useEffect, useState } from 'react';
import { db } from './firebase';
import { collection, getDocs } from 'firebase/firestore';

const Admin = () => {
  const [submissions, setSubmissions] = useState([]);
  const [rooms, setRooms] = useState(generateRooms());

  function generateRooms() {
    const r = [];
    for (let i = 201; i <= 230; i++) r.push({ room: i, filled: false, pair: [] });
    return r;
  }

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, 'submissions'));
      const data = querySnapshot.docs.map(doc => doc.data());
      data.sort((a, b) => a.timestamp.seconds - b.timestamp.seconds); // FCFS
      setSubmissions(data);
    };
    fetchData();
  }, []);

  const handleAutoAssign = () => {
    const assigned = new Set();
    const noPref = [];

    const updatedRooms = [...rooms];

    // Step 1: Mutual prefs
    submissions.forEach((entry) => {
      if (entry.roommate && !assigned.has(entry.name)) {
        const match = submissions.find(e => e.name === entry.roommate && e.roommate === entry.name);
        if (match && !assigned.has(match.name)) {
          const free = updatedRooms.find(r => !r.filled);
          if (free) {
            free.pair = [entry.name, match.name];
            free.filled = true;
            assigned.add(entry.name);
            assigned.add(match.name);
          }
        }
      } else if (!entry.roommate) {
        noPref.push(entry.name);
      }
    });

    // Step 2: Pair no-pref people
    for (let i = 0; i < noPref.length - 1; i += 2) {
      const free = updatedRooms.find(r => !r.filled);
      if (free) {
        free.pair = [noPref[i], noPref[i + 1]];
        free.filled = true;
      }
    }

    setRooms(updatedRooms);
  };

  return (
    <div>
      <h2>🛠 Admin Panel</h2>
      <button onClick={handleAutoAssign}>Auto-Assign Rooms</button>

      <h3>Room Allotment Results:</h3>
      <ul>
        {rooms.filter(r => r.filled).map((r, i) => (
          <li key={i}>Room {r.room}: {r.pair.join(" & ")}</li>
        ))}
      </ul>
    </div>
  );
};

export default Admin;
