import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/',
    redirect: to => {
      const auth = useAuthStore()
      if (auth.isAuthenticated) {
        return auth.getDashboardRouteForRole(auth.userRole)
      }
      return '/auth/login'
    }
  },
  {
    path: '/auth/login',
    name: 'Login',
    component: () => import('../views/auth/LoginView.vue'),
    meta: { guestOnly: true }
  },
  {
    path: '/auth/lupa-password',
    name: 'LupaPassword',
    component: () => import('../views/auth/ForgotPasswordView.vue'),
    meta: { guestOnly: true }
  },
  {
    path: '/auth/reset-password',
    name: 'ResetPassword',
    component: () => import('../views/auth/ResetPasswordView.vue'),
    meta: { guestOnly: true }
  },
  {
    path: '/servis',
    component: () => import('../layouts/ServisLayout.vue'),
    meta: { roles: ['servis'] },
    children: [
      { path: '', name: 'AdminServisDashboard', component: () => import('../views/servis/ServisDashboardHome.vue') },
      { path: 'sekolah', name: 'ServisSekolah', component: () => import('../views/servis/ServisManajemenSekolah.vue') },
      { path: 'superadmin', name: 'ServisSuperadmin', component: () => import('../views/servis/ServisAkunSuperadmin.vue') },
      { path: 'paket', name: 'ServisPaket', component: () => import('../views/servis/ServisFiturPaket.vue') },
      { path: 'konsultasi', name: 'ServisKonsultasi', component: () => import('../views/servis/ServisPermintaanKonsultasi.vue') },
      { path: 'audit', name: 'ServisAudit', component: () => import('../views/servis/ServisLogAudit.vue') },
      { path: 'kesehatan', name: 'ServisKesehatan', component: () => import('../views/servis/ServisKesehatanSistem.vue') },
      { path: 'keamanan', name: 'ServisKeamanan', component: () => import('../views/servis/ServisKeamananAkun.vue') },
    ]
  },
  {
    path: '/sekolah',
    component: () => import('../layouts/SekolahLayout.vue'),
    meta: { roles: ['admin_sekolah'] },
    children: [
      { path: 'dasbor', name: 'AdminSekolahDashboard', component: () => import('../views/sekolah/SekolahDashboardHome.vue') },
      { path: 'siswa', name: 'SekolahSiswa', component: () => import('../views/sekolah/SekolahDataSiswa.vue') },
      { path: 'guru', name: 'SekolahGuru', component: () => import('../views/sekolah/SekolahGuruStaf.vue') },
      { path: 'kelas', name: 'SekolahKelas', component: () => import('../views/sekolah/SekolahKelasRombel.vue') },
      { path: 'mapel', name: 'SekolahMapel', component: () => import('../views/sekolah/SekolahMataPelajaran.vue') },
      { path: 'tahun-ajaran', name: 'SekolahTahunAjaran', component: () => import('../views/sekolah/SekolahTahunAjaran.vue') },
      { path: 'jadwal', name: 'SekolahJadwal', component: () => import('../views/sekolah/SekolahPenjadwalan.vue') },
      { path: 'pengumuman', name: 'SekolahPengumuman', component: () => import('../views/sekolah/SekolahPengumuman.vue') },
      { path: 'atur-wali-kelas', name: 'SekolahAturWaliKelas', component: () => import('../views/admin/AturWaliKelas.vue') },
      { path: 'kelola-akun', name: 'SekolahKelolaAkun', component: () => import('../views/admin/KelolaAkun.vue') },
    ]
  },
  {
    path: '/kepsek',
    component: () => import('../layouts/KepsekLayout.vue'),
    meta: { roles: ['kepala_sekolah'] },
    children: [
      { path: 'dasbor', name: 'KepalaSekolahDashboard', component: () => import('../views/kepsek/KepsekDashboardHome.vue') },
      { path: 'pengumuman', name: 'KepsekPengumuman', component: () => import('../views/kepsek/KepsekMonitoringPengumuman.vue') }
    ]
  },
  {
    path: '/guru',
    component: () => import('../layouts/GuruLayout.vue'),
    meta: { roles: ['guru', 'wali_kelas'] },
    children: [
      { path: 'dasbor', name: 'GuruDashboard', component: () => import('../views/guru/GuruDashboardHome.vue') },
      { path: 'pengumuman', name: 'GuruPengumuman', component: () => import('../views/guru/GuruPengumuman.vue') }
    ]
  },
  {
    path: '/siswa',
    component: () => import('../layouts/SiswaLayout.vue'),
    meta: { roles: ['siswa'] },
    children: [
      { path: 'portal', name: 'SiswaPortal', component: () => import('../views/siswa/SiswaPortalHome.vue') }
    ]
  },
  {
    path: '/publik/jadwal/:slug',
    name: 'PortalPublikJadwal',
    component: () => import('../views/publik/PublikJadwalView.vue')
  },
  {
    path: '/unauthorized',
    name: 'Unauthorized',
    component: () => import('../views/errors/UnauthorizedView.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/errors/NotFoundView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()

  if (to.meta.guestOnly && auth.isAuthenticated) {
    return next(auth.getDashboardRouteForRole(auth.userRole))
  }

  if (to.meta.roles) {
    if (!auth.isAuthenticated) {
      return next({ name: 'Login', query: { redirect: to.fullPath } })
    }
    if (!to.meta.roles.includes(auth.userRole)) {
      return next({ name: 'Unauthorized' })
    }
  }

  next()
})

export default router
