import { http, buildQuery } from '../http'

export async function getStudentPortal() {
  return await http('/student/portal')
}

export async function getStudentSchedules(params = {}) {
  const query = buildQuery({ limit: 100, ...params })
  return await http(`/schedules${query}`)
}

export async function getStudentAttendances(params = {}) {
  const query = buildQuery({ limit: 100, ...params })
  return await http(`/attendances${query}`)
}

export async function getStudentGrades(params = {}) {
  const query = buildQuery({ limit: 100, ...params })
  return await http(`/grades${query}`)
}

export async function getStudentReportCards(params = {}) {
  const query = buildQuery(params)
  return await http(`/report-cards/my${query}`)
}

export async function getStudentReportCardDetail(id) {
  return await http(`/report-cards/${id}`)
}

export async function getStudentAnnouncements(params = {}) {
  const query = buildQuery({ limit: 50, ...params })
  return await http(`/announcements${query}`)
}
