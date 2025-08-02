import { useState } from 'react';
import '../Service/Guilty.css';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  const [value, setValue] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleChanges = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Get all users (array) from localStorage or default to empty array
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if user already exists by email
    const userExists = users.some((user) => user.email === value.email);
    if (userExists) {
      alert('User already exists!');
      return;
    }

    // Add new user to array
    const updatedUsers = [...users, value];
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    // Save current user separately for session (if needed)
    localStorage.setItem('user', JSON.stringify(value));

    alert('Registered successfully!');
    navigate('/Login');
  };

  return (
    <div className="container">
      <div className="first">
        <h1>Create An Account</h1>
        <form onSubmit={handleSubmit}>
          <div className="Name">
            <input
              name="name"
              type="text"
              placeholder="Enter your name"
              value={value.name}
              onChange={handleChanges}
              required
            />
            <label htmlFor="name">Your Name</label>
          </div>

          <div className="mail">
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={value.email}
              onChange={handleChanges}
              required
            />
            <label htmlFor="email">Your Email</label>
          </div>

          <div className="password">
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              value={value.password}
              onChange={handleChanges}
              required
            />
            <label htmlFor="password">Password</label>
          </div>

          <button className="btn" type="submit">
            Register
          </button>
        </form>

        <div className="login">
          <p>
            Already have an account? <Link to="/Login">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
