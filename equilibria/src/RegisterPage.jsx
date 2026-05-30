import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './AuthContext';
import logo from './assets/logo.jpeg';

function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient'); // Rol por defecto
  const [error, setError] = useState('');
  const { register } = useAuth();

  const handleRegister = (event) => {
    event.preventDefault();
    setError('');
    const result = register(email, password, role);
    if (!result.success) {
      setError(result.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="card">
        <div className="auth-card-logo">
          <img src={logo} alt="Logo Equilibria" />
        </div>
        <h1>Crear una Cuenta</h1>
        <p>Regístrate para empezar a usar Equilibria.</p>

      <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', margin: '2rem 0' }}>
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
        
        <fieldset style={{ border: 'none', padding: 0, margin: 0, textAlign: 'left' }}>
          <legend style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Selecciona tu rol:</legend>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="radio" name="role" value="patient" checked={role === 'patient'} onChange={(e) => setRole(e.target.value)} />
              Soy Paciente
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="radio" name="role" value="psychologist" checked={role === 'psychologist'} onChange={(e) => setRole(e.target.value)} />
              Soy Psicóloga
            </label>
          </div>
        </fieldset>

        {error && <p style={{ color: 'var(--primary-pink)', margin: 0, fontWeight: 'bold' }}>{error}</p>}
        <button type="submit">Registrarse</button>
      </form>

      <p style={{ marginTop: '2rem', fontSize: '0.9rem' }}>
        ¿Ya tienes una cuenta?{' '}
        <Link to="/" style={{ fontWeight: 'bold' }}>Inicia sesión</Link>
      </p>
    </div>
    </div>
  );
}

export default RegisterPage;