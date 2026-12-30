import { http, buildQuery } from '../http'

export async function getAnnouncements(params = {}) {
  const query = buildQuery(params)
  return await http(`/announcements${query}`)
}

export async function getAnnouncementTargets() {
  return await http('/announcements/targets')
}

export async function createAnnouncement(data) {
  return await http('/announcements', { method: 'POST', body: JSON.stringify(data) })
}

export async function updateAnnouncement(id, data) {
  return await http(`/announcements/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

export async function deleteAnnouncement(id) {
  return await http(`/announcements/${id}`, { method: 'DELETE' })
}
