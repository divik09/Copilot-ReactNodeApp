import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="container">
      <h1>Welcome to Auth App</h1>
      <p>Please choose an option:</p>
      <Link to="/signup">Signup</Link> | <Link to="/login">Login</Link>
    </div>
  );
};
export default  LandingPage;
