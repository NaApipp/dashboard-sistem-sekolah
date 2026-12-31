<template>
  <div class="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
    <img
      v-if="logoUrl && !imgFailed"
      :src="logoUrl"
      :alt="altText"
      class="w-full h-full object-cover bg-white"
      @error="imgFailed = true"
    />
    <slot v-else>
      <GraduationCap class="w-5 h-5" aria-hidden="true" />
    </slot>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { GraduationCap } from 'lucide-vue-next'
import { getSchoolProfile } from '../services/api/schoolProfile'

const props = defineProps({
  schoolName: {
    type: String,
    default: 'Sekolah',
  },
})

const profile = ref(null)
const imgFailed = ref(false)

const logoUrl = computed(() => {
  const p = profile.value
  if (!p) return ''
  return p.fotoProfile || p.logo_sekolah || p.logoPemda || ''
})

const altText = computed(() => `Logo ${profile.value?.schoolName || props.schoolName}`)

onMounted(async () => {
  try {
    const data = await getSchoolProfile()
    if (data) profile.value = data
  } catch {
    // Fallback ke ikon default jika endpoint tidak tersedia / 403
  }
})
</script>
