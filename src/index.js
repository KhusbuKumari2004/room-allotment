import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Admin from './Admin';
import RoomBooking from './RoomBooking';
import RoomSeeder from './RoomSeeder';
import AdminDashboard from './AdminDashboard';
import FloorList from './FloorList';
import FloorRooms from './FloorRooms';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/book" element={<RoomBooking />} />
      <Route path="/seed" element={<RoomSeeder />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/floors" element={<FloorList />} />
      <Route path="/floors/:floorId" element={<FloorRooms />} />
    </Routes>
  </BrowserRouter>
);