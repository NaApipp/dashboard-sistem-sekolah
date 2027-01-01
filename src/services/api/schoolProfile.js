import { http, getActiveSchoolSlug } from '../http'

const profileCache = new Map()

/**
 * Update favicon tab browser dengan URL logo atau Base64 yang valid
 */
export function updateFavicon(logoUrl) {
  if (!logoUrl) return

  let resolvedUrl = logoUrl

  // Jika logoUrl adalah string Base64 (data:image/...), gunakan langsung tanpa VITE_API_BASE_URL dan tanpa query timestamp
  if (logoUrl.startsWith('data:')) {
    resolvedUrl = logoUrl
  } else {
    if (logoUrl.startsWith('/')) {
      const baseUrl = (
        import.meta.env.VITE_API_BASE_URL ||
        import.meta.env.VITE_API_URL ||
        'https://api-ternant-v2.vercel.app'
      ).replace(/\/+$/, '')
      resolvedUrl = `${baseUrl}${logoUrl}`
    } else if (!logoUrl.startsWith('http://') && !logoUrl.startsWith('https://')) {
      const baseUrl = (
        import.meta.env.VITE_API_BASE_URL ||
        import.meta.env.VITE_API_URL ||
        'https://api-ternant-v2.vercel.app'
      ).replace(/\/+$/, '')
      resolvedUrl = `${baseUrl}/${logoUrl.replace(/^\/+/, '')}`
    }

    // Tambahkan timestamp query untuk URL server/eksternal agar menghindari cache browser pada favicon
    const separator = resolvedUrl.includes('?') ? '&' : '?'
    resolvedUrl = `${resolvedUrl}${separator}t=${Date.now()}`
  }

  let link = document.querySelector("link[rel~='icon']")
  if (!link) {
    link = document.createElement('link')
    link.rel = 'icon'
    document.head.appendChild(link)
  }
  link.href = resolvedUrl
}

/**
 * Ambil profil sekolah dari GET /api/v1/{schoolSlug}/school-profile
 * Menggunakan cache in-memory dan localStorage, serta mencegah network request jika belum login / di halaman auth.
 */
export async function getSchoolProfile({ force = false } = {}) {
  const slug = getActiveSchoolSlug() || 'default'
  const path = window.location.pathname || ''

  const hasSession =
    Boolean(sessionStorage.getItem(`session:${slug}`)) ||
    Boolean(localStorage.getItem(`sims_auth_${slug}`)) ||
    Boolean(sessionStorage.getItem(`sims_auth_${slug}`))

  // Jangan panggil API jika belum memiliki session token atau sedang di halaman auth/login/tenant-not-found
  if (!hasSession || path.includes('/auth/') || path.includes('/login') || path.includes('/tenant-not-found')) {
    const cached = localStorage.getItem(`sims_school_profile_${slug}`) || localStorage.getItem('sims_school_profile')
    if (cached) {
      try {
        const parsed = JSON.parse(cached)
        if (parsed?.logo_sekolah) {
          updateFavicon(parsed.logo_sekolah)
        }
        return parsed
      } catch {}
    }
    return null
  }

  if (!force && profileCache.has(slug)) {
    return profileCache.get(slug)
  }

  const promise = http('/school-profile')
    .then((res) => {
      const data = res?.data || res || null
      if (data?.logo_sekolah) {
        updateFavicon(data.logo_sekolah)
        try {
          localStorage.setItem(`sims_school_profile_${slug}`, JSON.stringify(data))
          localStorage.setItem('sims_school_profile', JSON.stringify(data))
        } catch {}
      }
      return data
    })
    .catch((err) => {
      // Hapus dari cache jika gagal agar bisa dicoba ulang nanti
      profileCache.delete(slug)
      throw err
    })

  profileCache.set(slug, promise)
  return promise
}

export function clearSchoolProfileCache() {
  profileCache.clear()
}


