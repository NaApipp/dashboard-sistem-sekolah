const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api-ternant-v2.vercel.app'
const SUPER_SERVICE_SESSION_KEY = 'sims_auth_super_service'

export function getSuperServiceSession() {
  const raw = sessionStorage.getItem(SUPER_SERVICE_SESSION_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function setSuperServiceSession(data) {
  sessionStorage.setItem(SUPER_SERVICE_SESSION_KEY, JSON.stringify(data))
}

export function clearSuperServiceSession() {
  sessionStorage.removeItem(SUPER_SERVICE_SESSION_KEY)
}

async function parseApiResponse(response) {
  const payload = await response.json().catch(() => ({}))
  if (!response.ok || payload?.success === false) {
    const err = new Error(payload?.error?.message || payload?.message || `HTTP ${response.status}`)
    err.status = response.status
    err.code = payload?.error?.code || 'API_ERROR'
    err.details = payload?.error?.details || null
    throw err
  }
  return payload?.data !== undefined ? payload.data : payload
}

export async function superServiceRequest(path, options = {}) {
  const session = getSuperServiceSession()
  const token = session?.token || session?.accessToken
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData
  const method = (options.method || 'GET').toUpperCase()
  const hasJsonBody = !isFormData && options.body !== undefined && method !== 'GET' && method !== 'HEAD'

  const headers = {
    ...(hasJsonBody ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  }

  const cleanPath = path.startsWith('/') ? path : `/${path}`
  const response = await fetch(`${BASE_URL}/api/v1/super-service${cleanPath}`, {
    ...options,
    headers,
  })

  return parseApiResponse(response)
}

export async function superServiceTenantRequest(schoolSlug, path, options = {}) {
  const session = getSuperServiceSession()
  const token = session?.token || session?.accessToken
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData
  const method = (options.method || 'GET').toUpperCase()
  const hasJsonBody = !isFormData && options.body !== undefined && method !== 'GET' && method !== 'HEAD'

  const headers = {
    ...(hasJsonBody ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  }

  const cleanPath = path.startsWith('/') ? path : `/${path}`
  const response = await fetch(`${BASE_URL}/api/v1/${encodeURIComponent(schoolSlug)}${cleanPath}`, {
    ...options,
    headers,
  })

  return parseApiResponse(response)
}

export async function loginSuperService({ identifier, password }) {
  const trimmed = (identifier || '').trim()
  const body = trimmed.includes('@')
    ? { email: trimmed, password }
    : { username: trimmed, password }

  return superServiceRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export async function logoutSuperService() {
  return superServiceRequest('/auth/logout', {
    method: 'POST',
  })
}

export async function getSuperServiceMe() {
  return superServiceRequest('/auth/me', {
    method: 'GET',
  })
}

export async function changeSuperServicePassword({ oldPassword, newPassword }) {
  return superServiceRequest('/auth/change-password', {
    method: 'POST',
    body: JSON.stringify({ oldPassword, newPassword }),
  })
}

export async function getSuperServiceSchools({ page = 1, limit = 100, search = '', status = 'paid' } = {}) {
  const params = new URLSearchParams()
  if (page) params.set('page', String(page))
  if (limit) params.set('limit', String(limit))
  if (search && search.trim()) params.set('search', search.trim())
  if (status) params.set('status', status)

  const qs = params.toString()
  return superServiceRequest(`/schools${qs ? `?${qs}` : ''}`, {
    method: 'GET',
  })
}

export async function getSuperServiceSchoolsPaged({ page = 1, limit = 50, search = '', status = 'all' } = {}) {
  const session = getSuperServiceSession()
  const token = session?.token || session?.accessToken
  const params = new URLSearchParams()
  if (page) params.set('page', String(page))
  if (limit) params.set('limit', String(limit))
  if (search && search.trim()) params.set('search', search.trim())
  if (status) params.set('status', status)

  const qs = params.toString()
  const response = await fetch(`${BASE_URL}/api/v1/super-service/schools${qs ? `?${qs}` : ''}`, {
    method: 'GET',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })
  const payload = await response.json().catch(() => ({}))
  if (!response.ok || payload?.success === false) {
    const err = new Error(payload?.error?.message || payload?.message || `HTTP ${response.status}`)
    err.status = response.status
    err.code = payload?.error?.code || 'API_ERROR'
    throw err
  }
  return {
    data: Array.isArray(payload?.data) ? payload.data : [],
    meta: payload?.meta || { page, limit, total: Array.isArray(payload?.data) ? payload.data.length : 0 },
  }
}

export async function getSchoolProfile(schoolSlug) {
  return superServiceTenantRequest(schoolSlug, '/school-profile', {
    method: 'GET',
  })
}

export async function updateSchoolProfile(
  schoolSlug,
  { visi, misi, kopBaris1, kopBaris2, alamatLengkap, teleponEmailKop }
) {
  const payload = {}
  if (visi !== undefined && visi !== '') payload.visi = visi
  if (misi !== undefined && (Array.isArray(misi) ? misi.length > 0 : misi !== '')) {
    payload.misi = misi
  }
  if (kopBaris1 !== undefined && kopBaris1 !== '') payload.kopBaris1 = kopBaris1
  if (kopBaris2 !== undefined && kopBaris2 !== '') payload.kopBaris2 = kopBaris2
  if (alamatLengkap !== undefined && alamatLengkap !== '') payload.alamatLengkap = alamatLengkap
  if (teleponEmailKop !== undefined && teleponEmailKop !== '') payload.teleponEmailKop = teleponEmailKop

  return superServiceTenantRequest(schoolSlug, '/school-profile', {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export async function uploadSchoolFoto(schoolSlug, file) {
  const formData = new FormData()
  formData.append('fotoProfile', file)
  return superServiceTenantRequest(schoolSlug, '/school-profile/foto', {
    method: 'POST',
    body: formData,
  })
}

export async function uploadSchoolLogo(schoolSlug, file) {
  const formData = new FormData()
  formData.append('logo_sekolah', file)
  return superServiceTenantRequest(schoolSlug, '/school-profile/logo', {
    method: 'POST',
    body: formData,
  })
}

export async function uploadSchoolPemdaLogo(schoolSlug, file) {
  const formData = new FormData()
  formData.append('logoPemda', file)
  return superServiceTenantRequest(schoolSlug, '/school-profile/logo-pemda', {
    method: 'POST',
    body: formData,
  })
}

export async function createSchoolAdminAccount(schoolSlug, { identifier, name, email, password, mustSetPassword = true }) {
  const payload = {
    identifier: (identifier || '').trim(),
    name: (name || '').trim(),
    password: (password || '').trim(),
    mustSetPassword: Boolean(mustSetPassword),
  }
  if (email && email.trim()) {
    payload.email = email.trim()
  }

  return superServiceTenantRequest(schoolSlug, '/accounts/admin', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
