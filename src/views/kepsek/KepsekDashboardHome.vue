<template>
  <div class="space-y-6">
    <div v-if="!auth.hasSecurityPin" class="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <span class="text-2xl">⚠️</span>
        <div>
          <p class="font-label text-label-md text-amber-900">Security PIN Belum Diatur</p>
          <p class="text-body-sm text-amber-700">Demi keamanan akun dan pemulihan sandi, silakan atur Security PIN Anda.</p>
        </div>
      </div>
      <button @click="showModal = true" class="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-label text-label-sm shadow-sm hover:bg-amber-700">Atur PIN Sekarang</button>
    </div>

    <!-- Modal Atur PIN -->
    <div v-if="showModal" class="fixed inset-0 z-50 bg-secondary/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="bg-surface rounded-xl border border-border p-6 max-w-lg w-full shadow-xl space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-title-md font-headline">Atur Security PIN</h2>
          <button @click="showModal = false" class="text-text-secondary hover:text-text-primary text-xl">✕</button>
        </div>
        <SecurityPinForm />
      </div>
    </div>

    <div class="flex items-center justify-between">
      <h3 class="text-headline-md font-display">Ringkasan Eksekutif Kepala Sekolah</h3>
      <span class="text-sm px-3 py-1 bg-surface-subtle border border-border rounded-lg text-text-secondary font-mono">Tahun Ajaran: {{ activeTahunAjaran }}</span>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-surface p-6 rounded-xl border border-border">
        <div class="text-body-sm text-text-secondary">Kehadiran Siswa Hari Ini</div>
        <div class="text-headline-lg font-bold text-success mt-2">{{ attendanceSummary }}</div>
      </div>
      <div class="bg-surface p-6 rounded-xl border border-border">
        <div class="text-body-sm text-text-secondary">Jumlah Jurnal</div>
        <div class="text-headline-lg font-bold text-primary mt-2">{{ totalJournals }}</div>
      </div>
      <div class="bg-surface p-6 rounded-xl border border-border">
        <div class="text-body-sm text-text-secondary">Total Pengumuman</div>
        <div class="text-headline-lg font-bold mt-2">{{ totalAnnouncements }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getPrincipalDashboardSummary } from '../../services/api/kepsek'
import { useAuthStore } from '../../stores/auth'
import SecurityPinForm from '../../components/SecurityPinForm.vue'

const auth = useAuthStore()
const showModal = ref(false)

const attendanceSummary = ref('-')
const totalJournals = ref('-')
const totalAnnouncements = ref('-')
const activeTahunAjaran = ref('-')

onMounted(async () => {
  try {
    const res = await getPrincipalDashboardSummary()
    const summary = res.data || res
    if (summary) {
      if (summary.attendanceSummary !== undefined) attendanceSummary.value = summary.attendanceSummary
      if (summary.totalJournals !== undefined) totalJournals.value = summary.totalJournals
      if (summary.announcements) totalAnnouncements.value = summary.announcements.length
      if (summary.academicYear) activeTahunAjaran.value = summary.academicYear.year || '-'
    }
  } catch (e) {
    console.error('Gagal memuat ringkasan kepsek', e)
  }
})
</script>