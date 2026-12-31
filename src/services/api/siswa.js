import { http, buildQuery } from '../http'

function normalizeBirthCode(val) {
  const digits = String(val || '').replace(/\D/g, '')
  if (digits.length === 6) return digits
  if (digits.length === 8) {
    return `${digits.slice(0, 4)}${digits.slice(6, 8)}`
  }
  return ''
}

function sanitizeStudentPayload(data = {}, isCreate = false) {
  const {
    classId,
    class_id,
    kelasId,
    kelas,
    homeroomTeacher,
    ...rest
  } = data

  const payload = { ...rest }

  if (payload.tanggal_lahir !== undefined && payload.tanggal_lahir !== null && payload.tanggal_lahir !== '') {
    const normalized = normalizeBirthCode(payload.tanggal_lahir)
    if (normalized) {
      payload.tanggal_lahir = normalized
    }
  } else if (!isCreate) {
    delete payload.tanggal_lahir
  }

  return payload
}

export async function getSiswaList(params = {}) {
  const query = buildQuery(params)
  return await http(`/students${query}`)
}

export async function getSiswaDetail(id) {
  return await http(`/students/${id}`)
}

export async function createSiswa(data) {
  const payload = sanitizeStudentPayload(data, true)
  return await http('/students', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateSiswa(id, data) {
  const payload = sanitizeStudentPayload(data, false)
  return await http(`/students/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export async function deleteSiswa(id) {
  return await http(`/students/${id}`, { method: 'DELETE' })
}

export async function uploadStudentPhoto(id, file, method = 'POST') {
  const formData = new FormData()
  formData.append('pasFoto', file)
  return await http(`/students/${id}/photo`, {
    method,
    body: formData,
  })
}

export async function replaceStudentPhoto(id, file) {
  return await uploadStudentPhoto(id, file, 'PUT')
}

export async function patchStudentPhoto(id, file) {
  return await uploadStudentPhoto(id, file, 'PATCH')
}