import { http, buildQuery } from '../http'

export async function getInvoices(params = {}) {
  const query = buildQuery(params)
  return await http(`/invoices${query}`)
}
