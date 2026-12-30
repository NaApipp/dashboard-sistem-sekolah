import { http, buildQuery } from '../http'

export async function getGrades(params = {}) {
  const query = buildQuery({ limit: 100, ...params })
  return await http(`/grades${query}`)
}

export async function createGrade(data) {
  return await http('/grades', { method: 'POST', body: JSON.stringify(data) })
}

export async function updateGrade(id, data) {
  return await http(`/grades/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

export async function deleteGrade(id) {
  return await http(`/grades/${id}`, { method: 'DELETE' })
}
