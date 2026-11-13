import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './services/auth'
import type { Role } from './types'
import { ContentPage, HomePage, LegalPage } from './components/PublicSite'
import { DashboardLayout } from './layouts/Dashboard'
import { DashboardPage } from './pages/DashboardPages'
import { ForgotPasswordPage, LoginPage, RegisterPage } from './pages/AuthPages'
import { ArrowLeft, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'

function ProtectedRole({ role, children }: { role: Role; children: React.ReactNode }) {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (user.role !== role) return <Navigate to={`/${user.role}`} replace />
  return children
}
function NotFound() { return <main className="not-found"><Link to="/" className="brand"><span className="brand-mark"><Wrench size={18} /></span><span>auto<span>care</span></span></Link><span className="eyebrow">404 · PAGE NOT FOUND</span><h1 className="heading-2">This route is not in the service log.</h1><p className="body-6 muted">The page may have moved, or the link may be incomplete.</p><Link className="button button-primary" to="/"><ArrowLeft size={15} /> Return to AutoCare</Link></main> }
function ApplicationRoutes() { return <Routes><Route path="/" element={<HomePage />} /><Route path="/services" element={<ContentPage type="services" />} /><Route path="/about" element={<ContentPage type="about" />} /><Route path="/contact" element={<ContentPage type="contact" />} /><Route path="/privacy" element={<LegalPage type="privacy" />} /><Route path="/terms" element={<LegalPage type="terms" />} /><Route path="/login" element={<LoginPage />} /><Route path="/forgot-password" element={<ForgotPasswordPage />} /><Route path="/register" element={<RegisterPage />} />{(['customer', 'admin', 'technician'] as Role[]).map(role => <Route key={role} path={`/${role}`} element={<ProtectedRole role={role}><DashboardLayout /></ProtectedRole>}><Route index element={<DashboardPage role={role} />} /><Route path="*" element={<DashboardPage role={role} />} /></Route>)}<Route path="*" element={<NotFound />} /></Routes> }
export default function App() { return <AuthProvider><ApplicationRoutes /></AuthProvider> }
