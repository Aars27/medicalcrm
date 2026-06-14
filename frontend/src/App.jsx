import { Routes, Route, Navigate } from 'react-router-dom'
import Login         from './pages/Login'
import Dashboard     from './pages/superadmin/Dashboard'
import Clients       from './pages/superadmin/Clients'
import ClientDetail  from './pages/superadmin/ClientDetail'
import Tickets       from './pages/superadmin/Tickets'
import Settings      from './pages/superadmin/Settings'
import Billing       from './pages/superadmin/Billing'
import Reports       from './pages/superadmin/Reports'
import Broadcast     from './pages/superadmin/Broadcast'
import ClientLayout   from './components/layout/ClientLayout'
import ClientDashboard from './pages/client/Dashboard'
import ClientPatients  from './pages/client/Patients'
import ClientAppointments from './pages/client/Appointments'
import ClientMessages from './pages/client/Messages'
import ClientBroadcast from './pages/client/Broadcast'
import ClientSettings from './pages/client/ClientSettings'
import ClientSupport from './pages/client/Support'
import ProtectedRoute from './components/ProtectedRoute'
import AdminLayout   from './components/layout/AdminLayout'
import { colors }    from './styles/theme'

function Placeholder({ title }) {
  return (
    <AdminLayout>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', color: colors.text2 }}>
        <div style={{ fontSize: '36px', marginBottom: '12px' }}>🚧</div>
        <h1 style={{ fontSize: '18px', fontWeight: 600, color: colors.text, marginBottom: '6px' }}>{title}</h1>
        <p style={{ fontSize: '13px' }}>{title} coming soon</p>
      </div>
    </AdminLayout>
  )
}
function ClientPlaceholder({ title }) {
  return (
    <ClientLayout>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', color: '#64748B' }}>
        <div style={{ fontSize: '36px', marginBottom: '12px' }}>🚧</div>
        <h1 style={{ fontSize: '18px', fontWeight: 600, color: '#0F172A', marginBottom: '6px' }}>{title}</h1>
        <p style={{ fontSize: '13px' }}>{title} coming soon</p>
      </div>
    </ClientLayout>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/"          element={<Navigate to="/dashboard" replace />} />
      <Route path="/login"     element={<Login />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/clients"   element={<ProtectedRoute><Clients /></ProtectedRoute>} />
      <Route path="/clients/:id" element={<ProtectedRoute><ClientDetail /></ProtectedRoute>} />
      <Route path="/tickets"   element={<ProtectedRoute><Tickets /></ProtectedRoute>} />
      <Route path="/billing"   element={<ProtectedRoute><Billing /></ProtectedRoute>} />
      <Route path="/reports"   element={<ProtectedRoute><Reports /></ProtectedRoute>} />
      <Route path="/broadcast" element={<ProtectedRoute><Broadcast /></ProtectedRoute>} />
      <Route path="/settings"  element={<ProtectedRoute><Settings /></ProtectedRoute>} />

      {/* Client Routes */}
      <Route path="/client/dashboard"    element={<ProtectedRoute><ClientDashboard /></ProtectedRoute>} />
      <Route path="/client/patients"     element={<ProtectedRoute><ClientPatients /></ProtectedRoute>} />
      <Route path="/client/appointments" element={<ProtectedRoute><ClientAppointments /></ProtectedRoute>} />
      <Route path="/client/messages"     element={<ProtectedRoute><ClientMessages /></ProtectedRoute>} />
      <Route path="/client/broadcast"    element={<ProtectedRoute><ClientBroadcast /></ProtectedRoute>} />
      <Route path="/client/settings"     element={<ProtectedRoute><ClientSettings /></ProtectedRoute>} />
      <Route path="/client/support"      element={<ProtectedRoute><ClientSupport /></ProtectedRoute>} />
    </Routes>
  )
}
