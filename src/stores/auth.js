import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { http, getActiveSchoolSlug, getSession, setSession, clearSession } from '../services/http'
import {
  getSuperServiceSession,
  setSuperServiceSession,
  clearSuperServiceSession,
  loginSuperService as apiLoginSuperService,
  logoutSuperService as apiLogoutSuperService,
  getSuperServiceMe,
} from '../services/api/superService'
import { TODO_RESPONSE_MAPPING } from '../services/api/mapping'

export const useAuthStore = defineStore('auth', () => {
  const currentSlug = computed(() => getActiveSchoolSlug())
  const isSuperServicePath = () =>
    typeof window !== 'undefined' &&
    (window.location.pathname.startsWith('/super-service') || window.location.pathname.startsWith('/servis'))

  const superSession = getSuperServiceSession()
  const initialSession = isSuperServicePath() && superSession ? superSession : getSession(currentSlug.value) || superSession

  const token = ref(initialSession?.accessToken || initialSession?.token || null)
  const refreshToken = ref(initialSession?.refreshToken || null)
  const user = ref(initialSession?.user || null)

  const isAuthenticated = computed(() => !!token.value)
  const userRole = computed(() => user.value?.role || null)
  const activeSekolahId = computed(() => user.value?.schoolId || user.value?.sekolahId || null)
  const hasSecurityPin = computed(() => {
    return !!(user.value?.hasSecurityPin || user.value?.securityPinSet || user.value?.has_security_pin)
  })
  const mustSetPassword = computed(() => !!user.value?.mustSetPassword)

  const schoolName = computed(() => {
    if (user.value?.schoolName) return user.value.schoolName
    const slug = currentSlug.value
    return slug.toUpperCase().replace(/-/g, ' ')
  })

  const displayName = computed(() => {
    if (!user.value) return '-'
    if (user.value.fullName) return user.value.fullName
    if (user.value.profile?.name) return user.value.profile.name
    if (user.value.name) return user.value.name
    return user.value.username || user.value.identifier || user.value.email || 'Pengguna'
  })

  const displayInitials = computed(() => {
    const name = displayName.value
    if (!name || name === '-') return 'US'
    const parts = name.split(' ').filter(Boolean)
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase()
    }
    return name.substring(0, 2).toUpperCase()
  })

  async function fetchMe() {
    if (userRole.value === 'super_service' || isSuperServicePath()) {
      try {
        const data = await getSuperServiceMe()
        const uData = data?.user || data
        if (uData) {
          user.value = uData
          const current = getSuperServiceSession() || {}
          setSuperServiceSession({ ...current, token: token.value, user: uData })
        }
      } catch (e) {
        console.error('Gagal mengambil /api/v1/super-service/auth/me', e)
      }
      return
    }

    try {
      const res = await http('/auth/me')
      const uData = res.data || res
      if (uData) {
        user.value = uData
        const current = getSession(currentSlug.value) || {}
        setSession(currentSlug.value, { ...current, user: uData })
      }
    } catch (e) {
      console.error('Gagal mengambil /auth/me', e)
    }
  }

  async function loginSuperService({ identifier, password }) {
    const data = await apiLoginSuperService({ identifier, password })
    const jwtToken = data?.token || data?.accessToken
    const userVal = data?.user

    if (!jwtToken || !userVal) {
      throw new Error('Respons login Super Service tidak lengkap.')
    }

    token.value = jwtToken
    refreshToken.value = null
    user.value = userVal

    setSuperServiceSession({
      token: jwtToken,
      accessToken: jwtToken,
      user: userVal,
    })

    return user.value
  }

  async function login(credentials) {
    const slug = getActiveSchoolSlug()
    const res = await http('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    })

    const tKey = TODO_RESPONSE_MAPPING.accessTokenKey || 'accessToken'
    const rKey = TODO_RESPONSE_MAPPING.refreshTokenKey || 'refreshToken'
    const uKey = TODO_RESPONSE_MAPPING.userKey || 'user'

    const accessTokenVal = res[tKey] || res.accessToken || res.token
    const refreshTokenVal = res[rKey] || res.refreshToken
    const userVal = res[uKey] || res.user

    token.value = accessTokenVal
    refreshToken.value = refreshTokenVal
    user.value = userVal

    setSession(slug, {
      accessToken: accessTokenVal,
      refreshToken: refreshTokenVal,
      user: userVal
    })

    await fetchMe()
    return user.value
  }

  function clearAuthState(slug = getActiveSchoolSlug()) {
    token.value = null
    refreshToken.value = null
    user.value = null
    clearSession(slug)
  }

  async function logout() {
    if (userRole.value === 'super_service' || isSuperServicePath()) {
      try {
        await apiLogoutSuperService()
      } catch (e) {
        console.error('Super Service logout error', e)
      } finally {
        token.value = null
        refreshToken.value = null
        user.value = null
        clearSuperServiceSession()
      }
      return
    }

    const slug = getActiveSchoolSlug()
    const rToken = refreshToken.value
    try {
      if (rToken) {
        await http('/auth/logout', {
          method: 'POST',
          body: JSON.stringify({ refreshToken: rToken })
        })
      }
    } catch (e) {
      console.error('Logout error', e)
    } finally {
      token.value = null
      refreshToken.value = null
      user.value = null
      clearSession(slug)
    }
  }

  function getDashboardRouteForRole(role, slug = getActiveSchoolSlug()) {
    switch (role) {
      case 'super_service':
      case 'servis':
        return '/super-service'
      case 'admin': case 'admin_sekolah': return `/${slug}/sekolah/dasbor`
      case 'principal': case 'kepala_sekolah': return `/${slug}/kepsek/dasbor`
      case 'teacher': case 'guru': case 'wali_kelas': return `/${slug}/guru/dasbor`
      case 'student': case 'siswa': return `/${slug}/siswa/portal`
      default: return `/${slug}/auth/login`
    }
  }

  return {
    token,
    refreshToken,
    user,
    isAuthenticated,
    userRole,
    activeSekolahId,
    hasSecurityPin,
    mustSetPassword,
    schoolName,
    displayName,
    displayInitials,
    fetchMe,
    login,
    loginSuperService,
    logout,
    clearAuthState,
    getDashboardRouteForRole
  }
})


