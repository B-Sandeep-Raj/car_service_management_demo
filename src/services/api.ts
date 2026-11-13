import axios from 'axios'

/** HTTP boundary for a future Spring Boot service. Demo repositories live beside this file. */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1',
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
})

export const demoStore = {
  get<T>(key: string, fallback: T): T {
    try { const value = localStorage.getItem(`autocare:${key}`); return value ? JSON.parse(value) as T : fallback } catch { return fallback }
  },
  set<T>(key: string, value: T) { localStorage.setItem(`autocare:${key}`, JSON.stringify(value)) },
}
