<template>
  <router-view />
</template>
<script setup>
import { onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getSchoolProfile, updateFavicon } from './services/api/schoolProfile'

const route = useRoute()

const checkAndApplyFavicon = async () => {
  const path = route.path || ''
  const slug = route.params.schoolSlug || localStorage.getItem('sims_current_slug')

  // Jika berada di halaman auth, login, atau tenant-not-found, jangan panggil API school-profile yang butuh auth
  if (path.includes('/auth/') || path.includes('/login') || path.includes('/tenant-not-found')) {
    if (slug) {
      const cached = localStorage.getItem(`sims_school_profile_${slug}`) || localStorage.getItem('sims_school_profile')
      if (cached) {
        try {
          const parsed = JSON.parse(cached)
          if (parsed?.logo_sekolah) {
            updateFavicon(parsed.logo_sekolah)
          }
        } catch {}
      }
    }
    return
  }

  try {
    const profile = await getSchoolProfile()
    if (profile?.logo_sekolah) {
      updateFavicon(profile.logo_sekolah)
    }
  } catch {
    if (slug) {
      const cached = localStorage.getItem(`sims_school_profile_${slug}`) || localStorage.getItem('sims_school_profile')
      if (cached) {
        try {
          const parsed = JSON.parse(cached)
          if (parsed?.logo_sekolah) {
            updateFavicon(parsed.logo_sekolah)
          }
        } catch {}
      }
    }
  }
}

onMounted(() => {
  checkAndApplyFavicon()
})

watch(() => route.path, () => {
  checkAndApplyFavicon()
})
</script>


