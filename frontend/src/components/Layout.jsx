import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">
        <main className="main-content">
          <Outlet />
        </main>
        <footer className="footer">
          Plataforma de Gestión Comercial &copy; {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}