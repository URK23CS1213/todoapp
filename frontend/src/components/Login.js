import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Card, Form, Button, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { FaEnvelope, FaLock, FaSignInAlt } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';
import { authAPI } from '../utils/api';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect if already logged in
    if (user) {
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      const response = await authAPI.login({ email, password });
      const { token, ...userData } = response.data;

      login(userData, token);
      toast.success(`Welcome back, ${userData.username}!`);

      // Redirect based on role
      if (userData.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error(error.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="login-wrapper fade-in">
          <Card className="login-card glass-effect">
            <Card.Body className="p-5">
              <div className="text-center mb-4">
                <div className="login-icon-wrapper mb-3">
                  <FaSignInAlt className="login-icon" />
                </div>
                <h2 className="login-title">Task Scheduler</h2>
                <p className="text-muted">Sign in to manage your tasks</p>
              </div>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <div className="input-group-custom">
                    <FaEnvelope className="input-icon" />
                    <Form.Control
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input-field"
                      disabled={loading}
                    />
                  </div>
                </Form.Group>

                <Form.Group className="mb-4">
                  <div className="input-group-custom">
                    <FaLock className="input-icon" />
                    <Form.Control
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="input-field"
                      disabled={loading}
                    />
                  </div>
                </Form.Group>

                <Button
                  type="submit"
                  className="w-100 login-button btn-animated"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Spinner animation="border" size="sm" className="me-2" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      <FaSignInAlt className="me-2" />
                      Sign In
                    </>
                  )}
                </Button>
              </Form>

              <div className="mt-4 text-center">
                <small className="text-muted">
                  Demo: admin@test.com / admin123 (Admin) | user@test.com / user123 (User)
                </small>
              </div>
            </Card.Body>
          </Card>
        </div>
      </Container>
    </div>
  );
};

export default Login;
