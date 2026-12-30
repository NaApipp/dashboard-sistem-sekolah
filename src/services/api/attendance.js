import { http, buildQuery } from '../http'

export async function getAttendances(params = {}) {
  const query = buildQuery({ limit: 100, ...params })
  return await http(`/attendances${query}`)
}

export async function createAttendance(data) {
  return await http('/attendances', { method: 'POST', body: JSON.stringify(data) })
}

export async function updateAttendance(id, data) {
  return await http(`/attendances/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}
