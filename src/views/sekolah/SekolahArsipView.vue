<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Arsip Dokumen &amp; Alumni</h1>
        <p class="font-body text-body-sm text-text-secondary">
          Rekap terpusat arsip alumni, mutasi siswa, invois/pengeluaran, dan dokumen akademik.
        </p>
      </div>
      <router-link
        :to="tenantPath('/sekolah/kenaikan-kelas')"
        class="inline-flex items-center justify-center px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md"
      >
        Kenaikan &amp; Cetak Kelulusan
      </router-link>
    </div>

    <!-- Ringkasan -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-surface border border-border rounded-xl p-4">
        <p class="text-label-sm text-text-secondary">Arsip Alumni</p>
        <p class="font-headline text-headline-md text-text-primary mt-1">{{ counts.alumni }}</p>
      </div>
      <div class="bg-surface border border-border rounded-xl p-4">
        <p class="text-label-sm text-text-secondary">Arsip Mutasi</p>
        <p class="font-headline text-headline-md text-text-primary mt-1">{{ counts.mutasi }}</p>
      </div>
      <div class="bg-surface border border-border rounded-xl p-4">
        <p class="text-label-sm text-text-secondary">Arsip Invois</p>
        <p class="font-headline text-headline-md text-text-primary mt-1">{{ counts.invois }}</p>
      </div>
      <div class="bg-surface border border-border rounded-xl p-4">
        <p class="text-label-sm text-text-secondary">Arsip Rapor/Leger</p>
        <p class="font-headline text-headline-md text-text-primary mt-1">{{ counts.rapor }}</p>
      </div>
    </div>

    <!-- Filter Kategori & Pencarian -->
    <div class="bg-surface border border-border rounded-xl p-4 flex flex-col md:flex-row gap-3 md:items-center justify-between">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          type="button"
          class="px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer border transition-colors"
          :class="
            activeTab === tab.key
              ? 'bg-primary text-on-primary border-primary'
              : 'bg-surface-subtle text-text-secondary border-border hover:text-text-primary'
          "
          @click="activeTab = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>

      <input
        v-model.trim="keyword"
        type="text"
        placeholder="Cari nomor, nama, tahun, atau keterangan..."
        class="w-full md:w-72 px-3 py-1.5 rounded-md border border-border bg-surface text-body-sm text-text-primary"
      />
    </div>

    <div
      v-if="errorMsg"
      class="bg-error/10 border border-error/30 text-error rounded-xl px-4 py-3 text-body-sm"
    >
      {{ errorMsg }}
    </div>

    <!-- Tabel Arsip -->
    <div class="bg-surface border border-border rounded-xl overflow-x-auto">
      <table class="w-full text-left border-collapse text-body-sm">
        <thead>
          <tr class="border-b border-border bg-surface-subtle text-text-secondary font-label text-label-sm">
            <th class="py-3 px-4">Kategori</th>
            <th class="py-3 px-4">Nomor / Kode</th>
            <th class="py-3 px-4">Judul / Nama</th>
            <th class="py-3 px-4">Tanggal</th>
            <th class="py-3 px-4">Status</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border">
          <tr v-if="loading">
            <td colspan="5" class="py-6 px-4 text-center text-text-secondary">Memuat arsip...</td>
          </tr>
          <tr v-else-if="filteredRows.length === 0">
            <td colspan="5" class="py-6 px-4 text-center text-text-secondary">
              Belum ada data arsip pada kategori ini.
            </td>
          </tr>
          <tr v-for="row in filteredRows" :key="row.id" class="hover:bg-surface-subtle/60">
            <td class="py-3 px-4 font-medium text-text-primary">{{ row.categoryLabel }}</td>
            <td class="py-3 px-4 font-mono text-mono-sm">{{ row.code || '-' }}</td>
            <td class="py-3 px-4 text-text-primary">{{ row.title || '-' }}</td>
            <td class="py-3 px-4 text-text-secondary">{{ row.date || '-' }}</td>
            <td class="py-3 px-4">
              <span class="px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-label-sm">
                {{ row.status || 'Terarsip' }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { tenantPath } from '../../router/tenant'
import { httpList, getActiveSchoolSlug } from '../../services/http'

const tabs = [
  { key: 'all', label: 'Semua' },
  { key: 'alumni', label: 'Alumni' },
  { key: 'mutasi', label: 'Mutasi' },
  { key: 'invois', label: 'Invois' },
  { key: 'absensi', label: 'Absensi' },
  { key: 'rapor', label: 'Rapor & Leger' },
]

const activeTab = ref('all')
const keyword = ref('')
const loading = ref(false)
const errorMsg = ref('')
const rows = ref([])

const counts = computed(() => ({
  alumni: rows.value.filter((r) => r.category === 'alumni').length,
  mutasi: rows.value.filter((r) => r.category === 'mutasi').length,
  invois: rows.value.filter((r) => r.category === 'invois').length,
  absensi: rows.value.filter((r) => r.category === 'absensi').length,
  rapor: rows.value.filter((r) => r.category === 'rapor').length,
}))

const filteredRows = computed(() => {
  const q = keyword.value.toLowerCase()
  return rows.value.filter((r) => {
    const matchTab = activeTab.value === 'all' || r.category === activeTab.value
    const matchQ =
      !q ||
      String(r.code || '').toLowerCase().includes(q) ||
      String(r.title || '').toLowerCase().includes(q) ||
      String(r.categoryLabel || '').toLowerCase().includes(q)
    return matchTab && matchQ
  })
})

const toList = (res) => (Array.isArray(res) ? res : res?.data || [])

async function loadArchives() {
  loading.value = true
  errorMsg.value = ''

  const [alumniRes, mutasiRes, invoisRes, absensiRes] = await Promise.allSettled([
    httpList('/students', { page: 1, limit: 100, status: 'graduated' }),
    httpList('/student-mutations', { page: 1, limit: 100 }),
    httpList('/invoices', { page: 1, limit: 100 }),
    httpList('/attendances', { page: 1, limit: 100 }),
  ])

  const combined = []

  if (alumniRes.status === 'fulfilled') {
    for (const s of toList(alumniRes.value)) {
      combined.push({
        id: `alumni-${s.id}`,
        category: 'alumni',
        categoryLabel: 'Alumni',
        code: s.nisn || s.nis || '-',
        title: s.name || s.fullName || 'Alumni',
        date: (s.graduationDate || s.updatedAt || '').slice(0, 10),
        status: s.ijazahNumber ? 'Ijazah Tercatat' : 'Lulus',
      })
    }
  }

  if (mutasiRes.status === 'fulfilled') {
    for (const m of toList(mutasiRes.value)) {
      combined.push({
        id: `mutasi-${m.id}`,
        category: 'mutasi',
        categoryLabel: 'Mutasi',
        code: m.documentNumber || m.code || '-',
        title: m.studentName || m.title || 'Mutasi Siswa',
        date: (m.mutationDate || m.createdAt || '').slice(0, 10),
        status: m.status || 'Terarsip',
      })
    }
  }

  if (invoisRes.status === 'fulfilled') {
    for (const inv of toList(invoisRes.value)) {
      combined.push({
        id: `invois-${inv.id}`,
        category: 'invois',
        categoryLabel: 'Invois',
        code: inv.invoiceNumber || inv.number || '-',
        title: inv.description || inv.title || 'Invois Sekolah',
        date: (inv.issuedDate || inv.createdAt || '').slice(0, 10),
        status: inv.status || 'Terarsip',
      })
    }
  }

  if (absensiRes.status === 'fulfilled') {
    const byDate = new Map()
    for (const a of toList(absensiRes.value)) {
      const date = String(a.date || '').slice(0, 10)
      if (!date) continue
      if (!byDate.has(date)) byDate.set(date, { hadir: 0, sakit: 0, izin: 0, alpa: 0, total: 0 })
      const stat = byDate.get(date)
      stat.total++
      if (a.status === 'hadir') stat.hadir++
      else if (a.status === 'sakit') stat.sakit++
      else if (a.status === 'izin') stat.izin++
      else if (a.status === 'alpa') stat.alpa++
    }
    for (const [date, stat] of [...byDate.entries()].sort((a, b) => b[0].localeCompare(a[0]))) {
      combined.push({
        id: `absensi-auto-${date}`,
        category: 'absensi',
        categoryLabel: 'Absensi',
        code: `ABS-${date}`,
        title: `Rekap Absensi ${date} (${stat.hadir}/${stat.total} Hadir, ${stat.alpa} Alpa)`,
        date,
        status: 'Otomatis',
      })
    }
  }

  try {
    const slug = getActiveSchoolSlug()
    const savedAbsensi = JSON.parse(localStorage.getItem(`sims_archive_absensi_${slug}`) || '[]')
    if (Array.isArray(savedAbsensi)) {
      const existingIds = new Set(combined.map((r) => r.code))
      combined.push(...savedAbsensi.filter((e) => !existingIds.has(e.code)))
    }
  } catch {}

  const allFailed = [alumniRes, mutasiRes, invoisRes, absensiRes].every((r) => r.status === 'rejected')
  if (allFailed) {
    errorMsg.value = 'Gagal memuat data arsip dari server. Periksa sesi login atau endpoint API.'
  }

  rows.value = combined
  loading.value = false
}

onMounted(loadArchives)
</script>