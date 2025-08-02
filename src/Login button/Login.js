import { useState, useEffect } from 'react';
import { FaEyeSlash, FaEye } from 'react-icons/fa';
import '../Service/App.css';
import { useNavigate, Link} from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [value, setValue] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    const savedEmail = localStorage.getItem('rememberedEmail');
    if (savedEmail) {
      setValue(prev => ({ ...prev, email: savedEmail }));
      setRememberMe(true);
    }
  }, []);

  const handleChange = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
    setLoginError('');
  };

  const handleCheckbox = (e) => {
    setRememberMe(e.target.checked);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!value.email) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(value.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!value.password) {
      newErrors.password = 'Password is required';
    } else if (value.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const Loggeduser = JSON.parse(localStorage.getItem('users'));

    if (!Loggeduser) {
      setLoginError('No user found. Please register first.');
      return;
    }

    if (
      value.email === Loggeduser.email &&
      value.password === Loggeduser.password
    ) {
      if (rememberMe) {
        localStorage.setItem('rememberedEmail', value.email);
      } else {
        localStorage.removeItem('rememberedEmail');
      }
      navigate('/Register');     // Redirect to your page after successful login
    } else {
      setLoginError('Wrong email or password');
    }
  };

  return (
    <div className="container">
      <h2>Welcome back to Guilty or Not</h2>
      <p>Are you ready to access our service?</p>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address:</label>
            <input
              type="text"
              name="email"
              placeholder="Enter your email"
              onChange={handleChange}
              value={value.email}
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter your password"
                onChange={handleChange}
                value={value.password}
              />
              <button type="button" className="eye-button" onClick={togglePasswordVisibility}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && <span className="error">{errors.password}</span>}
          </div>

          <div className="form-group checkbox-group">
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={handleCheckbox}
            />
            <label htmlFor="remember">Remember me</label>
          </div>

          {loginError && <span className="error">{loginError}</span>}

          <button type="submit" className="btn">Login</button>

          <div className="form-footer">
            <p className="forgot-password"><a href="/">Forgot Password?</a></p>
            <p className="create-account">Don't have an account? <Link to="/Register">Create Account</Link></p>
            <p className="terms">
              By logging in, you agree to our <a href="/">Terms of Service</a> and <a href="/">Privacy Policy</a>.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
