import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './AuthContext';
import logo from './assets/logo.jpeg';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleLogin = (event) => {
    event.preventDefault();
    setError(''); // Limpiar errores previos
    const success = login(email, password);
    if (!success) {
      setError('Email o contraseña incorrectos.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-stars">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="card">
        <div className="auth-card-logo">
          <img src={logo} alt="Logo Equilibria" />
        </div>
        <h1>Bienvenido a Equilibria</h1>
        <p>Inicia sesión para continuar.</p>

      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', margin: '2rem 0' }}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Contraseña"
          required
        />
        {error && <p style={{ color: 'var(--primary-pink)', margin: 0, fontWeight: 'bold' }}>{error}</p>}
        <button type="submit">Iniciar Sesión</button>
      </form>

      <p style={{ marginTop: '2rem', fontSize: '0.9rem' }}>
        ¿No tienes una cuenta?{' '}
        <Link to="/register" style={{ fontWeight: 'bold' }}>
          Regístrate aquí
        </Link>
      </p>
    </div>
    </div>
  );
}

export default LoginPage;