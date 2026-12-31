class ApiError extends Error {
  constructor(status, message, code = 'UNKNOWN_ERROR', details = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details
  }
}

let isRefreshing = false
let refreshSubscribers = []

function onRefreshed(token) {
  refreshSubscribers.forEach((callback) => callback(token))
  refreshSubscribers = []
}

function addRefreshTokenSubscriber(callback) {
  refreshSubscribers.push(callback)
}

export function getActiveSchoolSlug() {
  const match = window.location.pathname.match(/^\/([^/]+)/)
  if (match && match[1] && !['auth', 'unauthorized', 'publik', 'servis', 'super-service'].includes(match[1])) {
    return match[1]
  }
  return localStorage.getItem('sims_current_slug') || import.meta.env.VITE_SCHOOL_SLUG || 'sma-testing'
}

export function getSession(schoolSlug = getActiveSchoolSlug()) {
  const raw = sessionStorage.getItem(`session:${schoolSlug}`)
  return raw ? JSON.parse(raw) : null
}

export function setSession(schoolSlug, data) {
  sessionStorage.setItem(`session:${schoolSlug}`, JSON.stringify(data))
  localStorage.setItem('sims_current_slug', schoolSlug)
}

export function clearSession(schoolSlug = getActiveSchoolSlug()) {
  sessionStorage.removeItem(`session:${schoolSlug}`)
}

export async function http(endpoint, options = {}) {
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'https://api-ternant-v2.vercel.app'
  const schoolSlug = getActiveSchoolSlug()
  const useMock = import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true'

  if (useMock) {
    return handleMock(endpoint, options)
  }

  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  const fullUrl = `${baseUrl}/api/v1/${schoolSlug}${cleanEndpoint}`

  const session = getSession(schoolSlug)
  const token = session?.accessToken || session?.token
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData

  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  }

  // Pastikan browser mengatur multipart boundary sendiri untuk FormData
  if (isFormData && 'Content-Type' in headers) {
    delete headers['Content-Type']
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), options.timeout || 25000)

  try {
    const response = await fetch(fullUrl, {
      ...options,
      headers,
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (response.status === 404) {
      const errData = await response.clone().json().catch(() => ({}))
      if (errData?.error?.code === 'TENANT_NOT_FOUND' || (errData?.error?.message || '').toLowerCase().includes('tenant')) {
        window.location.href = `/${schoolSlug}/tenant-not-found`
        throw new ApiError(404, 'Sekolah tidak ditemukan atau belum aktif.', 'TENANT_NOT_FOUND')
      }
    }

    if (response.status === 403) {
      const errData = await response.clone().json().catch(() => ({}))
      if (errData?.error?.code === 'TENANT_MISMATCH' || (errData?.error?.message || '').toLowerCase().includes('mismatch')) {
        clearSession(schoolSlug)
        window.location.href = `/${schoolSlug}/auth/login`
        throw new ApiError(403, 'Tenant mismatch. Sesi dihapus.', 'TENANT_MISMATCH')
      }
    }

    if (
      response.status === 401 &&
      !endpoint.includes('/auth/login') &&
      !endpoint.includes('/auth/refresh') &&
      !endpoint.includes('/auth/security-pin') &&
      !endpoint.includes('/auth/forgot-password') &&
      !endpoint.includes('/auth/first-login-change')
    ) {
      const originalRequest = { endpoint, options }

      if (!isRefreshing) {
        isRefreshing = true
        try {
          const refreshToken = session?.refreshToken
          if (!refreshToken) throw new Error('No refresh token available')

          const refreshRes = await fetch(`${baseUrl}/api/v1/${schoolSlug}/auth/refresh`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refreshToken }),
          })

          if (!refreshRes.ok) throw new Error('Refresh token expired')

          const refreshData = await refreshRes.json()
          const newAccessToken = refreshData.data?.accessToken || refreshData.accessToken || refreshData.token
          const newRefreshToken = refreshData.data?.refreshToken || refreshData.refreshToken

          const currentSession = getSession(schoolSlug) || {}
          setSession(schoolSlug, {
            ...currentSession,
            accessToken: newAccessToken,
            ...(newRefreshToken ? { refreshToken: newRefreshToken } : {}),
          })

          isRefreshing = false
          onRefreshed(newAccessToken)

          return http(originalRequest.endpoint, originalRequest.options)
        } catch {
          isRefreshing = false
          refreshSubscribers = []
          clearSession(schoolSlug)
          window.location.href = `/${schoolSlug}/auth/login`
          throw new ApiError(401, 'Sesi kedaluwarsa. Silakan masuk kembali.', 'UNAUTHORIZED')
        }
      } else {
        return new Promise((resolve) => {
          addRefreshTokenSubscriber(() => {
            resolve(http(originalRequest.endpoint, originalRequest.options))
          })
        })
      }
    }

    if (!response.ok) {
      const rawText = await response.text().catch(() => '')
      let errorData = {}
      try {
        errorData = rawText ? JSON.parse(rawText) : {}
      } catch {
        throw new ApiError(response.status, rawText || 'Invalid JSON response from server', 'INVALID_JSON')
      }
      const errPayload = errorData.error || errorData
      const code = errPayload.code || 'SERVER_ERROR'
      const message = errPayload.message || 'Terjadi kesalahan pada server'
      throw new ApiError(response.status, message, code, errPayload.details)
    }

    if (response.status === 204) return { data: null, meta: {} }

    const contentType = response.headers.get('content-type') || ''
    if (
      options.responseType === 'blob' ||
      cleanEndpoint.includes('/import/template') ||
      contentType.includes('spreadsheetml') ||
      contentType.includes('octet-stream')
    ) {
      return await response.blob()
    }

    const rawText = await response.text()
    if (!rawText) return { data: null, meta: {} }

    let jsonRes
    try {
      jsonRes = JSON.parse(rawText)
    } catch {
      throw new ApiError(200, 'Invalid JSON response from server', 'INVALID_JSON')
    }

    if (jsonRes.success !== undefined && !options.raw) {
      return jsonRes.data !== undefined ? jsonRes.data : jsonRes
    }
    return jsonRes
  } catch (error) {
    clearTimeout(timeoutId)
    if (error.name === 'AbortError') {
      throw new ApiError(408, 'Permintaan melampaui batas waktu (timeout).', 'TIMEOUT')
    }
    throw error
  }
}

export function httpList(endpoint, params = {}) {
  return http(`${endpoint}${buildQuery(params)}`, { raw: true })
}

function handleMock() {
  return Promise.reject(new ApiError(404, 'Mock dinonaktifkan. Menggunakan API nyata.', 'MOCK_DISABLED'))
}

export function buildQuery(params = {}) {
  const filtered = {}
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '' && value !== 'Semua' && value !== 'all') {
      filtered[key] = value
    }
  }
  const query = new URLSearchParams(filtered).toString()
  return query ? `?${query}` : ''
}