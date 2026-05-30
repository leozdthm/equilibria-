import { Routes, Route } from 'react-router-dom'
import './App.css'
import LoginPage from './LoginPage'
import PatientDashboard from './PatientDashboard'
import PsychologistDashboard from './PsychologistDashboard'
import RegisterPage from './RegisterPage'
import ProtectedRoute from './ProtectedRoute'

function App() {
  return (
    <Routes>
      {/* Ruta principal que muestra la página de login */}
      <Route path="/" element={<LoginPage />} />

      {/* Ruta para el registro de nuevos usuarios */}
      <Route path="/register" element={<RegisterPage />} />

      {/* Rutas para los dashboards de cada rol */}
      <Route
        path="/dashboard-paciente"
        element={<ProtectedRoute><PatientDashboard /></ProtectedRoute>}
      />
      <Route
        path="/dashboard-psicologa"
        element={<ProtectedRoute><PsychologistDashboard /></ProtectedRoute>}
      />

      {/* Una ruta "catch-all" para páginas no encontradas */}
      <Route path="*" element={<h1>404: Página No Encontrada</h1>} />
    </Routes>
  )
}

export default App
