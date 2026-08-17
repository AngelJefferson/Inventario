import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MODULES = [
  { title: 'Punto de Venta', desc: 'Registrar ventas y generar comprobantes', to: '/punto-de-venta', badge: 'Próximamente' },
  { title: 'Inventario', desc: 'Equipos, categorías y empleados', to: '/equipos', badge: null },
  { title: 'Clientes', desc: 'Clientes y programa de fidelización', to: '/clientes', badge: 'Próximamente' },
  { title: 'Reportes', desc: 'Ventas, ganancias y análisis', to: '/reportes', badge: 'Próximamente' },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <div className="page-header">
        <h1>Bienvenido{user?.username ? `, ${user.username}` : ''}</h1>
      </div>
      <div className="dashboard-grid">
        {MODULES.map((m) => (
          <Link to={m.to} key={m.title} className="dashboard-card">
            <h3>{m.title}</h3>
            <p>{m.desc}</p>
            {m.badge && <span className="badge badge-warning">{m.badge}</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}