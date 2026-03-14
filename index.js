import React, { useState } from 'react';
import axios from 'axios';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    pickupLocation: '',
    dropLocation: '',
  });
  const [ride, setRide] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:5000/api/rides/book', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRide(response.data);
    } catch (error) {
      alert('Error booking ride');
    }
  };

  const handlePay = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/rides/pay', { rideId: ride.ride._id }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert('Payment successful');
      setRide(null);
    } catch (error) {
      alert('Payment failed');
    }
  };

  return (
    <div>
      <h2>Book a Ride</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Pickup Location</label>
          <input
            type="text"
            name="pickupLocation"
            className="form-control"
            value={formData.pickupLocation}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label>Drop Location</label>
          <input
            type="text"
            name="dropLocation"
            className="form-control"
            value={formData.dropLocation}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">Book Ride</button>
      </form>
      {ride && (
        <div className="mt-4">
          <h3>Ride Details</h3>
          <p>Driver: {ride.driver.name}</p>
          <p>Car: {ride.driver.carNumber}</p>
          <p>Distance: {ride.distance} km</p>
          <p>Fare: ₹{ride.fare}</p>
          <button className="btn btn-success" onClick={handlePay}>Pay Now</button>
        </div>
      )}
    </div>
  );
};

export default BookingForm;