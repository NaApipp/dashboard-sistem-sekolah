import { http, buildQuery } from '../http'

export async function getMapelList(params = {}) {
  const query = buildQuery(params)
  const res = await http(`/subjects${query}`)
  return res
}

export async function createMapel(data) {
  return await http('/subjects', { method: 'POST', body: JSON.stringify(data) })
}

export async function updateMapel(id, data) {
  return await http(`/subjects/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

export async function deleteMapel(id) {
  return await http(`/subjects/${id}`, { method: 'DELETE' })
}

