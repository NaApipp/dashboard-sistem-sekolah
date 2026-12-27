import { getActiveSchoolSlug } from '../services/http'

export function tenantPath(path) {
  const slug = getActiveSchoolSlug()
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `/${slug}${cleanPath}`
}
