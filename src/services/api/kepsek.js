import { http, buildQuery } from '../http'

export async function getPrincipalDashboardSummary(params = {}) {
  const query = buildQuery(params)
  return await http(`/principal/dashboard-summary${query}`)
}

export async function getPrincipalReportCards(params = {}) {
  const query = buildQuery({ limit: 100, ...params })
  return await http(`/report-cards${query}`)
}

export async function getPrincipalReportCardById(id) {
  return await http(`/report-cards/${id}`)
}

export async function getPrincipalReportCardSettings() {
  return await http('/report-cards/settings')
}

export async function updatePrincipalReportCardSettings(payload) {
  return await http('/report-cards/settings', {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export async function getPrincipalTeachers(params = {}) {
  const query = buildQuery({ limit: 100, ...params })
  return await http(`/teachers${query}`)
}

export async function getPrincipalTeacherById(id) {
  return await http(`/teachers/${id}`)
}

export async function getPrincipalJournals(params = {}) {
  const query = buildQuery({ limit: 100, ...params })
  return await http(`/journals${query}`)
}

export async function getPrincipalSchedules(params = {}) {
  const query = buildQuery({ limit: 100, ...params })
  return await http(`/schedules${query}`)
}

export async function getPrincipalAttendances(params = {}) {
  const query = buildQuery({ limit: 100, ...params })
  return await http(`/attendances${query}`)
}

export async function getPrincipalGrades(params = {}) {
  const query = buildQuery({ limit: 100, ...params })
  return await http(`/grades${query}`)
}

export async function getPrincipalAnnouncements(params = {}) {
  const query = buildQuery({ limit: 50, ...params })
  return await http(`/announcements${query}`)
}

export async function createPrincipalAnnouncement(payload) {
  return await http('/announcements', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updatePrincipalAnnouncement(id, payload) {
  return await http(`/announcements/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export async function deletePrincipalAnnouncement(id) {
  return await http(`/announcements/${id}`, {
    method: 'DELETE',
  })
}
