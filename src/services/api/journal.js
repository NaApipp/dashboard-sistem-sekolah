import { http } from '../http'

export async function getJournals(params = {}) {
  const query = new URLSearchParams(params).toString()
  return await http(`/journals${query ? `?${query}` : ''}`)
}

export async function createJournal(data) {
  return await http('/journals', { method: 'POST', body: JSON.stringify(data) })
}
