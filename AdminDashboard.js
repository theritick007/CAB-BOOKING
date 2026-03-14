import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DriverList = () => {
  const [drivers, setDrivers] = useState([]);

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/drivers', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDrivers(response.data);
      } catch (error) {
        console.error('Error fetching drivers');
      }
    };
    fetchDrivers();
  }, []);

  return (
    <div>
      <h2>Available Drivers</h2>
      <ul className="list-group">
        {drivers.map((driver) => (
          <li key={driver._id} className="list-group-item">
            <strong>{driver.name}</strong> - {driver.carNumber} ({driver.status})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DriverList;