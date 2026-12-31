<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="font-display text-headline-md text-text-primary">Konfigurasi Fitur &amp; Paket</h1>
      <p class="font-body text-body-md text-text-secondary mt-1">
        Atur preset paket dan aktif/nonaktifkan 11 modul layanan untuk setiap sekolah.
      </p>
    </div>

    <!-- School Target & Preset Bar -->
    <div class="bg-surface rounded-xl border border-border p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-end justify-between gap-4">
      <div class="flex-1 max-w-md">
        <label class="block font-label text-label-sm text-text-secondary mb-1.5">Pilih Sekolah Target</label>
        <select
          v-model="selectedSchoolId"
          class="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-body-md font-medium text-text-primary focus:border-primary focus:ring-primary/20"
        >
          <option v-for="school in servisStore.schools" :key="school.id" :value="school.id">
            {{ school.name }} ({{ school.paket }})
          </option>
        </select>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <span class="font-label text-label-sm text-text-secondary mr-1">Preset Paket:</span>
        <button
          v-for="preset in presetOptions"
          :key="preset.name"
          @click="applyPreset(preset.name)"
          type="button"
          class="px-3.5 py-2 rounded-lg font-label text-label-sm border transition-colors cursor-pointer"
          :class="
            activePreset === preset.name
              ? 'border-primary bg-primary-soft text-primary'
              : 'border-border bg-surface text-text-primary hover:bg-surface-subtle'
          "
        >
          {{ preset.label }}
        </button>
      </div>
    </div>

    <!-- Success Alert -->
    <div
      v-if="savedBanner"
      class="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-success-soft text-on-success-soft border border-success/20 text-body-sm font-medium"
    >
      <span>{{ savedBanner }}</span>
      <button @click="savedBanner = ''" type="button">
        <X class="w-4 h-4" />
      </button>
    </div>

    <!-- 2-Column Layout: 11 Modules & Summary -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div class="lg:col-span-8 bg-surface rounded-xl border border-border shadow-sm divide-y divide-border/80">
        <label
          v-for="mod in ALL_MODULES"
          :key="mod.id"
          class="flex items-center justify-between gap-4 px-5 py-4 transition-colors"
          :class="mod.required ? 'cursor-default' : 'cursor-pointer hover:bg-surface-subtle/40'"
        >
          <div class="min-w-0">
            <div class="font-label text-label-md text-text-primary">
              {{ mod.number }}. {{ mod.name }}
            </div>
            <p class="font-body text-body-sm text-text-secondary mt-0.5">{{ mod.desc }}</p>
            <span
              v-if="mod.badge"
              class="inline-block mt-2 px-2.5 py-0.5 rounded-md font-label text-[11px]"
              :class="
                mod.badgeType === 'info'
                  ? 'bg-accent-soft text-on-accent-soft'
                  : 'bg-surface-subtle text-text-secondary'
              "
            >
              {{ mod.badge }}
            </span>
          </div>

          <input
            type="checkbox"
            :checked="selectedModules.includes(mod.id)"
            :disabled="mod.required"
            @change="toggleModule(mod.id)"
            class="w-5 h-5 rounded border-border-strong text-primary focus:ring-primary/30 shrink-0 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
          />
        </label>
      </div>

      <aside class="lg:col-span-4 lg:sticky lg:top-20 bg-surface rounded-xl border border-border p-6 shadow-sm space-y-5">
        <div>
          <h2 class="font-display text-title-lg text-text-primary">Ringkasan Perubahan</h2>
          <p class="font-body text-body-sm text-text-secondary mt-1.5 leading-relaxed">
            Perubahan konfigurasi modul akan langsung diterapkan ke tenant sekolah setelah disimpan.
          </p>
        </div>

        <div class="p-4 rounded-xl bg-surface-subtle/70 border border-border flex items-center justify-between">
          <span class="font-label text-label-md text-text-primary">Modul Aktif</span>
          <span class="font-mono text-title-lg font-bold text-primary tabular-nums">
            {{ selectedModules.length }} / {{ ALL_MODULES.length }}
          </span>
        </div>

        <p class="font-body text-body-sm text-text-secondary">
          {{ summaryText }}
        </p>

        <button
          @click="saveChanges"
          type="button"
          class="w-full px-4 py-3 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm transition-colors cursor-pointer"
        >
          Simpan Perubahan
        </button>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useServisStore, ALL_MODULES, PACKAGE_PRESETS } from '../../stores/servis'
import { X } from 'lucide-vue-next'

const route = useRoute()
const servisStore = useServisStore()

const initialId =
  typeof route.query.schoolId === 'string' && servisStore.schools.some((s) => s.id === route.query.schoolId)
    ? route.query.schoolId
    : servisStore.schools[0]?.id || ''

const selectedSchoolId = ref(initialId)
const selectedModules = ref([])
const savedBanner = ref('')

const presetOptions = [
  { name: 'Dasar', label: 'Dasar (4 Modul)' },
  { name: 'Standar', label: 'Standar (8 Modul)' },
  { name: 'Lengkap', label: 'Lengkap (11 Modul)' },
]

const currentSchool = computed(() => servisStore.schools.find((s) => s.id === selectedSchoolId.value))

watch(
  selectedSchoolId,
  () => {
    if (currentSchool.value) {
      selectedModules.value = [...currentSchool.value.modules]
      savedBanner.value = ''
    }
  },
  { immediate: true }
)

const activePreset = computed(() => {
  const sorted = [...selectedModules.value].sort().join(',')
  for (const [name, list] of Object.entries(PACKAGE_PRESETS)) {
    if ([...list].sort().join(',') === sorted) return name
  }
  return 'Kustom'
})

const summaryText = computed(() => {
  if (activePreset.value === 'Lengkap') return 'Semua modul aktif sesuai preset Lengkap.'
  if (activePreset.value === 'Standar') return '8 modul inti & akademik aktif sesuai preset Standar.'
  if (activePreset.value === 'Dasar') return '4 modul dasar aktif sesuai preset Dasar.'
  return `Konfigurasi kustom dengan ${selectedModules.value.length} modul aktif.`
})

function applyPreset(name) {
  selectedModules.value = [...PACKAGE_PRESETS[name]]
}

function toggleModule(id) {
  const idx = selectedModules.value.indexOf(id)
  if (idx >= 0) {
    selectedModules.value.splice(idx, 1)
  } else {
    selectedModules.value.push(id)
  }
}

function saveChanges() {
  if (!currentSchool.value) return
  const presetLabel = activePreset.value === 'Kustom' ? currentSchool.value.paket : activePreset.value
  servisStore.updateSchoolModules(currentSchool.value.id, selectedModules.value, presetLabel)
  savedBanner.value = `Konfigurasi ${selectedModules.value.length}/11 modul untuk ${currentSchool.value.name} berhasil disimpan.`
}
</script>
