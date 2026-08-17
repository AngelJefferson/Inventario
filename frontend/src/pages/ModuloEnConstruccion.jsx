export default function ModuloEnConstruccion({ title = 'Módulo' }) {
  return (
    <div>
      <div className="page-header">
        <h1>{title}</h1>
      </div>
      <div className="card module-placeholder">
        <div className="module-placeholder-icon">?</div>
        <h2>Módulo en construcción</h2>
        <p>Esta sección forma parte de la Plataforma de Gestión Comercial y estará disponible próximamente.</p>
      </div>
    </div>
  );
}