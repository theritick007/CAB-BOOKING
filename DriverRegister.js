import React, { useState, useEffect } from 'react';
import axios from 'axios';

const RideHistory = () => {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    const fetchRides = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/rides', {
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
      <h2>Ride History</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Pickup</th>
            <th>Drop</th>
            <th>Driver</th>
            <th>Fare</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {rides.map((ride) => (
            <tr key={ride._id}>
              <td>{ride.pickupLocation}</td>
              <td>{ride.dropLocation}</td>
              <td>{ride.driverId?.name}</td>
              <td>₹{ride.fare}</td>
              <td>{ride.status}</td>
              <td>{new Date(ride.date).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RideHistory;