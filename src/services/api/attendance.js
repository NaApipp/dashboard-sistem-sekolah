import { http } from '../http'

export async function getAttendances(params = {}) {
  const query = new URLSearchParams(params).toString()
  return await http(`/attendances${query ? `?${query}` : ''}`)
}

export async function createAttendance(data) {
  return await http('/attendances', { method: 'POST', body: JSON.stringify(data) })
}
