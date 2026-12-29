import { http, buildQuery } from '../http'

export async function getGuruList(params = {}) {
  const query = buildQuery(params)
  return await http(`/teachers${query}`)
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

export async function getTeacherImportTemplate() {
  return await http('/teachers/import/template', { responseType: 'blob' })
}

export async function importTeachers(formData) {
  return await http('/teachers/import', {
    method: 'POST',
    headers: {},
    body: formData,
  })
}

export async function bulkCreateTeachers(data) {
  return await http('/teachers/bulk', { method: 'POST', body: JSON.stringify(data) })
}