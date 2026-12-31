import { http, httpList } from '../http'

export async function getInvoices(params = {}) {
  return await httpList('/invoices', params)
}

export async function getInvoiceById(id) {
  return await http(`/invoices/${id}`)
}
