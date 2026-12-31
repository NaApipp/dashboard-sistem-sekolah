import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const ALL_MODULES = [
  {
    id: 'siswa',
    number: 1,
    name: 'Manajemen Siswa & Orang Tua',
    desc: 'Data induk siswa, mutasi, dan profil wali murid.',
    badge: 'Modul Inti • Wajib',
    required: true,
  },
  {
    id: 'guru',
    number: 2,
    name: 'Manajemen Guru & Staf',
    desc: 'Direktori pendidik, NUPTK, dan penugasan mengajar.',
    badge: 'Modul Inti • Wajib',
    required: true,
  },
  {
    id: 'kelas',
    number: 3,
    name: 'Kelas & Rombongan Belajar',
    desc: 'Struktur rombel, wali kelas, dan penempatan siswa.',
    badge: 'Diperlukan oleh: Absensi, Penilaian',
    badgeType: 'info',
    required: false,
  },
  {
    id: 'absensi',
    number: 4,
    name: 'Absensi Harian & Mata Pelajaran',
    desc: 'Pencatatan H/I/S/A per sesi pelajaran oleh guru.',
    required: false,
  },
  {
    id: 'penilaian',
    number: 5,
    name: 'Penilaian & Rekap Nilai',
    desc: 'Input nilai UH, UTS, UAS, dan perhitungan KKM otomatis.',
    required: false,
  },
  {
    id: 'erapor',
    number: 6,
    name: 'Rapor Digital (e-Rapor)',
    desc: 'Cetak dan publikasi rapor semester sesuai kurikulum.',
    required: false,
  },
  {
    id: 'jadwal',
    number: 7,
    name: 'Jadwal Pelajaran Otomatis',
    desc: 'Matriks jadwal mingguan anti-bentrok untuk guru dan ruang.',
    required: false,
  },
  {
    id: 'pengumuman',
    number: 8,
    name: 'Pengumuman & Broadcast Sekolah',
    desc: 'Distribusi informasi resmi ke guru, siswa, dan orang tua.',
    required: false,
  },
  {
    id: 'portal_siswa',
    number: 9,
    name: 'Portal Siswa & Mobile',
    desc: 'Akses jadwal, absensi, nilai, dan rapor dari perangkat HP.',
    required: false,
  },
  {
    id: 'ekspor',
    number: 10,
    name: 'Ekspor Laporan & Statistik Dinas',
    desc: 'Unduh rekapitulasi format Dapodik dan laporan bulanan.',
    required: false,
  },
  {
    id: 'whatsapp',
    number: 11,
    name: 'Integrasi WhatsApp Notifikasi',
    desc: 'Kirim notifikasi absensi dan tagihan otomatis via WhatsApp.',
    required: false,
  },
]

export const PACKAGE_PRESETS = {
  Dasar: ['siswa', 'guru', 'kelas', 'pengumuman'],
  Standar: ['siswa', 'guru', 'kelas', 'absensi', 'penilaian', 'erapor', 'jadwal', 'pengumuman'],
  Lengkap: ALL_MODULES.map((m) => m.id),
}

