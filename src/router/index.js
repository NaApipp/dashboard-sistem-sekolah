import { createRouter, createWebHistory } from 'vue-router'
import { defineComponent, h } from 'vue'
import { useAuthStore } from '../stores/auth'
import guruMobile from './guruMobile'

const routes = [
  {
    path: '/',
    redirect: () => {
      const defaultSlug = localStorage.getItem('sims_current_slug') || import.meta.env.VITE_SCHOOL_SLUG || 'sma-testing'
      return `/${defaultSlug}/auth/login`
    }
  },
  {
    path: '/:schoolSlug/tenant-not-found',
    name: 'TenantNotFound',
    component: () => import('../views/errors/TenantNotFoundView.vue'),
  },
  {
    path: '/:schoolSlug/auth/login',
    name: 'Login',
    component: () => import('../views/auth/LoginView.vue'),
  },
  {
    path: '/:schoolSlug/auth/lupa-password',
    name: 'LupaPassword',
    component: () => import('../views/auth/ForgotPasswordView.vue'),
  },
  {
    path: '/:schoolSlug/auth/reset-password',
    name: 'ResetPassword',
    component: () => import('../views/auth/ResetPasswordView.vue'),
  },
  {
    path: '/servis',
    component: () => import('../layouts/ServisLayout.vue'),
    meta: { requiresAuth: true, allowedRoles: ['servis'] },
    children: [
      { path: '', name: 'AdminServisDashboard', component: () => import('../views/servis/ServisDashboardHome.vue') },
      { path: 'sekolah', name: 'ServisSekolah', component: () => import('../views/servis/ServisManajemenSekolah.vue') },
      { path: 'superadmin', name: 'ServisSuperadmin', component: () => import('../views/servis/ServisAkunSuperadmin.vue') },
      { path: 'paket', name: 'ServisPaket', component: () => import('../views/servis/ServisFiturPaket.vue') },
      { path: 'konsultasi', name: 'ServisKonsultasi', component: () => import('../views/servis/ServisPermintaanKonsultasi.vue') },
      { path: 'audit', name: 'ServisAudit', component: () => import('../views/servis/ServisLogAudit.vue') },
      { path: 'kesehatan', name: 'ServisKesehatan', component: () => import('../views/servis/ServisKesehatanSistem.vue') },
      { path: 'keamanan', name: 'ServisKeamanan', component: () => import('../views/servis/ServisKeamananAkun.vue') },
    ],
  },
  {
    path: '/:schoolSlug/sekolah',
    component: () => import('../layouts/SekolahLayout.vue'),
    meta: { requiresAuth: true, allowedRoles: ['admin', 'admin_sekolah'] },
    children: [
      { path: 'dasbor', name: 'AdminSekolahDashboard', component: () => import('../views/sekolah/SekolahDashboardHome.vue') },
      { path: 'siswa', name: 'SekolahSiswa', component: () => import('../views/sekolah/SekolahDataSiswa.vue') },
      { path: 'guru', name: 'SekolahGuru', component: () => import('../views/sekolah/SekolahGuruStaf.vue') },
      { path: 'kelas', name: 'SekolahKelas', component: () => import('../views/sekolah/SekolahKelasRombel.vue') },
      { path: 'mapel', name: 'SekolahMapel', component: () => import('../views/sekolah/SekolahMataPelajaran.vue') },
      { path: 'tahun-ajaran', name: 'SekolahTahunAjaran', component: () => import('../views/sekolah/SekolahTahunAjaran.vue') },
      { path: 'jadwal', name: 'SekolahJadwal', component: () => import('../views/sekolah/SekolahPenjadwalan.vue') },
      { path: 'pengumuman', name: 'SekolahPengumuman', component: () => import('../views/sekolah/SekolahPengumuman.vue') },
      { path: 'akun', name: 'SekolahAkun', component: () => import('../views/sekolah/SekolahAkun.vue') },
      { path: 'invois', name: 'SekolahInvois', component: () => import('../views/sekolah/SekolahInvois.vue') },
      { path: 'atur-wali-kelas', name: 'SekolahAturWaliKelas', component: () => import('../views/admin/AturWaliKelas.vue') },
      { path: 'kelola-akun', name: 'SekolahKelolaAkun', component: () => import('../views/admin/KelolaAkun.vue') },
    ],
  },
  {
    path: '/:schoolSlug/kepsek',
    component: () => import('../layouts/KepsekLayout.vue'),
    meta: { requiresAuth: true, allowedRoles: ['principal', 'kepala_sekolah'] },
    children: [
      { path: 'dasbor', name: 'KepalaSekolahDashboard', component: () => import('../views/kepsek/KepsekDashboardHome.vue') },
      { path: 'pengumuman', name: 'KepsekPengumuman', component: () => import('../views/kepsek/KepsekMonitoringPengumuman.vue') },
    ],
  },
  {
    path: '/:schoolSlug/guru',
    component: () => import('../layouts/GuruLayout.vue'),
    meta: { requiresAuth: true, allowedRoles: ['teacher', 'guru', 'wali_kelas'] },
    children: [
      {
        path: 'dasbor',
        name: 'GuruDashboard',
        component: () => import('../views/guru/GuruDashboardHome.vue'),
        // Di layar HP pindah ke Beranda mobile, kecuali diminta dasbor lengkap
        beforeEnter: (to) =>
          window.innerWidth < 768 && !to.query.lengkap
            ? { name: 'guru-beranda', params: to.params }
            : true,
      },
      { path: 'jadwal', name: 'GuruJadwalMingguan', component: () => import('../views/guru/GuruJadwalMingguan.vue') },
      { path: 'absensi', name: 'GuruAbsensi', component: () => import('../views/guru/GuruAbsensiKelas.vue') },
      { path: 'nilai', name: 'GuruNilai', component: () => import('../views/guru/GuruInputNilaiMapel.vue') },
      { path: 'jurnal', name: 'GuruJurnal', component: () => import('../views/guru/GuruJurnal.vue') },
      { path: 'pengumuman', name: 'GuruPengumuman', component: () => import('../views/guru/GuruPengumuman.vue') },
      ...guruMobile,
    ],
  },
  {
    path: '/:schoolSlug/siswa',
    component: () => import('../layouts/SiswaLayout.vue'),
    meta: { requiresAuth: true, allowedRoles: ['student', 'siswa'] },
    children: [
      { path: 'portal', name: 'SiswaPortal', component: () => import('../views/siswa/SiswaPortalHome.vue') },
    ],
  },
  {
    path: '/:schoolSlug/jadwal',
    name: 'PortalPublikJadwal',
    component: () => import('../views/publik/PublikJadwalView.vue'),
  },
  {
    path: '/unauthorized',
    name: 'Unauthorized',
    component: () => import('../views/errors/UnauthorizedView.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/errors/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

const validatedSlugs = new Set()

router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore()
  let schoolSlug = to.params.schoolSlug

  if (!schoolSlug) {
    const savedSlug = localStorage.getItem('sims_current_slug')
    const knownPrefixes = ['/auth', '/sekolah', '/kepsek', '/guru', '/siswa', '/jadwal']
    const isKnownPath = knownPrefixes.some(p => to.path.startsWith(p))

    if (savedSlug && isKnownPath) {
      return next({ path: `/${savedSlug}${to.path}`, query: to.query, replace: true })
    }
    if (to.path === '/' || to.path === '') {
      const defaultSlug = savedSlug || import.meta.env.VITE_SCHOOL_SLUG || 'sma-testing'
      return next({ path: `/${defaultSlug}/auth/login`, replace: true })
    }
  }

  if (schoolSlug && to.name !== 'TenantNotFound' && !validatedSlugs.has(schoolSlug)) {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'https://api-ternant-v2.vercel.app'
    try {
      const response = await fetch(`${baseUrl}/api/v1/${schoolSlug}/public/schedule?limit=1`)
      if (response.status === 404) {
        const errData = await response.json().catch(() => ({}))
        if (errData?.error?.code === 'TENANT_NOT_FOUND' || response.status === 404) {
          return next({ name: 'TenantNotFound', params: { schoolSlug } })
        }
      }
      if (!response.ok) {
        throw new Error('Server error')
      }
      validatedSlugs.add(schoolSlug)
    } catch (err) {
      return next(new Error('Gagal terhubung ke server'))
    }
  }

  if (auth.isAuthenticated && !auth.user) {
    await auth.fetchMe()
  }

  if (to.meta.requiresAuth) {
    if (!auth.isAuthenticated) {
      const slug = schoolSlug || localStorage.getItem('sims_current_slug') || 'sma-testing'
      return next({ path: `/${slug}/auth/login`, query: { redirect: to.fullPath } })
    }

    if (to.meta.allowedRoles && to.meta.allowedRoles.length > 0) {
      const currentRole = auth.userRole
      if (!to.meta.allowedRoles.includes(currentRole)) {
        return next({ name: 'Unauthorized' })
      }
    }
  }

  if (to.name === 'Login' && auth.isAuthenticated) {
    const slug = schoolSlug || localStorage.getItem('sims_current_slug') || 'sma-testing'
    return next(auth.getDashboardRouteForRole(auth.userRole, slug))
  }

  next()
})

export default router