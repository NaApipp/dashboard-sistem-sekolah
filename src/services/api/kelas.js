import { http, buildQuery } from '../http'

export async function getKelasList(params = {}) {
  const query = buildQuery(params)
  const res = await http(`/classes${query}`)
  return res
}

export async function createKelas(data) {
  return await http('/classes', { method: 'POST', body: JSON.stringify(data) })
}

export async function updateKelas(id, data) {
  return await http(`/classes/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

export async function deleteKelas(id) {
  return await http(`/classes/${id}`, { method: 'DELETE' })
}

export async function setHomeroom(id, homeroomTeacherId) {
  return await http(`/classes/${id}/homeroom`, { method: 'PUT', body: JSON.stringify({ homeroomTeacherId }) })
}

export async function getClassStudents(id) {
  return await http(`/classes/${id}/students`)
}

export async function enrollStudents(id, studentIds) {
  return await http(`/classes/${id}/students`, { method: 'POST', body: JSON.stringify({ studentIds }) })
}

