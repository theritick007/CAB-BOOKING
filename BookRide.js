import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">Cab Booking</Link>
        <div className="navbar-nav ms-auto">
          {!token ? (
            <>
              <Link className="nav-link" to="/login">Login</Link>
              <Link className="nav-link" to="/register">Register</Link>
              <Link className="nav-link" to="/driver-register">Driver Register</Link>
            </>
          ) : (
            <>
              <Link className="nav-link" to="/book-ride">Book Ride</Link>
              <Link className="nav-link" to="/ride-history">Ride History</Link>
              {user?.role === 'admin' && <Link className="nav-link" to="/admin">Admin</Link>}
              <button className="btn btn-outline-light ms-2" onClick={handleLogout}>Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;