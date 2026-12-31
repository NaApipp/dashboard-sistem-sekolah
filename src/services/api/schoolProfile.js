import { http, getActiveSchoolSlug } from '../http'

const profileCache = new Map()

/**
 * Ambil profil sekolah dari GET /api/v1/{schoolSlug}/school-profile
 * Menggunakan cache in-memory per schoolSlug agar tidak spam request di setiap halaman.
 */
export async function getSchoolProfile({ force = false } = {}) {
  const slug = getActiveSchoolSlug() || 'default'

  if (!force && profileCache.has(slug)) {
    return profileCache.get(slug)
  }

  const promise = http('/school-profile')
    .then((res) => res?.data || res || null)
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
