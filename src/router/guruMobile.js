export default [
  { path: 'm', name: 'guru-beranda', component: () => import('../views/guru/GuruBerandaView.vue') },
  { path: 'm/jadwal', name: 'guru-jadwal', component: () => import('../views/guru/GuruJadwalView.vue') },
  { path: 'm/absensi', name: 'guru-absensi', component: () => import('../views/guru/GuruAbsensiView.vue') },
  { path: 'm/nilai', name: 'guru-nilai', component: () => import('../views/guru/GuruNilaiView.vue') },
  { path: 'm/walikelas', name: 'guru-walikelas', component: () => import('../views/guru/GuruWaliKelasView.vue') },
]