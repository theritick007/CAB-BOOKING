import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    const fetchRides = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/rides/all', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRides(response.data);
      } catch (error) {
        console.error('Error fetching rides');
      }
    };
    fetchRides();
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <h3>Total Rides: {rides.length}</h3>
      <table className="table">
        <thead>
          <tr>
            <th>User</th>
            <th>Driver</th>
            <th>Pickup</th>
            <th>Drop</th>
            <th>Fare</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rides.map((ride) => (
            <tr key={ride._id}>
              <td>{ride.userId?.name}</td>
              <td>{ride.driverId?.name}</td>
              <td>{ride.pickupLocation}</td>
              <td>{ride.dropLocation}</td>
              <td>₹{ride.fare}</td>
              <td>{ride.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;