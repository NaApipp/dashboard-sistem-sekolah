import { http, buildQuery } from '../http'

export async function getAccounts(params = {}) {
  const query = buildQuery(params)
  return await http(`/accounts${query}`)
}

export async function updateAccount(id, data) {
  return await http(`/accounts/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

export async function bulkAccounts(data) {
  return await http('/accounts/bulk', { method: 'POST', body: JSON.stringify(data) })
}

