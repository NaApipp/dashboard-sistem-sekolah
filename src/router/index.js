import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/',
    redirect: '/super-service/login',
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
    path: '/super-service/login',
    name: 'SuperServiceLogin',
    component: () => import('../views/servis/ServisLoginView.vue'),
  },
  {
    path: '/super-service/lupa-password',
    name: 'SuperServiceLupaPassword',
    component: () => import('../views/servis/ServisLupaPasswordView.vue'),
  },
  {
    path: '/super-service',
    component: () => import('../layouts/ServisLayout.vue'),
    meta: { requiresAuth: true, allowedRoles: ['super_service', 'servis'] },
    children: [
      { path: '', name: 'AdminServisDashboard', component: () => import('../views/servis/ServisDashboardHome.vue') },
      { path: 'sekolah', name: 'ServisSekolah', component: () => import('../views/servis/ServisManajemenSekolah.vue') },
      { path: 'monitoring-akun', name: 'ServisMonitoringAkun', component: () => import('../views/servis/ServisMonitoringAkun.vue') },
      { path: 'buat-admin-kop', name: 'ServisBuatAdminKop', component: () => import('../views/servis/ServisBuatAdminKop.vue') },
      { path: 'superadmin', name: 'ServisSuperadmin', component: () => import('../views/servis/ServisAkunSuperadmin.vue') },
      { path: 'paket', name: 'ServisPaket', component: () => import('../views/servis/ServisFiturPaket.vue') },
      { path: 'konsultasi', name: 'ServisKonsultasi', component: () => import('../views/servis/ServisPermintaanKonsultasi.vue') },
      { path: 'audit', name: 'ServisAudit', component: () => import('../views/servis/ServisLogAudit.vue') },
      { path: 'kesehatan', name: 'ServisKesehatan', component: () => import('../views/servis/ServisKesehatanSistem.vue') },
      { path: 'keamanan', name: 'ServisKeamanan', component: () => import('../views/servis/ServisKeamananAkun.vue') },
    ],
  },
  {
    path: '/servis/login',
    redirect: '/super-service/login',
  },
  {
    path: '/servis/lupa-password',
    redirect: '/super-service/lupa-password',
  },
  {
    path: '/servis/:pathMatch(.*)*',
    redirect: (to) => {
      const rest = Array.isArray(to.params.pathMatch) ? to.params.pathMatch.join('/') : to.params.pathMatch
      return rest ? `/super-service/${rest}` : '/super-service'
    },
  },
  {
    path: '/:schoolSlug/sekolah',
    component: () => import('../layouts/SekolahLayout.vue'),
    meta: { requiresAuth: true, allowedRoles: ['admin', 'admin_sekolah'] },
    redirect: (to) => {
      const slug = to.params.schoolSlug || localStorage.getItem('sims_current_slug') || 'sma-testing'
      return { path: `/${slug}/sekolah/dasbor`, replace: true }
    },
    children: [
      { path: '', redirect: { name: 'AdminSekolahDashboard' } },
      { path: 'dasbor', name: 'AdminSekolahDashboard', component: () => import('../views/sekolah/SekolahDashboardHome.vue') },
      { path: 'siswa', name: 'SekolahSiswa', component: () => import('../views/sekolah/SekolahDataSiswa.vue') },
      { path: 'siswa/tambah', name: 'SekolahTambahSiswa', component: () => import('../views/sekolah/SekolahTambahSiswa.vue') },
      { path: 'guru', name: 'SekolahGuru', component: () => import('../views/sekolah/SekolahGuruStaf.vue') },
      { path: 'guru/tambah', name: 'SekolahTambahGuru', component: () => import('../views/sekolah/SekolahTambahGuru.vue') },
      { path: 'kelas', name: 'SekolahKelas', component: () => import('../views/sekolah/SekolahKelasRombel.vue') },
      { path: 'mapel', name: 'SekolahMapel', component: () => import('../views/sekolah/SekolahMataPelajaran.vue') },
      { path: 'tahun-ajaran', name: 'SekolahTahunAjaran', component: () => import('../views/sekolah/SekolahTahunAjaran.vue') },
      { path: 'jadwal', name: 'SekolahJadwal', component: () => import('../views/sekolah/SekolahPenjadwalan.vue') },
      { path: 'jadwal-konfigurasi', name: 'SekolahJadwalKonfigurasi', component: () => import('../views/sekolah/SekolahJadwalKonfigurasi.vue') },
      { path: 'pengumuman', name: 'SekolahPengumuman', component: () => import('../views/sekolah/SekolahPengumuman.vue') },
      { path: 'akun', name: 'SekolahProfilAkun', component: () => import('../views/sekolah/SekolahKelolaAkun.vue') },
      { path: 'invois', name: 'SekolahInvois', component: () => import('../views/sekolah/SekolahInvois.vue') },
      { path: 'atur-wali-kelas', name: 'SekolahAturWaliKelas', component: () => import('../views/admin/AturWaliKelas.vue') },
      { path: 'kelola-akun', name: 'SekolahKelolaAkun', component: () => import('../views/admin/KelolaAkun.vue') },
      { path: 'impor-excel', name: 'SekolahImporExcel', component: () => import('../views/sekolah/SekolahImporExcel.vue') },
      { path: 'kenaikan-kelas', name: 'SekolahKenaikanKelas', component: () => import('../views/sekolah/SekolahKenaikanKelas.vue') },
      { path: 'mutasi-siswa', name: 'SekolahMutasiSiswa', component: () => import('../views/sekolah/SekolahMutasiSiswa.vue') },
      {
        path: 'alumni',
        redirect: (to) => {
          const slug = to.params.schoolSlug || localStorage.getItem('sims_current_slug') || 'sma-testing'
          return { path: `/${slug}/sekolah/rapor-leger`, query: { mode: 'alumni' }, replace: true }
        },
      },
      { path: 'arsip', name: 'SekolahArsip', component: () => import('../views/sekolah/SekolahArsipView.vue') },
      { path: 'rekap-absensi', name: 'SekolahRekapAbsensi', component: () => import('../views/sekolah/SekolahRekapAbsensi.vue') },
      { path: 'monitoring-penilaian', name: 'SekolahMonitoringPenilaian', component: () => import('../views/sekolah/SekolahMonitoringPenilaian.vue') },
      { path: 'rapor-leger', name: 'SekolahRaporLeger', component: () => import('../views/sekolah/RaporDigitalLegerView.vue') },
      { path: 'pusat-laporan', name: 'SekolahPusatLaporan', component: () => import('../views/sekolah/SekolahPusatLaporan.vue') },
    ],
  },
  {
    path: '/:schoolSlug/kepsek',
    component: () => import('../layouts/KepsekLayout.vue'),
    meta: { requiresAuth: true, allowedRoles: ['principal', 'kepala_sekolah'] },
    redirect: (to) => {
      const slug = to.params.schoolSlug || localStorage.getItem('sims_current_slug') || 'sma-testing'
      return { path: `/${slug}/kepsek/dasbor`, replace: true }
    },
    children: [
      { path: '', redirect: { name: 'KepalaSekolahDashboard' } },
      { path: 'dasbor', name: 'KepalaSekolahDashboard', component: () => import('../views/kepsek/KepsekDashboardHome.vue') },
      { path: 'e-rapor', name: 'KepsekValidasiErapor', component: () => import('../views/kepsek/KepsekValidasiErapor.vue') },
      { path: 'jurnal-mengajar', name: 'KepsekMonitoringJurnal', component: () => import('../views/kepsek/KepsekMonitoringJurnal.vue') },
      { path: 'pengumuman', name: 'KepsekPengumuman', component: () => import('../views/kepsek/KepsekMonitoringPengumuman.vue') },
      { path: 'kehadiran', name: 'KepsekKehadiran', component: () => import('../views/kepsek/KepsekKehadiran.vue') },
      { path: 'nilai', name: 'KepsekCapaianNilai', component: () => import('../views/kepsek/KepsekCapaianNilai.vue') },
      { path: 'kelengkapan', name: 'KepsekKelengkapanGuru', component: () => import('../views/kepsek/KepsekKelengkapanGuru.vue') },
    ],
  },
  {
    path: '/:schoolSlug/guru',
    component: () => import('../layouts/GuruLayout.vue'),
    meta: { requiresAuth: true, allowedRoles: ['teacher', 'guru', 'wali_kelas'] },
    redirect: (to) => {
      const slug = to.params.schoolSlug || localStorage.getItem('sims_current_slug') || 'sma-testing'
      return { path: `/${slug}/guru/dasbor`, replace: true }
    },
    children: [
      { path: '', redirect: { name: 'GuruDashboard' } },
      { path: 'dasbor', name: 'GuruDashboard', component: () => import('../views/guru/GuruDashboardHome.vue') },
      { path: 'jadwal', name: 'GuruJadwalMingguan', component: () => import('../views/guru/GuruJadwalMingguan.vue') },
      { path: 'absensi', name: 'GuruAbsensi', component: () => import('../views/guru/GuruAbsensiKelas.vue') },
      { path: 'nilai', name: 'GuruNilai', component: () => import('../views/guru/GuruInputNilaiMapel.vue') },
      { path: 'jurnal', name: 'GuruJurnal', component: () => import('../views/guru/GuruJurnal.vue') },
      { path: 'pengumuman', name: 'GuruPengumuman', component: () => import('../views/guru/GuruPengumuman.vue') },
      { path: 'buat-pengumuman', name: 'SimsDashboardGuruMobile', component: () => import('../views/guru/SimsDashboardGuruMobile.vue') },
      { path: 'walikelas', name: 'SimsWaliKelasRingkasanDataSiswa', component: () => import('../views/guru/SimsWaliKelasRingkasanDataSiswa.vue') },
      { path: 'ringkasan-kelas', name: 'RingkasanKelas', component: () => import('../views/guru/SimsWaliKelasRingkasanDataSiswa.vue') },
      { path: 'rekap-absensi', name: 'SimsWaliKelasInputRekapAbsensi', component: () => import('../views/guru/SimsWaliKelasInputRekapAbsensi.vue') },
      { path: 'rekap-nilai', name: 'SimsWaliKelasInputNilaiLeger', component: () => import('../views/guru/SimsWaliKelasInputNilaiLeger.vue') },
      { path: 'rapor-siswa', name: 'SimsWaliKelasRaporCatatanSiswa', component: () => import('../views/guru/SimsWaliKelasRaporCatatanSiswa.vue') },
      { path: 'catatan-siswa', name: 'SimsWaliKelasInputCatatanBimbingan', component: () => import('../views/guru/SimsWaliKelasInputCatatanBimbingan.vue') },
      { path: 'pengumuman-kelas', name: 'SimsWaliKelasPengumumanKelas', component: () => import('../views/guru/SimsWaliKelasPengumumanKelas.vue') },
      { path: 'profil', name: 'GuruProfil', component: () => import('../views/guru/GuruProfil.vue') },
      { path: 'walikelas/absensi', name: 'WaliKelasAbsensi', component: () => import('../views/guru/WaliKelasAbsensi.vue') },
      { path: 'walikelas/leger', name: 'WaliKelasLeger', component: () => import('../views/guru/WaliKelasLeger.vue') },
      { path: 'walikelas/catatan', name: 'WaliKelasCatatan', component: () => import('../views/guru/WaliKelasCatatan.vue') },
      { path: 'walikelas/pengumuman', name: 'WaliKelasPengumuman', component: () => import('../views/guru/WaliKelasPengumuman.vue') },
      { path: 'walikelas/e-rapor', name: 'WaliKelasERapor', component: () => import('../views/guru/WaliKelasERapor.vue') },
      { path: 'walikelas/e-rapor/profil', name: 'WaliKelasProfilRapor', component: () => import('../views/guru/WaliKelasProfilRapor.vue') },
    ],
  },
  {
    path: '/:schoolSlug/siswa',
    component: () => import('../layouts/SiswaLayout.vue'),
    meta: { requiresAuth: true, allowedRoles: ['student', 'siswa'] },
    redirect: (to) => {
      const slug = to.params.schoolSlug || localStorage.getItem('sims_current_slug') || 'sma-testing'
      return { path: `/${slug}/siswa/portal`, replace: true }
    },
    children: [
      { path: '', redirect: { name: 'SiswaPortal' } },
      { path: 'portal', name: 'SiswaPortal', component: () => import('../views/siswa/SiswaPortalHome.vue') },
      { path: 'jadwal', name: 'SiswaJadwal', component: () => import('../views/siswa/SiswaJadwal.vue') },
      { path: 'absensi', name: 'SiswaAbsensi', component: () => import('../views/siswa/SiswaAbsensi.vue') },
      { path: 'nilai', name: 'SiswaNilai', component: () => import('../views/siswa/SiswaNilai.vue') },
      { path: 'e-rapor', name: 'SiswaERapor', component: () => import('../views/siswa/SiswaERapor.vue') },
      { path: 'pengumuman', name: 'SiswaPengumuman', component: () => import('../views/siswa/SiswaPengumuman.vue') },
      { path: 'profil', name: 'SiswaProfil', component: () => import('../views/siswa/SiswaProfil.vue') },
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
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

const validatedSlugs = new Set()
const pendingTenantChecks = new Map()

async function validateSchoolSlug(schoolSlug) {
  if (validatedSlugs.has(schoolSlug)) return 'valid'
  if (pendingTenantChecks.has(schoolSlug)) return pendingTenantChecks.get(schoolSlug)

  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'https://api-ternant-v2.vercel.app'
  const checkPromise = (async () => {
    try {
      const response = await fetch(`${baseUrl}/api/v1/${schoolSlug}/public/schedule?limit=1`)
      if (response.status === 404) {
        const errData = await response.json().catch(() => ({}))
        if (errData?.error?.code === 'TENANT_NOT_FOUND') {
          return 'not_found'
        }
      }
      if (response.ok) {
        validatedSlugs.add(schoolSlug)
        return 'valid'
      }
      return 'error'
    } catch {
      return 'error'
    } finally {
      pendingTenantChecks.delete(schoolSlug)
    }
  })()

  pendingTenantChecks.set(schoolSlug, checkPromise)
  return checkPromise
}

router.beforeEach(async (to) => {
  const auth = useAuthStore()
  const rawSlug = to.params.schoolSlug
  const schoolSlug = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug

  if (schoolSlug) {
    localStorage.setItem('sims_current_slug', schoolSlug)
  } else {
    const savedSlug = localStorage.getItem('sims_current_slug')
    const knownPrefixes = ['/auth', '/sekolah', '/kepsek', '/guru', '/siswa', '/jadwal']
    const isKnownPath = knownPrefixes.some((p) => to.path.startsWith(p))

    if (savedSlug && isKnownPath) {
      return { path: `/${savedSlug}${to.path}`, query: to.query, hash: to.hash, replace: true }
    }
    if (to.path === '/' || to.path === '') {
      return { path: '/super-service/login', replace: true }
    }
  }

  if (schoolSlug && to.name !== 'TenantNotFound' && !validatedSlugs.has(schoolSlug)) {
    const status = await validateSchoolSlug(schoolSlug)
    if (status === 'not_found') {
      return { name: 'TenantNotFound', params: { schoolSlug } }
    }
  }

  if (auth.isAuthenticated && !auth.user) {
    await auth.fetchMe()
  }

  const requiresAuth = to.matched.some((record) => record.meta?.requiresAuth)
  if (requiresAuth) {
    if (!auth.isAuthenticated) {
      if (to.path.startsWith('/super-service') || to.path.startsWith('/servis')) {
        return { path: '/super-service/login', query: { redirect: to.fullPath } }
      }
      const slug = schoolSlug || localStorage.getItem('sims_current_slug') || 'sma-testing'
      return { path: `/${slug}/auth/login`, query: { redirect: to.fullPath } }
    }

    const allowedRoles = to.matched.flatMap((record) => record.meta?.allowedRoles || [])
    if (allowedRoles.length > 0 && !allowedRoles.includes(auth.userRole)) {
      return { name: 'Unauthorized' }
    }
  }

  if (to.name === 'SuperServiceLogin' && auth.isAuthenticated && ['super_service', 'servis'].includes(auth.userRole)) {
    return '/super-service'
  }

  if (to.name === 'Login' && auth.isAuthenticated) {
    const slug = schoolSlug || localStorage.getItem('sims_current_slug') || 'sma-testing'
    return auth.getDashboardRouteForRole(auth.userRole, slug)
  }

  return true
})

export default router