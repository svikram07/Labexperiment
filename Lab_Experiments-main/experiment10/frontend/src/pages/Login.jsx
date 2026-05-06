import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.msg || 'Unable to connect to the server. Please ensure the backend and database are running.');
    }
  };

  return (
    <div className="auth-container card-shadow">
      <h2>Welcome Back</h2>
      {error && <div className="error-msg">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@mail.com"
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>
        <button type="submit" className="btn-primary">
          Sign In
        </button>
      </form>
      <p style={{marginTop: '1.5rem', textAlign: 'center', color: 'var(--text-muted)'}}>
        Don't have an account? <Link to="/register" style={{color: 'var(--primary)', fontWeight: '600'}}>Register</Link>
      </p>
    </div>
  );
};

export default Login;
