import { http } from '../http'

export async function setSecurityPin(data) {
  return await http('/auth/security-pin', { method: 'POST', body: JSON.stringify(data) })
}

export async function forgotPassword(data) {
  return await http('/auth/forgot-password', { method: 'POST', body: JSON.stringify(data) })
}

export async function firstLoginChange(data) {
  return await http('/auth/first-login-change', { method: 'POST', body: JSON.stringify(data) })
}
