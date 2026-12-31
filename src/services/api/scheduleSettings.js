import { http } from '../http'

const STORAGE_KEY = 'sims_schedule_settings'

export const DEFAULT_SCHEDULE_SETTINGS = {
  activeDays: ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'],
  slots: [
    { label: 'Jam ke-1', startTime: '07:00', endTime: '07:45', isBreak: false },
    { label: 'Jam ke-2', startTime: '07:45', endTime: '08:30', isBreak: false },
    { label: 'Istirahat 1 (Pagi)', startTime: '08:30', endTime: '09:00', isBreak: true },
    { label: 'Jam ke-3', startTime: '09:00', endTime: '09:45', isBreak: false },
    { label: 'Jam ke-4', startTime: '09:45', endTime: '10:30', isBreak: false },
    { label: 'Jam ke-5', startTime: '10:30', endTime: '11:15', isBreak: false },
    { label: 'Jam ke-6', startTime: '11:15', endTime: '12:00', isBreak: false },
    { label: 'Istirahat 2 (Ishoma)', startTime: '12:00', endTime: '12:30', isBreak: true },
    { label: 'Jam ke-7', startTime: '12:30', endTime: '13:15', isBreak: false },
    { label: 'Jam ke-8', startTime: '13:15', endTime: '14:00', isBreak: false },
  ],
}

export function getLocalScheduleSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...DEFAULT_SCHEDULE_SETTINGS, ...JSON.parse(raw) }
  } catch {}
  return { ...DEFAULT_SCHEDULE_SETTINGS }
}

export function saveLocalScheduleSettings(payload) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {}
}

/**
 * Mengambil pengaturan hari aktif & jam pelajaran/istirahat sekolah.
 * Otomatis memakai GET /schedule-settings saat BE sudah tersedia,
 * dan fallback ke localStorage jika endpoint belum ada (404).
 */
export async function getScheduleSettings() {
  try {
    const res = await http('/schedule-settings')
    const data = res?.data || res
    if (data && (Array.isArray(data.activeDays) || Array.isArray(data.slots))) {
      const normalized = {
        activeDays: Array.isArray(data.activeDays) ? data.activeDays : DEFAULT_SCHEDULE_SETTINGS.activeDays,
        slots: Array.isArray(data.slots) ? data.slots : DEFAULT_SCHEDULE_SETTINGS.slots,
      }
      saveLocalScheduleSettings(normalized)
      return { source: 'api', data: normalized }
    }
  } catch {
    // Endpoint belum tersedia di BE; gunakan cache lokal
  }
  return { source: 'local', data: getLocalScheduleSettings() }
}

/**
 * Menyimpan pengaturan hari aktif & jam pelajaran/istirahat sekolah.
 * Otomatis memanggil PUT /schedule-settings saat BE sudah tersedia,
 * sekaligus menyimpan salinan di localStorage.
 */
export async function updateScheduleSettings(payload) {
  saveLocalScheduleSettings(payload)
  try {
    const res = await http('/schedule-settings', {
      method: 'PUT',
      body: JSON.stringify(payload),
    })
    return { source: 'api', data: res?.data || res || payload }
  } catch {
    return { source: 'local', data: payload }
  }
}
