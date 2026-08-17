import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { changePassword } from '../api/authService';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [invOpen, setInvOpen] = useState(true);
  const [open, setOpen] = useState(false);
  const [showPwModal, setShowPwModal] = useState(false);
  const [pwForm, setPwForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
  const [pwError, setPwError] = useState('');
  const [pwSuccess, setPwSuccess] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const closeAll = () => setOpen(false);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwError('');
    setPwSuccess('');
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwError('Las contraseñas no coinciden');
      return;
    }
    if (pwForm.newPassword.length < 6) {
      setPwError('La contraseña debe tener al menos 6 caracteres');
      return;
    }
    try {
      await changePassword(pwForm.oldPassword, pwForm.newPassword);
      setPwSuccess('Contraseña actualizada correctamente');
      setPwForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => setShowPwModal(false), 1500);
    } catch (err) {
      setPwError(err.response?.data?.error || 'Error al cambiar la contraseña');
    }
  };

  return (
    <>
      <div className={`sidebar${open ? ' open' : ''}`}>
        <div className="sidebar-brand">
          <NavLink to="/" onClick={closeAll}>Gestión Comercial</NavLink>
          <small>Plataforma ERP</small>
        </div>

        <nav className="sidebar-menu">
          <NavLink to="/" end className="sidebar-item" onClick={closeAll}>Inicio</NavLink>
          <NavLink to="/punto-de-venta" className="sidebar-item" onClick={closeAll}>Punto de Venta</NavLink>

          <button
            type="button"
            className={`sidebar-item${invOpen ? ' open' : ''}`}
            onClick={() => setInvOpen(!invOpen)}
          >
            Inventario <span className="sidebar-caret">▾</span>
          </button>
          <div className="sidebar-submenu" style={invOpen ? {} : { display: 'none' }}>
            <NavLink to="/equipos" onClick={closeAll}>Equipos</NavLink>
            <NavLink to="/categorias" onClick={closeAll}>Categorías</NavLink>
            <NavLink to="/empleados" onClick={closeAll}>Empleados</NavLink>
          </div>

          <NavLink to="/clientes" className="sidebar-item" onClick={closeAll}>Clientes</NavLink>
          <NavLink to="/reportes" className="sidebar-item" onClick={closeAll}>Reportes</NavLink>
        </nav>

        <div className="sidebar-user">
          <span className="sidebar-user-name">{user?.username}</span>
          <span className="sidebar-user-role">{user?.role}</span>
          <button onClick={() => setShowPwModal(true)} className="sidebar-link">Cambiar contraseña</button>
          <button onClick={handleLogout} className="sidebar-link">Cerrar sesión</button>
        </div>
      </div>

      {open && <div className="sidebar-overlay" onClick={() => setOpen(false)} />}

      <div className="mobile-topbar">
        <span>Gestión Comercial</span>
        <button type="button" onClick={() => setOpen(true)}>☰</button>
      </div>

      {showPwModal && (
        <div className="modal-backdrop">
          <div className="card" style={{ width: 400, maxWidth: '90vw' }}>
            <h2>Cambiar Contraseña</h2>
            {pwError && <div className="alert alert-error">{pwError}</div>}
            {pwSuccess && <div className="alert alert-success">{pwSuccess}</div>}
            <form onSubmit={handleChangePassword}>
              <div className="form-group">
                <label>Contraseña actual</label>
                <input type="password" value={pwForm.oldPassword}
                  onChange={(e) => setPwForm({ ...pwForm, oldPassword: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Nueva contraseña</label>
                <input type="password" value={pwForm.newPassword}
                  onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })} required minLength={6} />
              </div>
              <div className="form-group">
                <label>Confirmar nueva contraseña</label>
                <input type="password" value={pwForm.confirmPassword}
                  onChange={(e) => setPwForm({ ...pwForm, confirmPassword: e.target.value })} required />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Actualizar</button>
                <button type="button" className="btn" onClick={() => { setShowPwModal(false); setPwError(''); setPwSuccess(''); }}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}