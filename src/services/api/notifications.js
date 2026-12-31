import { http, buildQuery } from '../http'

export async function getNotifications(params = {}) {
  const query = buildQuery(params)
  return await http(`/notifications${query}`)
}

export async function getUnreadNotificationCount() {
  return await http('/notifications/unread-count')
}

export async function markAllNotificationsRead() {
  return await http('/notifications/read-all', { method: 'PATCH' })
}

export async function markNotificationRead(id) {
  return await http(`/notifications/${id}/read`, { method: 'PATCH' })
}
