import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { http, getActiveSchoolSlug, getSession, setSession, clearSession } from '../services/http'
import { TODO_RESPONSE_MAPPING } from '../services/api/mapping'

export const useAuthStore = defineStore('auth', () => {
  const currentSlug = computed(() => getActiveSchoolSlug())
  const initialSession = getSession(currentSlug.value)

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
    if (user.value.profile?.name) return user.value.profile.name
    if (user.value.name) return user.value.name
    return user.value.identifier || user.value.email || 'Pengguna'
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

  async function logout() {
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
      case 'servis': return '/servis'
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
    logout,
    getDashboardRouteForRole
  }
})


