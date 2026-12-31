import { http, httpList } from '../http'

export async function getSchedules(params = {}) {
  return await httpList('/schedules', params)
}

export async function createSchedule(data) {
  return await http('/schedules', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function updateSchedule(id, data) {
  return await http(`/schedules/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  })
}

export async function deleteSchedule(id) {
  return await http(`/schedules/${id}`, {
    method: 'DELETE',
  })
}
