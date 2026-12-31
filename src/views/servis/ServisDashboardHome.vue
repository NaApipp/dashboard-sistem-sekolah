<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
      <div>
        <h1 class="font-display text-headline-md text-text-primary">Ringkasan Operasional SIMS</h1>
        <p class="font-body text-body-md text-text-secondary mt-1">
          Pantau status tenant sekolah, masa trial mendekati habis, dan aktivitas tim teknis.
        </p>
      </div>
      <span class="font-mono text-mono-sm text-text-secondary shrink-0">
        Pembaruan: 22 Des 2026 • 14:45 WIB
      </span>
    </div>

    <!-- 4 KPI Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col justify-between gap-4">
        <div class="flex items-start justify-between gap-3">
          <span class="font-body text-body-sm text-text-secondary font-medium">Total Sekolah</span>
          <div class="w-9 h-9 rounded-lg bg-primary-soft text-primary flex items-center justify-center shrink-0">
            <Building2 class="w-4 h-4" />
          </div>
        </div>
        <div class="font-display text-[36px] leading-none font-bold text-text-primary tabular-nums">
          {{ servisStore.totalSchoolsCount }}
        </div>
        <div class="flex items-center gap-2 text-body-sm">
          <span class="px-2 py-0.5 rounded-md bg-primary-soft text-on-primary-soft font-label text-label-sm">
            +12 bulan ini
          </span>
          <span class="text-text-secondary">Semua jenjang</span>
        </div>
      </div>

      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col justify-between gap-4">
        <div class="flex items-start justify-between gap-3">
          <span class="font-body text-body-sm text-text-secondary font-medium">Sekolah Aktif</span>
          <div class="w-9 h-9 rounded-lg bg-success-soft text-success flex items-center justify-center shrink-0">
            <CheckCircle2 class="w-4 h-4" />
          </div>
        </div>
        <div class="font-display text-[36px] leading-none font-bold text-text-primary tabular-nums">
          {{ servisStore.activeSchoolsCount }}
        </div>
        <div class="flex items-center gap-2 text-body-sm">
          <span class="px-2 py-0.5 rounded-md bg-success-soft text-on-success-soft font-label text-label-sm tabular-nums">
            {{ activePercent }}%
          </span>
          <span class="text-text-secondary">Langganan aktif</span>
        </div>
      </div>

      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col justify-between gap-4">
        <div class="flex items-start justify-between gap-3">
          <span class="font-body text-body-sm text-text-secondary font-medium">Sekolah Trial</span>
          <div class="w-9 h-9 rounded-lg bg-warning-soft text-warning flex items-center justify-center shrink-0">
            <Clock class="w-4 h-4" />
          </div>
        </div>
        <div class="font-display text-[36px] leading-none font-bold text-text-primary tabular-nums">
          {{ servisStore.trialSchoolsCount }}
        </div>
        <div class="flex items-center gap-2 text-body-sm">
          <span class="px-2 py-0.5 rounded-md bg-warning-soft text-on-warning-soft font-label text-label-sm">
            4 berakhir &lt;7h
          </span>
          <span class="text-text-secondary">Evaluasi 14 hari</span>
        </div>
      </div>

      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col justify-between gap-4">
        <div class="flex items-start justify-between gap-3">
          <span class="font-body text-body-sm text-text-secondary font-medium">Sekolah Nonaktif</span>
          <div class="w-9 h-9 rounded-lg bg-surface-subtle text-text-secondary flex items-center justify-center shrink-0">
            <PauseCircle class="w-4 h-4" />
          </div>
        </div>
        <div class="font-display text-[36px] leading-none font-bold text-text-primary tabular-nums">
          {{ servisStore.inactiveSchoolsCount }}
        </div>
        <div class="flex items-center gap-2 text-body-sm">
          <span class="px-2 py-0.5 rounded-md bg-surface-subtle text-text-secondary font-label text-label-sm tabular-nums">
            {{ inactivePercent }}%
          </span>
          <span class="text-text-secondary">Arsip / Jeda</span>
        </div>
      </div>
    </div>

    <!-- Middle Grid: Monthly Onboarding Chart & Trial Expiring -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 bg-surface rounded-xl border border-border p-6 shadow-sm flex flex-col justify-between">
        <div class="flex items-start justify-between gap-4 mb-6">
          <div>
            <h2 class="font-display text-title-lg text-text-primary">Sekolah Baru per Bulan</h2>
            <p class="font-body text-body-sm text-text-secondary mt-0.5">
              Pertumbuhan onboarding tenant SIMS (Jul – Des 2026)
            </p>
          </div>
          <span class="px-2.5 py-1 rounded-md bg-accent-soft text-on-accent-soft font-label text-label-sm shrink-0">
            +24% YoY
          </span>
        </div>

        <div class="relative pt-6">
          <div class="grid grid-cols-6 gap-3 sm:gap-5 items-end h-52 border-b border-border pb-3">
            <div
              v-for="bar in monthlyGrowth"
              :key="bar.month"
              class="flex flex-col items-center justify-end h-full group"
            >
              <span
                class="font-mono text-mono-sm mb-2 tabular-nums"
                :class="bar.highlight ? 'text-primary font-semibold' : 'text-text-secondary'"
              >
                {{ bar.count }}
              </span>
              <div
                class="w-9 sm:w-11 rounded-t-lg transition-all duration-200"
                :class="bar.highlight ? 'bg-gradient-to-b from-accent to-primary shadow-sm' : 'bg-primary/85 group-hover:bg-primary'"
                :style="{ height: `${Math.round((bar.count / 20) * 100)}%` }"
              ></div>
            </div>
          </div>
          <div class="grid grid-cols-6 gap-3 sm:gap-5 pt-2.5 text-center">
            <span
              v-for="bar in monthlyGrowth"
              :key="bar.month"
              class="font-label text-label-sm"
              :class="bar.highlight ? 'text-text-primary font-semibold' : 'text-text-secondary'"
            >
              {{ bar.month }}
            </span>
          </div>
        </div>
      </div>

      <div class="lg:col-span-5 bg-surface rounded-xl border border-border p-6 shadow-sm flex flex-col">
        <div class="flex items-center justify-between gap-3 mb-4">
          <h2 class="font-display text-title-lg text-text-primary">Trial Berakhir dalam 7 Hari</h2>
          <span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm shrink-0">
            {{ expiringTrials.length }} Sekolah
          </span>
        </div>

        <div class="space-y-3 flex-1">
          <router-link
            v-for="school in expiringTrials"
            :key="school.id"
            to="/super-service/sekolah"
            class="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-subtle/60 hover:bg-surface-subtle border border-border/70 transition-colors"
          >
            <div class="min-w-0">
              <div class="font-label text-label-lg text-text-primary truncate">{{ school.name }}</div>
              <div class="font-body text-body-sm text-text-secondary mt-0.5 truncate">
                Paket {{ school.paket }} • Berakhir {{ school.trialEndDate }}
              </div>
            </div>
            <span
              class="px-2.5 py-1 rounded-full font-label text-label-sm shrink-0"
              :class="school.trialDaysLeft <= 3 ? 'bg-warning-soft text-on-warning-soft' : 'bg-accent-soft text-on-accent-soft'"
            >
              {{ school.trialDaysLeft }} hari
            </span>
          </router-link>
        </div>
      </div>
    </div>

    <!-- Bottom Grid: 5 Latest Schools & Recent Service Activities -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 bg-surface rounded-xl border border-border p-6 shadow-sm">
        <div class="flex items-center justify-between gap-3 mb-4">
          <h2 class="font-display text-title-lg text-text-primary">Lima Sekolah Terbaru</h2>
          <router-link to="/super-service/sekolah" class="font-label text-label-md text-primary hover:underline">
            Lihat Semua
          </router-link>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-border text-text-secondary font-label text-label-sm">
                <th class="py-2.5 pr-4 font-medium">Admin &amp; Sekolah</th>
                <th class="py-2.5 px-3 font-medium">Jenjang</th>
                <th class="py-2.5 px-3 font-medium">Tanggal</th>
                <th class="py-2.5 pl-3 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border/70">
              <tr v-for="school in latestFiveSchools" :key="school.id" class="hover:bg-surface-subtle/40 transition-colors">
                <td class="py-3 pr-4">
                  <div class="font-label text-label-md text-text-primary">{{ school.adminName }}</div>
                  <div class="font-body text-body-sm text-text-secondary">{{ school.name }}</div>
                </td>
                <td class="py-3 px-3 font-body text-body-sm text-text-primary">{{ school.jenjang }}</td>
                <td class="py-3 px-3 font-body text-body-sm text-text-secondary whitespace-nowrap">{{ school.createdAt }}</td>
                <td class="py-3 pl-3 text-right">
                  <span
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm"
                    :class="statusBadgeClass(school.status)"
                  >
                    {{ school.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="lg:col-span-5 bg-surface rounded-xl border border-border p-6 shadow-sm">
        <h2 class="font-display text-title-lg text-text-primary mb-4">Aktivitas Servis Terakhir</h2>
        <div class="space-y-3">
          <div
            v-for="log in servisStore.activityLogs.slice(0, 4)"
            :key="log.id"
            class="flex items-start gap-3 p-3.5 rounded-xl bg-surface-subtle/60 border border-border/70"
          >
            <div
              class="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5"
              :class="logIconStyle(log.type)"
            >
              <PlusCircle v-if="log.type === 'info'" class="w-4 h-4" />
              <SlidersHorizontal v-else-if="log.type === 'module'" class="w-4 h-4" />
              <KeyRound v-else class="w-4 h-4" />
            </div>
            <div class="min-w-0 flex-1">
              <div class="font-label text-label-md text-text-primary leading-snug">{{ log.title }}</div>
              <div class="font-body text-body-sm text-text-secondary mt-0.5">
                {{ log.actor }} • {{ log.time }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useServisStore } from '../../stores/servis'
import {
  Building2,
  CheckCircle2,
  Clock,
  PauseCircle,
  PlusCircle,
  SlidersHorizontal,
  KeyRound,
} from 'lucide-vue-next'

const servisStore = useServisStore()

const activePercent = computed(() =>
  ((servisStore.activeSchoolsCount / servisStore.totalSchoolsCount) * 100).toFixed(1).replace('.', ',')
)
const inactivePercent = computed(() =>
  ((servisStore.inactiveSchoolsCount / servisStore.totalSchoolsCount) * 100).toFixed(1).replace('.', ',')
)

const monthlyGrowth = [
  { month: 'Jul', count: 8, highlight: false },
  { month: 'Agu', count: 11, highlight: false },
  { month: 'Sep', count: 14, highlight: false },
  { month: 'Okt', count: 10, highlight: false },
  { month: 'Nov', count: 16, highlight: false },
  { month: 'Des', count: 18, highlight: true },
]

const expiringTrials = computed(() =>
  servisStore.schools
    .filter((s) => s.status === 'Trial' && s.trialDaysLeft)
    .sort((a, b) => a.trialDaysLeft - b.trialDaysLeft)
    .slice(0, 4)
)

const latestFiveSchools = computed(() => servisStore.schools.slice(0, 5))

function statusBadgeClass(status) {
  if (status === 'Aktif') return 'bg-success-soft text-on-success-soft'
  if (status === 'Trial') return 'bg-warning-soft text-on-warning-soft'
  if (status === 'Terkunci') return 'bg-error/10 text-error'
  return 'bg-surface-subtle text-text-secondary'
}

function logIconStyle(type) {
  if (type === 'info') return 'bg-primary-soft text-primary'
  if (type === 'module') return 'bg-accent-soft text-on-accent-soft'
  return 'bg-warning-soft text-warning'
}
</script>
