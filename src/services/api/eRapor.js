import { http } from '../http'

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

export function getReportCards(params = {}) {
  return http(`/report-cards${toQueryString(params)}`)
}

export function getMyReportCards(params = {}) {
  return http(`/report-cards/my${toQueryString(params)}`)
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