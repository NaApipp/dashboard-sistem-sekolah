import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { http } from '../services/http'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('sims_token') || sessionStorage.getItem('sims_token') || null)
  const user = ref(JSON.parse(localStorage.getItem('sims_user') || sessionStorage.getItem('sims_user') || 'null'))

  const isAuthenticated = computed(() => !!token.value)
  const userRole = computed(() => user.value?.role || null)
  const activeSekolahId = computed(() => user.value?.sekolahId || null)
  const isWaliKelas = computed(() => !!user.value?.isWaliKelas)

  async function login(credentials, remember = false) {
    const res = await http('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    })
    token.value = res.token
    user.value = res.user

    const storage = remember ? localStorage : sessionStorage
    storage.setItem('sims_token', res.token)
    storage.setItem('sims_user', JSON.stringify(res.user))
    return res.user
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('sims_token')
    localStorage.removeItem('sims_user')
    sessionStorage.removeItem('sims_token')
    sessionStorage.removeItem('sims_user')
  }

  function getDashboardRouteForRole(role) {
    switch (role) {
      case 'servis': return '/servis'
      case 'admin_sekolah': return '/sekolah/dasbor'
      case 'kepala_sekolah': return '/kepsek/dasbor'
      case 'guru': case 'wali_kelas': return '/guru/dasbor'
      case 'siswa': return '/siswa/portal'
      default: return '/auth/login'
    }
  }

  return {
    token,
    user,
    isAuthenticated,
    userRole,
    activeSekolahId,
    isWaliKelas,
    login,
    logout,
    getDashboardRouteForRole
  }
})
