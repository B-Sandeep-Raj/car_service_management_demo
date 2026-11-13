import type { Booking, Service, Vehicle } from '../types'

export const services: Service[] = [
  { id: 'SVC-01', name: 'Periodic service', description: 'A scheduled check for essential vehicle systems and fluids.', duration: '2 to 3 hours', price: 3890, icon: 'Wrench' },
  { id: 'SVC-02', name: 'Engine diagnostics', description: 'A diagnostic inspection for performance concerns and warning lights.', duration: '1 to 2 hours', price: 1490, icon: 'Gauge' },
  { id: 'SVC-03', name: 'Brake inspection', description: 'Inspect brake response, pads, discs, and fluid condition.', duration: '1 hour', price: 990, icon: 'Disc3' },
  { id: 'SVC-04', name: 'Oil and filter change', description: 'Replace engine oil and filter with vehicle suitable options.', duration: '45 minutes', price: 1790, icon: 'Droplet' },
  { id: 'SVC-05', name: 'Tyre service', description: 'Tyre condition, pressure, alignment, and rotation checks.', duration: '1 hour', price: 790, icon: 'CircleDot' },
  { id: 'SVC-06', name: 'Battery check', description: 'Test battery health, charging, and starting performance.', duration: '30 minutes', price: 490, icon: 'Battery' },
]

export const vehicles: Vehicle[] = [
  { id: 'VH-2041', owner: 'Aarav Mehta', make: 'Hyundai', model: 'Creta SX', year: 2022, plate: 'MH 02 KL 4821', fuel: 'Petrol', color: 'Atlas white' },
  { id: 'VH-2042', owner: 'Aarav Mehta', make: 'Honda', model: 'City VX', year: 2020, plate: 'MH 02 PK 7316', fuel: 'Petrol', color: 'Lunar silver' },
  { id: 'VH-2043', owner: 'Neha Kapoor', make: 'Tata', model: 'Nexon XZ+', year: 2023, plate: 'MH 03 AB 2098', fuel: 'EV', color: 'Daytona grey' },
  { id: 'VH-2044', owner: 'Rohan Iyer', make: 'Maruti Suzuki', model: 'Baleno Zeta', year: 2021, plate: 'MH 01 CD 6153', fuel: 'Petrol', color: 'Nexa blue' },
]

export const bookings: Booking[] = [
  { id: 'AC-2849', customer: 'Aarav Mehta', vehicle: 'Hyundai Creta SX', plate: 'MH 02 KL 4821', service: 'Periodic service', date: '2026-11-16', time: '09:30 AM', status: 'Confirmed', technician: 'Kabir Shah', amount: 3890 },
  { id: 'AC-2848', customer: 'Neha Kapoor', vehicle: 'Tata Nexon XZ+', plate: 'MH 03 AB 2098', service: 'Battery check', date: '2026-11-15', time: '11:00 AM', status: 'Awaiting approval', technician: 'Ishita Rao', amount: 6240 },
  { id: 'AC-2847', customer: 'Rohan Iyer', vehicle: 'Maruti Baleno Zeta', plate: 'MH 01 CD 6153', service: 'Brake inspection', date: '2026-11-14', time: '02:00 PM', status: 'In progress', technician: 'Kabir Shah', amount: 2390 },
  { id: 'AC-2846', customer: 'Mira Desai', vehicle: 'Honda City VX', plate: 'MH 02 PK 7316', service: 'Oil and filter change', date: '2026-11-13', time: '10:30 AM', status: 'Completed', technician: 'Dev Malhotra', amount: 1790 },
  { id: 'AC-2845', customer: 'Aarav Mehta', vehicle: 'Honda City VX', plate: 'MH 02 PK 7316', service: 'Tyre service', date: '2026-11-12', time: '04:00 PM', status: 'Completed', technician: 'Ishita Rao', amount: 2790 },
]

export const demoCredentials = {
  customer: { email: 'customer@autocare.demo', name: 'Aarav Mehta' },
  admin: { email: 'admin@autocare.demo', name: 'Priya Nair' },
  technician: { email: 'tech@autocare.demo', name: 'Kabir Shah' },
}
