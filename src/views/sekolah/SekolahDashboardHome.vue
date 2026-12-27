<template>
  <div class="space-y-6">
    <div v-if="!auth.hasSecurityPin" class="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <span class="text-2xl">⚠️</span>
        <div>
          <p class="font-label text-label-md text-amber-900">Security PIN Belum Diatur</p>
          <p class="text-body-sm text-amber-700">Demi keamanan akun dan pemulihan sandi, silakan atur Security PIN di menu Profil Anda.</p>
        </div>
      </div>
      <router-link :to="`/${route.params.schoolSlug || 'sma-testing'}/sekolah/profil`" class="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-label text-label-sm shadow-sm hover:bg-amber-700">Atur PIN Sekarang</router-link>
    </div>

    <div class="flex items-center justify-between">
      <h3 class="text-headline-md font-display">Dasbor Admin Sekolah & TU</h3>
      <span class="text-sm px-3 py-1 bg-surface-subtle border border-border rounded-lg text-text-secondary font-mono">Tahun Ajaran: {{ activeTahunAjaran }}</span>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-surface p-6 rounded-xl border border-border">
        <div class="text-body-sm text-text-secondary">Total Siswa</div>
        <div class="text-headline-lg font-bold mt-2">{{ totalStudents }}</div>
      </div>
      <div class="bg-surface p-6 rounded-xl border border-border">
        <div class="text-body-sm text-text-secondary">Total Guru</div>
        <div class="text-headline-lg font-bold mt-2">{{ totalTeachers }}</div>
      </div>
      <div class="bg-surface p-6 rounded-xl border border-border">
        <div class="text-body-sm text-text-secondary">Kelas Aktif</div>
        <div class="text-headline-lg font-bold mt-2">{{ totalClasses }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { getSiswaList } from '../../services/api/siswa'
import { getGuruList } from '../../services/api/guru'
import { getKelasList } from '../../services/api/kelas'
import { getTahunAjaranList } from '../../services/api/tahunAjaran'

const route = useRoute()
const auth = useAuthStore()

const totalStudents = ref('-')
const totalTeachers = ref('-')
const totalClasses = ref('-')
const activeTahunAjaran = ref('-')

onMounted(async () => {
  try {
    const sRes = await getSiswaList({ limit: 1 })
    totalStudents.value = sRes.meta?.total ?? sRes.total ?? '-'
  } catch (e) { totalStudents.value = '-' }

  try {
    const gRes = await getGuruList({ limit: 1 })
    totalTeachers.value = gRes.meta?.total ?? gRes.total ?? '-'
  } catch (e) { totalTeachers.value = '-' }

  try {
    const kRes = await getKelasList({ limit: 1 })
    totalClasses.value = kRes.meta?.total ?? kRes.total ?? '-'
  } catch (e) { totalClasses.value = '-' }

  try {
    const tRes = await getTahunAjaranList({ limit: 10 })
    const items = tRes.data || tRes.items || []
    const active = items.find(i => i.isActive) || items[0]
    if (active) {
      activeTahunAjaran.value = `${active.year} • ${(active.activeSemester || active.semester || '').toUpperCase()}`
    }
  } catch (e) { activeTahunAjaran.value = '-' }
})
</script>
