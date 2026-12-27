import { http, buildQuery } from '../http'

export async function getGuruList(params = {}) {
  const query = buildQuery(params)
  const res = await http(`/teachers${query}`)
  return res
}

export async function createGuru(data) {
  return await http('/teachers', { method: 'POST', body: JSON.stringify(data) })
}

export async function updateGuru(id, data) {
  return await http(`/teachers/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

export async function deleteGuru(id) {
  return await http(`/teachers/${id}`, { method: 'DELETE' })
}

