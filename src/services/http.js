class ApiError extends Error {
  constructor(status, message, details = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

export async function http(endpoint, options = {}) {
  const baseUrl = import.meta.env.VITE_API_BASE_URL || ''
  const useMock = import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true'

  if (useMock) {
    return handleMock(endpoint, options)
  }

  const token = localStorage.getItem('sims_token') || sessionStorage.getItem('sims_token')
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...(options.headers || {})
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 15000)

  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      ...options,
      headers,
      signal: controller.signal
    })

    clearTimeout(timeoutId)

    if (response.status === 401) {
      localStorage.removeItem('sims_token')
      sessionStorage.removeItem('sims_token')
      window.location.href = '/auth/login'
      throw new Error('Sesi kedaluwarsa. Silakan masuk kembali.')
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new ApiError(response.status, errorData.message || 'Terjadi kesalahan pada server', errorData.details)
    }

    if (response.status === 204) return null
    return await response.json()
  } catch (error) {
    clearTimeout(timeoutId)
    if (error.name === 'AbortError') {
      throw new ApiError(408, 'Permintaan melampaui batas waktu (timeout).')
    }
    throw error
  }
}

function handleMock(endpoint, options) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (endpoint === '/api/auth/login') {
        const body = JSON.parse(options.body || '{}')
        if (body.email === 'servis@sims.id' || body.email === 'admin@sekolah.id' || body.email === 'kepsek@sekolah.id' || body.email === 'guru@sekolah.id' || body.email === 'siswa@sekolah.id') {
          let role = 'servis'
          if (body.email.includes('admin')) role = 'admin_sekolah'
          if (body.email.includes('kepsek')) role = 'kepala_sekolah'
          if (body.email.includes('guru')) role = 'guru'
          if (body.email.includes('siswa')) role = 'siswa'

          resolve({
            token: 'mock-jwt-token-' + role,
            user: {
              id: 1,
              name: 'Pengguna Mock ' + role,
              email: body.email,
              role: role,
              sekolahId: role !== 'servis' ? 1 : null,
              isWaliKelas: role === 'guru'
            }
          })
        } else {
          reject(new ApiError(401, 'Email atau kata sandi salah.'))
        }
      } else if (endpoint === '/api/auth/forgot-password') {
        resolve({ success: true, message: 'Tautan pemulihan kata sandi telah dikirim.' })
      } else if (endpoint === '/api/auth/reset-password') {
        resolve({ success: true, message: 'Kata sandi berhasil diperbarui.' })
      } else {
        resolve({ items: [], total: 0, page: 1, limit: 10 })
      }
    }, 400)
  })
}
