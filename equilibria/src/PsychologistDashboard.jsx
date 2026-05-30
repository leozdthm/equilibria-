import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import logo from './assets/logo.jpeg';

function PsychologistDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('home'); // Tabs: home, patients, schedule, virtual
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // Simulación de datos de solicitudes
  const [requests, setRequests] = useState([
    { id: 1, patient: 'juan.perez@email.com', reason: 'Ansiedad severa en el trabajo y problemas de sueño. Solicito ayuda urgente.', date: '2024-06-10', urgency: 'high' },
    { id: 2, patient: 'ana.martinez@email.com', reason: 'Consulta inicial para terapia de pareja. Problemas de comunicación.', date: '2024-06-11', urgency: 'medium' },
  ]);

  // Datos simulados de pacientes
  const [patients] = useState([
    { id: 1, name: 'Carlos Rodríguez', email: 'carlos.r@email.com', phone: '+34 612 345 678', status: 'Activo', joinDate: '2024-01-15', sessions: 8, notes: 'Depresión moderada. Mejora evidente en últimas sesiones.' },
    { id: 2, name: 'Elena García', email: 'elena.g@email.com', phone: '+34 623 456 789', status: 'Activo', joinDate: '2024-02-20', sessions: 12, notes: 'Terapia de ansiedad. Cumple bien con ejercicios recomendados.' },
    { id: 3, name: 'David López', email: 'david.l@email.com', phone: '+34 634 567 890', status: 'Activo', joinDate: '2024-03-10', sessions: 5, notes: 'Primera etapa de tratamiento. Cliente motivado.' },
    { id: 4, name: 'Sofía Sánchez', email: 'sofia.s@email.com', phone: '+34 645 678 901', status: 'En pausa', joinDate: '2023-11-05', sessions: 15, notes: 'Pausó por razones laborales. Retoma en julio.' },
    { id: 5, name: 'Marcos Fernández', email: 'marcos.f@email.com', phone: '+34 656 789 012', status: 'Completado', joinDate: '2023-08-22', sessions: 20, notes: 'Alta satisfactoria. Habilidades de afrontamiento consolidadas.' },
  ]);

  // Historial simulado de sesiones (datos quemados)
  const [sessionHistory] = useState([
    { id: 1, patient: 'Carlos Rodríguez', date: '2024-05-18', duration: '50 min', notes: 'Evaluación inicial. Plan de tratamiento iniciado.' },
    { id: 2, patient: 'Elena García', date: '2024-05-25', duration: '45 min', notes: 'Revisión de ejercicios de exposición. Buen progreso.' },
    { id: 3, patient: 'Marcos Fernández', date: '2024-04-12', duration: '60 min', notes: 'Cierre de caso, habilidades consolidadas.' },
    { id: 4, patient: 'David López', date: '2024-03-30', duration: '40 min', notes: 'Primera sesión de terapia breve centrada en solución.' },
  ]);

  // Contactos rápidos / registro de comunicaciones (datos quemados)
  const [contacts] = useState([
    { id: 1, name: 'Carlos Rodríguez', lastContact: '2024-06-12', method: 'Mensaje', phone: '+34 612 345 678' },
    { id: 2, name: 'Elena García', lastContact: '2024-06-10', method: 'Llamada', phone: '+34 623 456 789' },
    { id: 3, name: 'Sofía Sánchez', lastContact: '2024-05-01', method: 'Email', phone: '+34 645 678 901' },
  ]);

  // Modal state for patient history/contact
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'history' | 'contact'
  const [modalPatient, setModalPatient] = useState(null);

  const openModal = (type, patient) => {
    setModalType(type);
    setModalPatient(patient);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalType('');
    setModalPatient(null);
  };

  const handleAction = (id, action) => {
    alert(`Has seleccionado: ${action} para la solicitud ${id}`);
    // Aquí iría la lógica para actualizar el estado en backend (aceptar/rechazar)
    setRequests(requests.filter(req => req.id !== id));
  };

  return (
   <div className="dashboard-container">
      {/* --- ASIDE: MENÚ LATERAL --- */}
      {isSidebarOpen && (
        <div 
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 40 }}
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <aside className={`dashboard-aside ${isSidebarOpen ? 'open' : ''}`}>
        <div className="logo-area" style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
          <img src={logo} alt="Equilibria logo" style={{ width: 40, height: 40, borderRadius: 14, objectFit: 'cover', boxShadow: '0 16px 28px -16px rgba(124,58,237,0.9)' }} />
          <div>
            <span style={{ display: 'block', fontWeight: 800, color: '#111827' }}>Equilibria</span>
            <span style={{ fontSize: '0.78rem', color: '#666' }}>Pro</span>
          </div>
        </div>
        <nav className="nav-menu">
          <button className={`nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => {setActiveTab('home'); setIsSidebarOpen(false);}}>📊 Tablero</button>
          <button className={`nav-item ${activeTab === 'requests' ? 'active' : ''}`} onClick={() => {setActiveTab('requests'); setIsSidebarOpen(false);}}>🔔 Solicitudes {requests.length > 0 && `(${requests.length})`}</button>
          <button className={`nav-item ${activeTab === 'patients' ? 'active' : ''}`} onClick={() => {setActiveTab('patients'); setIsSidebarOpen(false);}}>👥 Mis Pacientes</button>
          <button className={`nav-item ${activeTab === 'virtual' ? 'active' : ''}`} onClick={() => {setActiveTab('virtual'); setIsSidebarOpen(false);}}>💻 Consultorio Virtual</button>
        </nav>
        <div style={{ marginTop: 'auto' }}>
           <button onClick={logout} style={{ width: '100%', background: '#fee2e2', color: '#b91c1c', border: 'none' }}>Cerrar Sesión</button>
        </div>
      </aside>

      {/* --- HEADER --- */}
      <header className="dashboard-header">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button className="mobile-menu-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>☰</button>
          <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#374151' }}>Portal Especialista</h2>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
           <span style={{ color: 'var(--text-secondary)', fontWeight: 500, display: window.innerWidth < 768 ? 'none' : 'block' }}>{user?.email}</span>
           <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-purple)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Psi</div>
        </div>
      </header>

      {/* --- BODY --- */}
      <main className="dashboard-main">
        {activeTab === 'home' && (
          <div className="dash-card dashboard-hero animate-fade-in">
            <div className="hero-top">
              <div>
                <span className="eyebrow">Panel especialista</span>
                <h1 style={{ margin: '0.4rem 0 0.8rem' }}>Bienvenida, {user?.email?.split('@')[0]}</h1>
                <p>Visión rápida de pacientes, solicitudes y sesiones del día.</p>
              </div>
              <button className="primary-button hero-cta">Ver agenda completa</button>
            </div>

            <div className="hero-grid">
              <div className="dashboard-stat-card">
                <span>Pacientes activos</span>
                <strong>{patients.filter(p => p.status === 'Activo').length}</strong>
                <p>Accede al listado rápido de pacientes</p>
              </div>
              <div className="dashboard-stat-card">
                <span>Citas hoy</span>
                <strong>3</strong>
                <p>Revisa tus próximas sesiones del día</p>
              </div>
              <div className="dashboard-stat-card">
                <span>Solicitudes</span>
                <strong>{requests.length}</strong>
                <p>Solicitudes pendientes por revisar</p>
              </div>
              <div className="dashboard-stat-card">
                <span>Total sesiones</span>
                <strong>{patients.reduce((sum, p) => sum + p.sessions, 0)}</strong>
                <p>Sesiones registradas en tu historial</p>
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <h3 style={{ color: 'var(--text-main)', borderBottom: '2px solid #f3f4f6', paddingBottom: '0.5rem' }}>Próximas citas hoy</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                <div style={{ padding: '1rem', background: '#f9fafb', borderLeft: '4px solid var(--primary-purple)', borderRadius: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <p style={{ margin: 0, fontWeight: 'bold' }}>Carlos Rodríguez</p>
                      <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.9rem', color: '#6b7280' }}>10:00 AM • Virtual</p>
                    </div>
                    <button style={{ background: 'var(--primary-purple)', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer' }}>🎥 Iniciar</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="dash-card animate-fade-in">
            <div className="panel-header">
              <div>
                <h2>Solicitudes pendientes</h2>
                <p>Gestiona solicitudes y prioriza urgentes.</p>
              </div>
              <span className="pill-tag">{requests.length} pendientes</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
              {requests.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)' }}>No hay solicitudes pendientes.</p>
              ) : (
                requests.map((req) => (
                  <div key={req.id} className="dashboard-stat-card" style={{ border: req.urgency === 'high' ? '2px solid rgba(254, 202, 202, 0.6)' : '2px solid rgba(252, 231, 243, 0.6)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div>
                        <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.05rem' }}>{req.patient}</h3>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{req.reason}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <small style={{ color: '#9ca3af' }}>Solicitado: {req.date}</small>
                        <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                          <button onClick={() => handleAction(req.id, 'Aceptar')} style={{ background: '#10b981', color: 'white', border: 'none', padding: '0.5rem 0.8rem', borderRadius: '8px', cursor: 'pointer' }}>✓</button>
                          <button onClick={() => handleAction(req.id, 'Rechazar')} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '0.5rem 0.8rem', borderRadius: '8px', cursor: 'pointer' }}>✕</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* History and Contact have been moved into patient modals; they no longer render as separate pages. */}

        {activeTab === 'patients' && (
          <div className="dash-card animate-fade-in">
            <div className="panel-header">
              <div>
                <h2>Mis pacientes</h2>
                <p>Acciones rápidas y resumen clínico de cada paciente.</p>
              </div>
              <span className="pill-tag">{patients.length} pacientes</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {patients.map((patient) => (
                <div key={patient.id} className="dashboard-stat-card" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.05rem' }}>{patient.name} <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>• {patient.status}</span></h3>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Sesiones: <strong>{patient.sessions}</strong> • Desde: {patient.joinDate}</div>
                    <p style={{ margin: '0.6rem 0 0 0', color: 'var(--text-secondary)' }}>{patient.notes}</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => openModal('history', patient)} style={{ padding: '0.5rem 0.8rem', borderRadius: '8px', border: 'none', background: 'var(--primary-purple)', color: 'white' }}>📋 Historial</button>
                        <button onClick={() => openModal('contact', patient)} style={{ padding: '0.5rem 0.8rem', borderRadius: '8px', border: 'none', background: '#10b981', color: 'white' }}>📞 Contactar</button>
                      </div>
                    <small style={{ color: 'var(--text-secondary)' }}>{patient.email}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'virtual' && (
           <div className="dash-card animate-fade-in">
              <div className="panel-header">
                <div>
                  <h2>Consultorio virtual</h2>
                  <p>Herramientas para gestionar tus sesiones online.</p>
                </div>
                <span className="pill-tag">En línea</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginTop: '1.25rem' }}>
                <div className="dashboard-stat-card" style={{ textAlign: 'center', color: 'white', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                  <div style={{ fontSize: '2.4rem' }}>🎥</div>
                  <h3 style={{ margin: '0.5rem 0' }}>Nueva sesión</h3>
                  <p style={{ opacity: 0.95 }}>Crear y compartir enlace de reunión</p>
                </div>

                <div className="dashboard-stat-card" style={{ textAlign: 'center', color: 'white', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                  <div style={{ fontSize: '2.4rem' }}>📹</div>
                  <h3 style={{ margin: '0.5rem 0' }}>Grabaciones</h3>
                  <p style={{ opacity: 0.95 }}>2 sesiones grabadas</p>
                </div>

                <div className="dashboard-stat-card" style={{ textAlign: 'center', color: 'white', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                  <div style={{ fontSize: '2.4rem' }}>⚙️</div>
                  <h3 style={{ margin: '0.5rem 0' }}>Configuración</h3>
                  <p style={{ opacity: 0.95 }}>Audio, cámara y privacidad</p>
                </div>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <h3 style={{ color: 'var(--text-main)', borderBottom: '2px solid #f3f4f6', paddingBottom: '0.5rem' }}>Salas activas</h3>
                <div style={{ marginTop: '1rem' }}>
                  <div style={{ padding: '1.5rem', background: '#f0fdf4', borderLeft: '4px solid #10b981', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <p style={{ margin: 0, fontWeight: 'bold' }}>Sesión con Carlos Rodríguez</p>
                      <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.9rem', color: '#6b7280' }}>🟢 En progreso • Iniciada hace 15 min</p>
                    </div>
                    <button style={{ background: '#10b981', color: 'white', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '6px', cursor: 'pointer' }}>Unirse</button>
                  </div>
                </div>
              </div>
           </div>
        )}
      </main>
      {/* Modals for patient history and contact */}
      {modalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 60 }} onClick={closeModal}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: 'min(900px, 95%)', maxHeight: '80vh', overflow: 'auto', background: 'white', borderRadius: 12, padding: '1.5rem', boxShadow: '0 30px 80px rgba(2,6,23,0.4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0 }}>{modalType === 'history' ? `Historial - ${modalPatient?.name}` : `Contacto - ${modalPatient?.name}`}</h3>
              <button onClick={closeModal} style={{ background: 'transparent', border: 'none', fontSize: '1.1rem', cursor: 'pointer' }}>✕</button>
            </div>

            {modalType === 'history' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {sessionHistory.filter(s => s.patient === modalPatient?.name).length === 0 ? (
                  <p>No hay sesiones en el historial para este paciente.</p>
                ) : (
                  sessionHistory.filter(s => s.patient === modalPatient?.name).map(s => (
                    <div key={s.id} style={{ borderLeft: '4px solid rgba(124,58,237,0.14)', background: '#fafafa', padding: '1rem', borderRadius: 8 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong>{s.date} • {s.duration}</strong>
                          <div style={{ color: 'var(--text-secondary)' }}>Paciente: {s.patient}</div>
                        </div>
                        <button style={{ background: 'var(--primary-purple)', color: 'white', border: 'none', padding: '0.45rem 0.8rem', borderRadius: '8px' }}>Ver detalle</button>
                      </div>
                      <p style={{ marginTop: '0.75rem' }}>{s.notes}</p>
                    </div>
                  ))
                )}
              </div>
            )}

            {modalType === 'contact' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ margin: 0 }}>{modalPatient?.name}</h4>
                    <div style={{ color: 'var(--text-secondary)' }}>{modalPatient?.email}</div>
                    <div style={{ marginTop: '0.5rem' }}>{contacts.find(c => c.name === modalPatient?.name)?.phone || 'Sin teléfono'}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button style={{ background: '#0ea5a4', color: 'white', border: 'none', padding: '0.5rem 0.9rem', borderRadius: 8 }}>Llamar</button>
                    <button style={{ background: '#7c3aed', color: 'white', border: 'none', padding: '0.5rem 0.9rem', borderRadius: 8 }}>Mensajear</button>
                  </div>
                </div>
                <div>
                  <h5 style={{ margin: '0 0 0.5rem 0' }}>Últimos contactos</h5>
                  <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                    {contacts.filter(c => c.name === modalPatient?.name).map(c => (
                      <li key={c.id}>{c.method} • {c.lastContact} • {c.phone}</li>
                    ))}
                    {contacts.filter(c => c.name === modalPatient?.name).length === 0 && <li>No hay registros</li>}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <footer className="dashboard-footer">Plataforma Equilibria v1.0 • Desarrollado por Oscar Nova</footer>
    </div>
  );
}

export default PsychologistDashboard;