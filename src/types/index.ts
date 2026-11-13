export type Role = 'customer' | 'admin' | 'technician'
export type BookingStatus = 'Pending' | 'Confirmed' | 'Assigned' | 'Inspection' | 'Awaiting approval' | 'In progress' | 'Quality check' | 'Completed' | 'Cancelled'
export interface User { name: string; email: string; role: Role }
export interface Vehicle { id: string; owner: string; make: string; model: string; year: number; plate: string; fuel: string; color: string }
export interface Booking { id: string; customer: string; vehicle: string; plate: string; service: string; date: string; time: string; status: BookingStatus; technician?: string; amount: number; notes?: string }
export interface Service { id: string; name: string; description: string; duration: string; price: number; icon: string }
