import { http, buildQuery } from '../http'

export async function getAttendances(params = {}) {
  const query = buildQuery(params)
  return await http(`/attendances${query}`)
}

export async function createAttendance(data) {
  return await http('/attendances', { method: 'POST', body: JSON.stringify(data) })
}
