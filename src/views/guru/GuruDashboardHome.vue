<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h3 class="text-headline-md font-display">Dasbor Guru & Wali Kelas</h3>
        <p class="font-body text-body-md text-text-secondary">Jadwal mengajar hari ini dan informasi kelas perwalian.</p>
      </div>
      <button @click="refreshData" class="px-3.5 py-2 rounded-lg border border-border bg-surface text-text-primary font-label text-label-sm hover:bg-surface-subtle cursor-pointer">Muat Ulang</button>
    </header>

    <div v-if="loading" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="i in 4" :key="i" class="bg-surface border border-border rounded-xl p-4 h-28 animate-pulse"></div>
    </div>

    <template v-else>
      <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <article class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-1">
          <span class="text-xs font-medium text-text-secondary">Mata Pelajaran</span>
          <span class="text-3xl font-bold tabular-nums text-primary">{{ subjects.length }} Mapel</span>
        </article>
        <article class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-1">
          <span class="text-xs font-medium text-text-secondary">Jadwal Hari Ini</span>
          <span class="text-3xl font-bold tabular-nums text-success">{{ todaySchedules.length }} Sesi</span>
        </article>
        <article class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-1">
          <span class="text-xs font-medium text-text-secondary">Kelas Diajar</span>
          <span class="text-3xl font-bold tabular-nums text-amber-700">{{ classes.length }} Kelas</span>
        </article>
        <article class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-1">
          <span class="text-xs font-medium text-text-secondary">Pengumuman</span>
          <span class="text-3xl font-bold tabular-nums text-secondary">{{ announcements.length }} Info</span>
        </article>
      </section>

      <div class="bg-surface border border-border rounded-xl p-5 shadow-sm flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <h2 class="font-headline text-title-md text-text-primary">Jadwal Hari Ini ({{ todayDayLabel }})</h2>
          <RouterLink :to="tenantPath('/guru/jadwal')" class="font-label text-label-sm text-primary hover:underline">Jadwal Lengkap →</RouterLink>
        </div>
        <div v-if="todaySchedules.length > 0" class="divide-y divide-border">
          <div v-for="sch in todaySchedules" :key="sch.id" class="py-3 flex items-center justify-between gap-3">
            <div>
              <p class="font-label text-label-md text-text-primary">{{ sch.subject?.name || sch.subjectName || 'Mapel' }} • {{ sch.class?.name || sch.className || 'Kelas' }}</p>
              <p class="font-body text-body-sm text-text-secondary">{{ sch.startTime || '07:00' }} – {{ sch.endTime || '08:30' }}</p>
            </div>
            <RouterLink :to="tenantPath('/guru/absensi')" class="px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label text-label-sm">Absen</RouterLink>
          </div>
        </div>
        <div v-else class="py-10 text-center text-text-secondary bg-surface-subtle rounded-xl border border-dashed border-border flex flex-col items-center gap-2">
          <span class="text-3xl">☕</span>
          <p class="font-label text-label-md text-text-primary">Tidak Ada Jadwal Mengajar Hari Ini</p>
          <RouterLink :to="tenantPath('/guru/jadwal')" class="mt-2 px-3.5 py-1.5 rounded-lg bg-surface border border-border text-text-primary font-label text-label-sm">Cek Jadwal Mingguan</RouterLink>
        </div>
      </div>
    </template>
  </div>
</template>
<script setup>
import { ref, computed, inject } from 'vue'
import { RouterLink } from 'vue-router'
import { tenantPath } from '../../router/tenant'
const ctx = inject('guruContext', { contextLoading: ref(false), subjects: ref([]), classes: ref([]), schedules: ref([]), announcements: ref([]), refreshContext: async () => {} })
const loading = computed(() => ctx.contextLoading.value)
const subjects = computed(() => ctx.subjects.value || [])
const classes = computed(() => ctx.classes.value || [])
const schedules = computed(() => ctx.schedules.value || [])
const announcements = computed(() => ctx.announcements.value || [])
const todayDayLabel = computed(() => new Date().toLocaleDateString('id-ID', { weekday: 'long' }))
const todayDayKey = computed(() => new Date().toLocaleDateString('id-ID', { weekday: 'long' }).toLowerCase())
const todaySchedules = computed(() => {
  const list = schedules.value
  if (!Array.isArray(list)) return []
  return list.filter((s) => (s.day || s.hari || '').toLowerCase().includes(todayDayKey.value))
})
async function refreshData() { await ctx.refreshContext() }
</script>

