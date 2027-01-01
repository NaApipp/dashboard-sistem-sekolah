import { http, httpList, buildQuery } from '../http'

export async function getAttendances(params = {}) {
  return await httpList('/attendances', { limit: 100, ...params })
}

export async function createAttendance(data) {
  return await http('/attendances', { method: 'POST', body: JSON.stringify(data) })
}

export async function updateAttendance(id, data) {
  return await http(`/attendances/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

/**
 * Ekspor rekap absensi dari BE (GET /attendances/export?format=xlsx|csv -> file binary).
 * Jika endpoint belum tersedia di BE, melempar error agar FE fallback ke ekspor CSV lokal.
 */
export async function exportAttendances(params = {}) {
  const query = buildQuery({ format: 'xlsx', ...params })
  return await http(`/attendances/export${query}`, { responseType: 'blob' })
}

/**
 * Rekap total absensi per siswa/kelas untuk kebutuhan E-Rapor & Arsip
 * (GET /attendances/summary?academicYearId=&semester=&classId=).
 * Jika endpoint belum tersedia di BE, otomatis melempar error agar FE fallback
 * menghitung ringkasan dari GET /attendances.
 */
export async function getAttendanceSummary(params = {}) {
  const query = buildQuery(params)
  return await http(`/attendances/summary${query}`)
}
