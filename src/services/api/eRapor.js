import { http } from '../http'

export const REPORT_MODE_STORAGE_KEY = 'tu_rapor_mode_v1'

export function normalizeReportMode(raw) {
  const value = String(raw || '').trim().toLowerCase()
  if (value === 'promotion' || value === 'kenaikan') return 'promotion'
  if (value === 'semester' || value === 'semesteran') return 'semester'
  return ''
}

export function readCachedReportMode() {
  try {
    return normalizeReportMode(localStorage.getItem(REPORT_MODE_STORAGE_KEY))
  } catch {
    return ''
  }
}

export function writeCachedReportMode(mode) {
  const normalized = normalizeReportMode(mode)
  if (!normalized) return
  try {
    localStorage.setItem(REPORT_MODE_STORAGE_KEY, normalized)
  } catch {
    // ignore storage quota errors
  }
}

function toQueryString(params = {}) {
  const query = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value))
    }
  })
  const qs = query.toString()
  return qs ? `?${qs}` : ''
}

export async function getReportCardMode() {
  // Endpoint /report-cards/mode tidak tersedia di backend (tertangkap oleh /report-cards/:id -> INVALID_OBJECT_ID).
  // Gunakan /report-cards/settings sebagai sumber resmi field raporMode.
  const res = await http('/report-cards/settings')
  const data = res?.data || res || {}
  const mode = normalizeReportMode(data.raporMode || data.reportMode || data.activeReportMode) || 'semester'
  return {
    success: true,
    data: {
      ...data,
      raporMode: mode,
      reportMode: mode,
      activeReportMode: mode,
    },
  }
}

export function sendReportCardModeNotification(payload) {
  return http('/report-cards/mode-notification', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function submitSubjectReportCard(payload) {
  return http('/report-cards/submit-subject', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function getHomeroomSubmissions(params = {}) {
  return http(`/report-cards/homeroom/submissions${toQueryString(params)}`)
}

export function validateHomeroomReportCards(payload) {
  return http('/report-cards/homeroom/validate', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function forwardHomeroomReportCardsToTu(payload) {
  return http('/report-cards/homeroom/forward-to-tu', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function getReportCardSettings() {
  return http('/report-cards/settings')
}

export function updateReportCardSettings(payload) {
  return http('/report-cards/settings', {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function notifyHomeroomReportMode(payload = {}) {
  return http('/report-cards/notify-homeroom', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function getReportCards(params = {}) {
  return http(`/report-cards${toQueryString(params)}`)
}

export function getMyReportCards(params = {}) {
  return http(`/report-cards/my${toQueryString(params)}`)
}

export function getMyReportCardDetail(id) {
  return http(`/report-cards/${id}`)
}

export function getReportCardById(id) {
  return http(`/report-cards/${id}`)
}

export function printReportCard(id, payload = {}) {
  return http(`/report-cards/${id}/print`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function printClassReportCards(classId, payload = {}) {
  return http(`/report-cards/class/${classId}/print`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
