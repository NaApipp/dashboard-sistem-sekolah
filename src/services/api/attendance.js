import { http, httpList, buildQuery } from '../http'

export async function getAttendances(params = {}) {
  const merged = { limit: 100, ...params }
  const parsedLimit = Number(merged.limit)
  merged.limit = Number.isFinite(parsedLimit) && parsedLimit > 0 ? Math.min(parsedLimit, 100) : 100
  return await httpList('/attendances', merged)
}

export async function createAttendance(data) {
  const payload = {
    classId: data.classId,
    date: data.date,
    records: Array.isArray(data.records)
      ? data.records.map((rec) => {
          const item = {
            studentId: rec.studentId,
            status: rec.status,
          }
          const note = typeof rec.note === 'string' ? rec.note.trim() : ''
          if (note) item.note = note
          return item
        })
      : [],
  }
  return await http('/attendances', { method: 'POST', body: JSON.stringify(payload) })
}

export async function updateAttendance(id, data) {
  return await http(`/attendances/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

/**
 * Ekspor rekap absensi dari BE (GET /attendances/export?format=xlsx|csv -> file binary).
 */
export async function exportAttendances(params = {}) {
  const query = buildQuery({ format: 'xlsx', ...params })
  return await http(`/attendances/export${query}`, { responseType: 'blob' })
}

/**
 * Rekap total absensi per siswa/kelas untuk kebutuhan E-Rapor & Arsip
 */
export async function getAttendanceSummary(params = {}) {
  const query = buildQuery(params)
  return await http(`/attendances/summary${query}`)
}

