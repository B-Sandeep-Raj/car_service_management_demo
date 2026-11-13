import { useState } from 'react'
import type { ReactNode } from 'react'
import { Check, ChevronDown, CircleAlert, X } from 'lucide-react'
import type { BookingStatus } from '../types'

export function Button({ children, variant = 'primary', className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'danger' }) {
  return <button className={`button button-${variant} ${className}`} {...props}>{children}</button>
}
export function StatusBadge({ status }: { status: BookingStatus | string }) {
  const tone = status === 'Completed' || status === 'Approved' ? 'green' : status === 'Cancelled' || status === 'Rejected' ? 'red' : status === 'In progress' || status === 'Inspection' || status === 'Quality check' ? 'blue' : 'amber'
  return <span className={`status status-${tone}`}><i />{status}</span>
}
export function SectionTitle({ eyebrow, title, subtitle, action }: { eyebrow?: string; title: string; subtitle?: string; action?: ReactNode }) {
  return <div className="section-title"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h2 className="heading-4">{title}</h2>{subtitle && <p className="body-6 muted">{subtitle}</p>}</div>{action}</div>
}
export function Modal({ open, onClose, title, children, wide = false }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  if (!open) return null
  return <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}><section className={`modal ${wide ? 'modal-wide' : ''}`} role="dialog" aria-modal="true" aria-labelledby="modal-title"><header className="modal-head"><h2 id="modal-title" className="heading-5">{title}</h2><button className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={18} /></button></header><div className="modal-body">{children}</div></section></div>
}
export function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return <div className="toast" role="status"><span className="toast-icon"><Check size={15} /></span><span>{message}</span><button className="icon-button" aria-label="Dismiss notification" onClick={onClose}><X size={16} /></button></div>
}
export function LoadingState({ label = 'Loading your workspace' }: { label?: string }) {
  return <div className="loading-state" role="status" aria-label={label}><span className="loading-skeleton"><i /><i /><i /></span><span>{label}</span></div>
}
export function ErrorMessage({ children }: { children: ReactNode }) {
  return <div className="error-message" role="alert"><CircleAlert size={16} />{children}</div>
}
export function SelectField({ label, value, onChange, options, placeholder }: { label: string; value: string; onChange: (value: string) => void; options: string[]; placeholder?: string }) {
  return <label className="field"><span>{label}</span><span className="select-wrap"><select value={value} onChange={e => onChange(e.target.value)}><option value="">{placeholder || 'Select an option'}</option>{options.map(x => <option key={x}>{x}</option>)}</select><ChevronDown size={15} /></span></label>
}
export function Field({ label, className = '', ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label className={`field ${className}`}><span>{label}</span><input {...props} /></label>
}
export function useToast() {
  const [message, setMessage] = useState('')
  return { message, showToast: (value: string) => { setMessage(value); window.setTimeout(() => setMessage(''), 3200) }, clearToast: () => setMessage('') }
}
