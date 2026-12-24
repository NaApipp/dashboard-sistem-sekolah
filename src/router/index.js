import { createRouter, createWebHistory } from 'vue-router'
import { defineComponent, h } from 'vue'

// Halaman switcher sementara agar bisa langsung masuk & klik modul apa saja
const DevEntryView = defineComponent({
  setup() {
    const links = [
      { label: 'Servis', to: '/servis' },
      { label: 'Sekolah (Dasbor)', to: '/sekolah/dasbor' },
      { label: 'Kepsek', to: '/kepsek/dasbor' },
      { label: 'Guru', to: '/guru/dasbor' },
      { label: 'Siswa', to: '/siswa/portal' },
      { label: 'Login', to: '/auth/login' },
    ]
    return () =>
      h('div', { style: 'padding:24px;font-family:sans-serif' }, [
        h('h2', 'Mode Dev (Auth Off)'),
        h(
          'ul',
          links.map(item =>
            h('li', { style: 'margin:8px 0' }, [
              h('a', { href: item.to }, item.label),
            ])
          )
        ),
      ])
  },
})

const routes = [
  {
    path: '/',
    name: 'DevEntry',
    component: DevEntryView,
  },
  {
    path: '/auth/login',
    name: 'Login',
    component: () => import('../views/auth/LoginView.vue'),
  },
  {
    path: '/auth/lupa-password',
    name: 'LupaPassword',
    component: () => import('../views/auth/ForgotPasswordView.vue'),
  },
  {
    path: '/auth/reset-password',
    name: 'ResetPassword',
    component: () => import('../views/auth/ResetPasswordView.vue'),
  },
  {
    path: '/servis',
    component: () => import('../layouts/ServisLayout.vue'),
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
    path: '/sekolah',
    component: () => import('../layouts/SekolahLayout.vue'),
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
    ],
  },
  {
    path: '/kepsek',
    component: () => import('../layouts/KepsekLayout.vue'),
    children: [
      { path: 'dasbor', name: 'KepalaSekolahDashboard', component: () => import('../views/kepsek/KepsekDashboardHome.vue') },
      { path: 'pengumuman', name: 'KepsekPengumuman', component: () => import('../views/kepsek/KepsekMonitoringPengumuman.vue') },
    ],
  },
  {
    path: '/guru',
    component: () => import('../layouts/GuruLayout.vue'),
    children: [
      { path: 'dasbor', name: 'GuruDashboard', component: () => import('../views/guru/GuruDashboardHome.vue') },
      { path: 'pengumuman', name: 'GuruPengumuman', component: () => import('../views/guru/GuruPengumuman.vue') },
    ],
  },
  {
    path: '/siswa',
    component: () => import('../layouts/SiswaLayout.vue'),
    children: [
      { path: 'portal', name: 'SiswaPortal', component: () => import('../views/siswa/SiswaPortalHome.vue') },
    ],
  },
  {
    path: '/publik/jadwal/:slug',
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

// AUTH DIMATIKAN SEMENTARA
router.beforeEach((to, from, next) => {
  next()
})

export default router