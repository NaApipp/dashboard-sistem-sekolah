import { http, buildQuery } from '../http'

export async function getSiswaList(params = {}) {
  const query = buildQuery(params)
  const res = await http(`/students${query}`)
  return res
}

export async function createSiswa(data) {
  return await http('/students', { method: 'POST', body: JSON.stringify(data) })
}

export async function updateSiswa(id, data) {
  return await http(`/students/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

export async function deleteSiswa(id) {
  return await http(`/students/${id}`, { method: 'DELETE' })
}