export const useServisStore = defineStore('servis', () => {
  const schools = ref([
    {
      id: 'sch-1',
      name: 'SMA Negeri 1 Nusantara',
      npsn: '20104512',
      domain: 'sman1nusantara.sims.id',
      jenjang: 'SMA',
      status: 'Aktif',
      paket: 'Lengkap',
      users: 1522,
      storageUsedGb: 4.2,
      storageQuotaGb: 20,
      expiryLabel: '30 Jun 2027',
      expiryHighlight: false,
      adminName: 'Rina Wulandari, S.Kom',
      adminEmail: 'rina.tu@sman1nusantara.sch.id',
      kopStatus: 'Kop Lengkap',
      lastActivity: '2 mnt lalu',
      activityMeta: 'Online',
      activityMetaType: 'success',
      createdAt: '22 Des 2026',
      modules: [...PACKAGE_PRESETS.Lengkap],
    },
    {
      id: 'sch-2',
      name: 'SMA Kartika Wijaya Surabaya',
      npsn: '20532198',
      domain: 'smakartikawijaya.sims.id',
      jenjang: 'SMA',
      status: 'Trial',
      paket: 'Standar',
      users: 418,
      storageUsedGb: 1.4,
      storageQuotaGb: 10,
      expiryLabel: '24 Des 2026 (2h)',
      expiryHighlight: true,
      trialDaysLeft: 2,
      trialEndDate: '24 Des 2026',
      adminName: 'Budi Santoso, S.Pd',
      adminEmail: 'admin@smakartikawijaya.sch.id',
      kopStatus: 'Kop Lengkap',
      lastActivity: '14 mnt lalu',
      activityMeta: '182.1.44.19',
      activityMetaType: 'muted',
      createdAt: '21 Des 2026',
      modules: [...PACKAGE_PRESETS.Standar],
    },
    {
      id: 'sch-3',
      name: 'SMP Negeri 2 Yogyakarta',
      npsn: '20403115',
      domain: 'smpn2yogya.sims.id',
      jenjang: 'SMP',
      status: 'Aktif',
      paket: 'Standar',
      users: 864,
      storageUsedGb: 2.8,
      storageQuotaGb: 20,
      expiryLabel: '15 Agu 2027',
      expiryHighlight: false,
      adminName: 'Siti Aminah, S.Kom',
      adminEmail: 'admin@smpn2yogya.sch.id',
      kopStatus: 'Kop Lengkap',
      lastActivity: '28 mnt lalu',
      activityMeta: 'Online',
      activityMetaType: 'success',
      createdAt: '20 Des 2026',
      modules: [...PACKAGE_PRESETS.Standar],
    },
    {
      id: 'sch-4',
      name: 'SMK Bina Karya Bandung',
      npsn: '20219402',
      domain: 'smkbkbandung.sims.id',
      jenjang: 'SMK',
      status: 'Trial',
      paket: 'Dasar',
      users: 312,
      storageUsedGb: 1.1,
      storageQuotaGb: 10,
      expiryLabel: '27 Des 2026 (5h)',
      expiryHighlight: true,
      trialDaysLeft: 5,
      trialEndDate: '27 Des 2026',
      adminName: 'Bambang Sutrisno',
      adminEmail: 'tu@smkbkbandung.sch.id',
      kopStatus: 'Belum Upload Kop',
      lastActivity: '1 jam lalu',
      activityMeta: '114.122.9.41',
      activityMetaType: 'muted',
      createdAt: '19 Des 2026',
      modules: [...PACKAGE_PRESETS.Dasar],
    },
    {
      id: 'sch-5',
      name: 'SD Tunas Harapan Medan',
      npsn: '10210874',
      domain: 'sdtunasharapan.sims.id',
      jenjang: 'SD',
      status: 'Nonaktif',
      paket: 'Dasar',
      users: 190,
      storageUsedGb: 0.6,
      storageQuotaGb: 5,
      expiryLabel: 'Berakhir 01 Des 2026',
      expiryHighlight: false,
      adminName: 'Lestari Ningrum',
      adminEmail: 'admin@sdtunasharapan.sch.id',
      kopStatus: 'Kop Lengkap',
      lastActivity: '3 hari lalu',
      activityMeta: 'Nonaktif',
      activityMetaType: 'muted',
      createdAt: '18 Des 2026',
      modules: [...PACKAGE_PRESETS.Dasar],
    },
    {
      id: 'sch-6',
      name: 'SMP Negeri 4 Cendekia',
      npsn: '20331120',
      domain: 'smpn4cendekia.sims.id',
      jenjang: 'SMP',
      status: 'Pending',
      paket: 'Standar',
      users: 12,
      storageUsedGb: 0.1,
      storageQuotaGb: 5,
      expiryLabel: 'Menunggu Aktivasi',
      expiryHighlight: false,
      adminName: 'Dewi Lestari',
      adminEmail: 'admin@smpn4cendekia.sch.id',
      kopStatus: 'Belum Upload Kop',
      lastActivity: 'Belum login',
      activityMeta: 'Undangan terkirim',
      activityMetaType: 'muted',
      createdAt: '22 Des 2026',
      modules: [...PACKAGE_PRESETS.Standar],
    },
    {
      id: 'sch-7',
      name: 'MA Al-Hidayah',
      npsn: '20448899',
      domain: 'maalhidayah.sims.id',
      jenjang: 'MA',
      status: 'Terkunci',
      paket: 'Lengkap',
      users: 510,
      storageUsedGb: 9.6,
      storageQuotaGb: 10,
      expiryLabel: '30 Mei 2027',
      expiryHighlight: false,
      adminName: 'Ahmad Fauzi',
      adminEmail: 'operator@maalhidayah.sch.id',
      kopStatus: 'Kop Lengkap',
      lastActivity: '3 hari lalu',
      activityMeta: 'Gagal PIN 5x',
      activityMetaType: 'error',
      createdAt: '15 Des 2026',
      modules: [...PACKAGE_PRESETS.Lengkap],
    },
    {
      id: 'sch-8',
      name: 'SMPIT Al-Madinah Bekasi',
      npsn: '20254321',
      domain: 'smpitalmadinah.sims.id',
      jenjang: 'SMP',
      status: 'Trial',
      paket: 'Lengkap',
      users: 645,
      storageUsedGb: 1.9,
      storageQuotaGb: 20,
      expiryLabel: '25 Des 2026 (3h)',
      expiryHighlight: true,
      trialDaysLeft: 3,
      trialEndDate: '25 Des 2026',
      adminName: 'Hendra Wijaya',
      adminEmail: 'admin@smpitalmadinah.sch.id',
      kopStatus: 'Kop Lengkap',
      lastActivity: '28 mnt lalu',
      activityMeta: 'Online',
      activityMetaType: 'success',
      createdAt: '12 Des 2026',
      modules: [...PACKAGE_PRESETS.Lengkap],
    },
    {
      id: 'sch-9',
      name: 'SD Harapan Mulia Semarang',
      npsn: '20328811',
      domain: 'sdharapanmulia.sims.id',
      jenjang: 'SD',
      status: 'Trial',
      paket: 'Standar',
      users: 280,
      storageUsedGb: 0.9,
      storageQuotaGb: 10,
      expiryLabel: '28 Des 2026 (6h)',
      expiryHighlight: true,
      trialDaysLeft: 6,
      trialEndDate: '28 Des 2026',
      adminName: 'Novianti, S.E',
      adminEmail: 'tu@sdharapanmulia.sch.id',
      kopStatus: 'Kop Lengkap',
      lastActivity: '1 jam lalu',
      activityMeta: 'Online',
      activityMetaType: 'success',
      createdAt: '10 Des 2026',
      modules: [...PACKAGE_PRESETS.Standar],
    },
  ])

  const superadmins = ref([
    {
      id: 'sa-1',
      name: 'Drs. Wahyu Hidayat',
      email: 'wahyu@sman1nusantara.sch.id',
      school: 'SMA Negeri 1 Nusantara',
      status: 'Aktif',
      lastLogin: '22 Des 2026, 08:14',
    },
    {
      id: 'sa-2',
      name: 'Rina Kusuma, M.Pd',
      email: 'rina@smpn2yogya.sch.id',
      school: 'SMP Negeri 2 Yogyakarta',
      status: 'Terkunci',
      lastLogin: '21 Des 2026, 16:40',
    },
    {
      id: 'sa-3',
      name: 'Agus Salim, S.Kom',
      email: 'agus@smkbkbandung.sch.id',
      school: 'SMK Bina Karya Bandung',
      status: 'Aktif',
      lastLogin: '20 Des 2026, 11:05',
    },
  ])

  const activityLogs = ref([
    {
      id: 'log-1',
      type: 'info',
      title: 'Provisioning tenant SMA Pelita Nusantara',
      actor: 'Arif Rahman',
      time: '14:12 WIB',
    },
    {
      id: 'log-2',
      type: 'module',
      title: 'Aktifkan modul e-Rapor di SMPN 2 Yogyakarta',
      actor: 'Dimas Pratama',
      time: '11:40 WIB',
    },
    {
      id: 'log-3',
      type: 'security',
      title: 'Reset password Superadmin SMK Telkom',
      actor: 'Arif Rahman',
      time: '09:25 WIB',
    },
  ])

  const securityLogs = ref([
    {
      id: 'sec-1',
      title: 'SMA Negeri 1 Nusantara • Update Kop Surat',
      detail: 'rina.tu@sman1nusantara.sch.id mengunggah logo Pemda & NIP Kepala Sekolah',
      time: '2 mnt lalu',
      severity: 'normal',
    },
    {
      id: 'sec-2',
      title: 'MA Al-Hidayah • Akun Terkunci Otomatis',
      detail: '5x percobaan PIN 6-digit gagal dari IP 118.97.22.14',
      time: '18 mnt lalu',
      severity: 'danger',
    },
    {
      id: 'sec-3',
      title: 'SMA Negeri 2 Harapan • Provisioning Tenant Selesai',
      detail: 'Akun Admin TU & subdomain sman2harapan.sims.id aktif',
      time: '1 jam lalu',
      severity: 'normal',
    },
    {
      id: 'sec-4',
      title: 'SMK Telkom Mandiri • Impor 320 Data Siswa',
      detail: 'tu@smktelkommandiri.sch.id menyelesaikan sinkronisasi NISN',
      time: '3 jam lalu',
      severity: 'normal',
    },
  ])

  const engineerProfile = ref({
    name: 'Arif Rahman',
    initials: 'AR',
    engineerId: 'ENG-001',
    role: 'Platform Ops Lead',
    title: 'Lead Service Engineer',
    environment: 'Production • Service Mode',
    email: 'arif.rahman@sims-service.id',
    phone: '0811-9088-4412',
    region: 'Nasional (142 Sekolah)',
    authority: 'Root Provisioning & Audit',
    status: 'Aktif',
    pinSet: false,
    pin: '',
    photoUrl: '',
  })

  // Summary counters matching reference (142 total baseline + newly created schools)
  const extraCount = computed(() => Math.max(0, schools.value.length - 9))
  const totalSchoolsCount = computed(() => 142 + extraCount.value)
  const activeSchoolsCount = computed(() => 114 + schools.value.slice(9).filter((s) => s.status === 'Aktif').length)
  const trialSchoolsCount = computed(() => 19 + schools.value.slice(9).filter((s) => s.status === 'Trial').length)
  const inactiveSchoolsCount = computed(() => 9 + schools.value.slice(9).filter((s) => s.status === 'Nonaktif').length)
  const lockedAlertCount = computed(() => schools.value.filter((s) => s.status === 'Terkunci' || s.storageUsedGb / s.storageQuotaGb >= 0.9).length + 1)

  function addSchoolWithAdmin(payload) {
    const slug = (payload.name || 'sekolah-baru')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 24)

    const newSchool = {
      id: `sch-${Date.now()}`,
      name: payload.name,
      npsn: payload.npsn,
      domain: `${slug}.sims.id`,
      jenjang: payload.name.toUpperCase().includes('SMK')
        ? 'SMK'
        : payload.name.toUpperCase().includes('SMP')
          ? 'SMP'
          : payload.name.toUpperCase().includes('SD')
            ? 'SD'
            : 'SMA',
      status: 'Aktif',
      paket: 'Standar',
      users: 1,
      storageUsedGb: 0.1,
      storageQuotaGb: 20,
      expiryLabel: '30 Des 2027',
      expiryHighlight: false,
      adminName: payload.adminName,
      adminEmail: payload.adminEmail,
      kopStatus: payload.pemdaLogo || payload.schoolLogo ? 'Kop Lengkap' : 'Belum Upload Kop',
      lastActivity: 'Baru dibuat',
      activityMeta: 'Online',
      activityMetaType: 'success',
      createdAt: '22 Des 2026',
      modules: [...PACKAGE_PRESETS.Standar],
    }

    schools.value.unshift(newSchool)
    superadmins.value.unshift({
      id: `sa-${Date.now()}`,
      name: payload.adminName,
      email: payload.adminEmail,
      school: payload.name,
      status: 'Aktif',
      lastLogin: 'Belum login',
    })

    activityLogs.value.unshift({
      id: `log-${Date.now()}`,
      type: 'info',
      title: `Provisioning tenant ${payload.name}`,
      actor: engineerProfile.value.name,
      time: 'Baru saja',
    })

    securityLogs.value.unshift({
      id: `sec-${Date.now()}`,
      title: `${payload.name} • Provisioning Tenant Selesai`,
      detail: `Akun Admin TU (${payload.adminEmail}) & subdomain ${newSchool.domain} aktif`,
      time: 'Baru saja',
      severity: 'normal',
    })

    return newSchool
  }

  function updateSchoolModules(schoolId, modules, presetName) {
    const target = schools.value.find((s) => s.id === schoolId)
    if (!target) return
    target.modules = [...modules]
    if (presetName) target.paket = presetName
    activityLogs.value.unshift({
      id: `log-${Date.now()}`,
      type: 'module',
      title: `Perbarui paket (${modules.length}/11 modul) di ${target.name}`,
      actor: engineerProfile.value.name,
      time: 'Baru saja',
    })
  }

  function unlockSchool(schoolId) {
    const target = schools.value.find((s) => s.id === schoolId)
    if (!target) return
    target.status = 'Aktif'
    target.activityMeta = 'Dibuka oleh Ops'
    target.activityMetaType = 'success'
    securityLogs.value.unshift({
      id: `sec-${Date.now()}`,
      title: `${target.name} • Kunci Akun Dibuka`,
      detail: `Otorisasi pembukaan kunci oleh ${engineerProfile.value.name}`,
      time: 'Baru saja',
      severity: 'normal',
    })
  }

  function activateOrExtendSchool(schoolId) {
    const target = schools.value.find((s) => s.id === schoolId)
    if (!target) return
    target.status = 'Aktif'
    target.expiryLabel = '30 Des 2027'
    target.expiryHighlight = false
    activityLogs.value.unshift({
      id: `log-${Date.now()}`,
      type: 'info',
      title: `Aktivasi / perpanjangan layanan ${target.name}`,
      actor: engineerProfile.value.name,
      time: 'Baru saja',
    })
  }

  function toggleSuperadminLock(adminId) {
    const admin = superadmins.value.find((a) => a.id === adminId)
    if (!admin) return
    admin.status = admin.status === 'Terkunci' ? 'Aktif' : 'Terkunci'
    activityLogs.value.unshift({
      id: `log-${Date.now()}`,
      type: 'security',
      title: `${admin.status === 'Aktif' ? 'Buka kunci' : 'Nonaktifkan'} Superadmin ${admin.school}`,
      actor: engineerProfile.value.name,
      time: 'Baru saja',
    })
  }

  function resetSuperadminPassword(adminId) {
    const admin = superadmins.value.find((a) => a.id === adminId)
    if (!admin) return
    activityLogs.value.unshift({
      id: `log-${Date.now()}`,
      type: 'security',
      title: `Reset password Superadmin ${admin.school}`,
      actor: engineerProfile.value.name,
      time: 'Baru saja',
    })
  }

  function setSecurityPin(pin) {
    engineerProfile.value.pin = pin
    engineerProfile.value.pinSet = true
  }

  return {
    schools,
    superadmins,
    activityLogs,
    securityLogs,
    engineerProfile,
    totalSchoolsCount,
    activeSchoolsCount,
    trialSchoolsCount,
    inactiveSchoolsCount,
    lockedAlertCount,
    addSchoolWithAdmin,
    updateSchoolModules,
    unlockSchool,
    activateOrExtendSchool,
    toggleSuperadminLock,
    resetSuperadminPassword,
    setSecurityPin,
  }
})
