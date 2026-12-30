import { http, buildQuery } from '../http'

export async function getJournals(params = {}) {
  const query = buildQuery({ limit: 100, ...params })
  return await http(`/journals${query}`)
}

export async function createJournal(data) {
  return await http('/journals', { method: 'POST', body: JSON.stringify(data) })
}

export async function updateJournal(id, data) {
  return await http(`/journals/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

export async function deleteJournal(id) {
  return await http(`/journals/${id}`, { method: 'DELETE' })
}
