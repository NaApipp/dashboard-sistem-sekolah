import { http, httpList, buildQuery } from '../http'

export async function getAccounts(params = {}) {
  return await httpList('/accounts', params)
}

export async function updateAccount(id, data) {
  const query = buildQuery({})
  return await http(`/accounts/${id}${query}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  })
}

export async function bulkAccounts(data) {
  return await http('/accounts/bulk', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}