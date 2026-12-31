import { http, buildQuery } from '../http'

const extractList = (res) => {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.items)) return res.items
  return []
}

export async function getAlumniList(params = {}) {
  try {
    const query = buildQuery({
      page: params.page || 1,
      limit: params.limit || 20,
      ...(params.graduationYear ? { graduationYear: params.graduationYear } : {}),
      ...(params.academicYearId ? { academicYearId: params.academicYearId } : {}),
      ...(params.classId ? { classId: params.classId } : {}),
      ...(params.search ? { search: params.search } : {}),
    })
    const res = await http(`/alumni${query}`)
    return {
      apiReady: true,
      data: extractList(res),
      meta: res?.meta || { page: 1, limit: 20, total: extractList(res).length },
    }
  } catch (err) {
    if (err?.status === 404 || err?.response?.status === 404) {
      return {
        apiReady: false,
        data: [],
        meta: { page: 1, limit: 20, total: 0 },
      }
    }
    throw err
  }
}

export async function updateAlumniMetadata(studentId, payload) {
  return await http(`/alumni/${studentId}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export async function printAlumniCertificate(studentId, payload = { type: 'ijazah' }) {
  return await http(`/alumni/${studentId}/print`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}