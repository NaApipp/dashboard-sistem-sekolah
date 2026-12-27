import { http, buildQuery } from '../http'

export async function getSchedules(params = {}) {
  const query = buildQuery(params)
  return await http(`/schedules${query}`)
}

export async function createSchedule(data) {
  return await http('/schedules', { method: 'POST', body: JSON.stringify(data) })
}
