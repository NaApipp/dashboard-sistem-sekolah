import { http, buildQuery } from '../http'

export async function getTahunAjaranList(params = {}) {
  const query = buildQuery(params)
  const res = await http(`/academic-years${query}`)
  return res
}

export async function createTahunAjaran(data) {
  return await http('/academic-years', { method: 'POST', body: JSON.stringify(data) })
}

export async function updateTahunAjaran(id, data) {
  return await http(`/academic-years/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

export async function deleteTahunAjaran(id) {
  return await http(`/academic-years/${id}`, { method: 'DELETE' })
}

