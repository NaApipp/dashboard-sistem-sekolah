import { http } from '../http'

export async function getGrades(params = {}) {
  const query = new URLSearchParams(params).toString()
  return await http(`/grades${query ? `?${query}` : ''}`)
}

export async function createGrade(data) {
  return await http('/grades', { method: 'POST', body: JSON.stringify(data) })
}
