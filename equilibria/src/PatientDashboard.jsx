import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import logo from './assets/logo.jpeg';

function PatientDashboard() {
  const [reason, setReason] = useState('');
  const [activeTab, setActiveTab] = useState('summary'); // Tabs: summary, request, history, meet
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Estado para menú móvil
  // Estado simulado para mostrar el historial de citas
  const [appointments, setAppointments] = useState([
    { id: 1, date: '2024-06-15 10:00 AM', status: 'Confirmada', notes: 'Sesión regular de seguimiento', psychologist: 'Dra. María López', type: 'Presencial' },
    { id: 2, date: '2024-06-22 04:00 PM', status: 'Confirmada', notes: 'Terapia cognitivo-conductual para ansiedad', psychologist: 'Dra. María López', type: 'Virtual' },
    { id: 3, date: '2024-06-29 02:00 PM', status: 'Pendiente', notes: 'Revisión mensual y evaluación de progreso', psychologist: 'Dra. María López', type: 'Virtual' },
    { id: 4, date: '2024-05-18 11:30 AM', status: 'Completada', notes: 'Primera consulta - evaluación inicial', psychologist: 'Dra. María López', type: 'Virtual' },
    { id: 5, date: '2024-05-25 03:00 PM', status: 'Completada', notes: 'Seguimiento y plan de tratamiento', psychologist: 'Dra. María López', type: 'Presencial' },
  ]);
  const { user, logout } = useAuth();

  const handleSubmit = (event) => {
    event.preventDefault(); // Previene que la página se recargue al enviar el formulario
    
    const newAppointment = {
      id: Date.now(),
      date: 'Por confirmar',
      status: 'Solicitada',
      notes: reason
    };

    setAppointments([newAppointment, ...appointments]);
    alert('Tu solicitud ha sido enviada. La psicóloga confirmará la fecha pronto.');
    setReason(''); // Limpia el campo de texto después de enviar
  };

  return (
    <div className="dashboard-container">
      {/* --- ASIDE: MENÚ LATERAL --- */}
      {/* Overlay para cerrar menú al hacer clic fuera en móvil */}
      {isSidebarOpen && (
        <div 
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40 }}
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      <aside className={`dashboard-aside ${isSidebarOpen ? 'open' : ''}`}>
        <div className="logo-area" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <img src={logo} alt="Equilibria logo" style={{ width: 42, height: 42, borderRadius: 14, objectFit: 'cover', boxShadow: '0 16px 30px -18px rgba(124,58,237,0.9)' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
              <span style={{ fontWeight: 800, fontSize: '1rem', color: '#111827' }}>Equilibria</span>
              <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>Salud mental</span>
            </div>
          </div>
          {/* Botón cerrar en móvil */}
          <span style={{ fontSize: '1.2rem', cursor: 'pointer', display: window.innerWidth < 768 ? 'block' : 'none' }} onClick={() => setIsSidebarOpen(false)}>✕</span>
        </div>
        <nav className="nav-menu">
          <button 
            className={`nav-item ${activeTab === 'summary' ? 'active' : ''}`} 
            onClick={() => { setActiveTab('summary'); setIsSidebarOpen(false); }}>
            🏠 Resumen
          </button>
          <button 
            className={`nav-item ${activeTab === 'request' ? 'active' : ''}`} 
            onClick={() => { setActiveTab('request'); setIsSidebarOpen(false); }}>
            📅 Solicitar Cita
          </button>
          <button 
            className={`nav-item ${activeTab === 'history' ? 'active' : ''}`} 
            onClick={() => { setActiveTab('history'); setIsSidebarOpen(false); }}>
            📂 Historial
          </button>
          <button 
            className={`nav-item ${activeTab === 'meet' ? 'active' : ''}`} 
            onClick={() => { setActiveTab('meet'); setIsSidebarOpen(false); }}>
            🎥 Sala Virtual
          </button>
        </nav>
        <div style={{ marginTop: 'auto' }}>
           <button onClick={logout} style={{ width: '100%', background: '#fee2e2', color: '#b91c1c', border: 'none' }}>Cerrar Sesión</button>
        </div>
      </aside>

      {/* --- HEADER: BARRA SUPERIOR --- */}
      <header className="dashboard-header">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button className="mobile-menu-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            ☰
          </button>
          <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#374151' }}>Panel del Paciente</h2>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ textAlign: 'right' }}>
            <span style={{ display: 'block', fontWeight: 'bold', fontSize: '0.9rem' }} className="user-email-header">
              {user?.email?.split('@')[0]}
            </span>
            <span style={{ fontSize: '0.8rem', color: '#10b981' }}>● En línea</span>
          </div>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#ddd' }}></div>
        </div>
      </header>

      {/* --- MAIN: CONTENIDO DINÁMICO --- */}
      <main className="dashboard-main">
        
        {/* VISTA: RESUMEN / DASHBOARD */}
        {activeTab === 'summary' && (
          <div className="dash-card dashboard-hero animate-fade-in">
            <div className="hero-top">
              <div>
                <span className="eyebrow">Panel paciente</span>
                <h1 style={{ margin: '0.4rem 0 0.8rem' }}>Bienvenido de nuevo, {user?.email?.split('@')[0]}</h1>
                <p>Tu espacio para gestionar citas, sentirte acompañado y ver tu progreso en salud mental.</p>
              </div>
              <button className="primary-button hero-cta">Ir a mi próxima sesión</button>
            </div>

            <div className="hero-grid">
              <div className="dashboard-stat-card">
                <span>Próxima sesión</span>
                <strong>20 Nov, 10:00 AM</strong>
                <p>Con la Dra. Luisa Perez</p>
              </div>
              <div className="dashboard-stat-card">
                <span>Estado</span>
                <strong>Activo</strong>
                <p>Última sesión completada con éxito</p>
              </div>
              <div className="dashboard-stat-card">
                <span>Progreso</span>
                <strong>78%</strong>
                <p>Mejorando semana a semana</p>
              </div>
              <div className="dashboard-stat-card">
                <span>Motivación</span>
                <strong>Fantástico</strong>
                <p>Revisa tus prácticas recomendadas</p>
              </div>
            </div>

            <div className="quick-actions-grid">
              <div className="quick-action-card">
                <h3>Respira</h3>
                <p>Ejercicio de 2 minutos para calmar la mente y bajar el estrés.</p>
              </div>
              <div className="quick-action-card">
                <h3>Registro diario</h3>
                <p>Escribe cómo te sientes hoy para darle seguimiento a tu estado.</p>
              </div>
              <div className="quick-action-card">
                <h3>Consejo del día</h3>
                <p>Mantén tus sesiones regulares y comparte tus avances con tu psicóloga.</p>
              </div>
            </div>
          </div>
        )}

        {/* VISTA: SOLICITAR CITA */}
        {activeTab === 'request' && (
          <div className="dash-card animate-fade-in request-panel">
            <div className="panel-header">
              <div>
                <h2>Solicitar cita</h2>
                <p>Cuéntanos brevemente cómo te sientes o el motivo de la consulta.</p>
              </div>
              <span className="pill-tag">Rápido y seguro</span>
            </div>
            <form onSubmit={handleSubmit} className="request-form">
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Ej: Hola doctora, me gustaría agendar para..."
                rows="6"
                required
              />
              <button type="submit" className="primary-button full-width">Enviar solicitud</button>
            </form>
          </div>
        )}

        {/* VISTA: HISTORIAL */}
        {activeTab === 'history' && (
          <div className="dash-card animate-fade-in">
            <div className="panel-header">
              <div>
                <h2>Mis citas</h2>
                <p>Revisa tu historial y el estado de cada sesión.</p>
              </div>
              <span className="pill-tag">{appointments.length} registros</span>
            </div>
            <div className="appointments-list">
              {appointments.length === 0 ? (
                <p>No tienes citas programadas.</p>
              ) : (
                appointments.map((app) => (
                  <div key={app.id} className="appointment-card" style={{ borderLeftColor: app.status === 'Confirmada' ? 'var(--primary-purple)' : app.status === 'Completada' ? '#10b981' : '#f59e0b' }}>
                    <div className="appointment-header">
                      <div>
                        <span className="appointment-date">{app.date}</span>
                        <div className="appointment-meta">{app.psychologist} • {app.type}</div>
                      </div>
                      <span className={`status-chip ${app.status.toLowerCase()}`}>{app.status.toUpperCase()}</span>
                    </div>
                    <p className="appointment-notes">{app.notes}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* VISTA: SALA VIRTUAL (MEET) */}
        {activeTab === 'meet' && (
          <div className="dash-card animate-fade-in">
            <div className="panel-header">
              <div>
                <h2>Consultorio virtual</h2>
                <p>Prepárate para tu próxima sesión online con toda la información importante.</p>
              </div>
              <span className="pill-tag">Listo en 5 min</span>
            </div>
            <div className="virtual-meet-box">
              <div className="virtual-icon">📹</div>
              <h3>Tu sesión con la Dra. López</h3>
              <p className="virtual-status">Estado: <strong>Esperando al anfitrión...</strong></p>
              <div className="virtual-controls">
                <button disabled>Cámara: ON</button>
                <button disabled>Micrófono: ON</button>
              </div>
              <button className="primary-button">Unirse a la videollamada</button>
            </div>
          </div>
        )}

      </main>

      {/* --- FOOTER --- */}
      <footer className="dashboard-footer">
        © 2024 Equilibria Salud Mental. Desarrollado por Oscar Nova. En caso de emergencia llamar al 911.
      </footer>
    </div>
  );
}

export default PatientDashboard;