import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../api/authService';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = isRegister
        ? await register(username, password, email)
        : await login(username, password);
      loginUser(res.data.token, { username: res.data.username, role: res.data.role });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Usuario o contraseña incorrectos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-brand">
        <div>
          <div className="login-logo">GC</div>
          <h1>Gestión Comercial</h1>
          <p className="login-tagline">Plataforma de Gestión Comercial (ERP)</p>
          <ul className="login-features">
            <li>Punto de Venta</li>
            <li>Inventario</li>
            <li>Clientes y Fidelización</li>
            <li>Empleados y Permisos</li>
            <li>Reportes y Análisis</li>
          </ul>
        </div>
        <p className="login-brand-footer">&copy; {new Date().getFullYear()} Gestión Comercial</p>
      </div>

      <div className="login-card">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>{isRegister ? 'Crear cuenta' : 'Bienvenido de nuevo'}</h2>
          <p className="login-subtitle">
            {isRegister ? 'Completa tus datos para registrarte' : 'Inicia sesión para acceder al sistema'}
          </p>
          {error && <div className="alert alert-error">{error}</div>}
          <div className="form-group">
            <label htmlFor="username">Usuario</label>
            <input
              id="username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          {isRegister && (
            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          )}
          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Cargando...' : isRegister ? 'Registrarse' : 'Iniciar Sesión'}
          </button>
          {!isRegister && (
            <p className="login-hint">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Contacta al administrador para restablecer tu contraseña.');
                }}
              >
                ¿Olvidaste tu contraseña?
              </a>
            </p>
          )}
          <p className="login-hint">
            {isRegister ? (
              <>¿Ya tienes cuenta? <a href="#" onClick={(e) => { e.preventDefault(); setIsRegister(false); setError(''); }}>Inicia sesión</a></>
            ) : (
              <>¿No tienes cuenta? <a href="#" onClick={(e) => { e.preventDefault(); setIsRegister(true); setError(''); }}>Regístrate</a></>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}