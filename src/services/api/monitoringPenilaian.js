import { http } from '../http'
import { getReportCards, notifyHomeroomReportMode } from './eRapor'

const extractList = (res) => {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.items)) return res.items
  return []
}

/**
 * Ambil data monitoring dikelompokkan per Kelas (Rombel) -> Mapel.
 * Menggunakan endpoint backend baru jika tersedia, atau fallback dari classes/teachers/schedules/report-cards.
 */
export async function fetchMonitoringPenilaian({ academicYearId = '', semester = '' } = {}) {
  const query = new URLSearchParams()
  if (academicYearId) query.set('academicYearId', academicYearId)
  if (semester) query.set('semester', semester)
  const qs = query.toString() ? `?${query.toString()}` : ''

  // Endpoint utama (untuk BE yang dibuatkan berdasarkan kontrak .md)
  const dedicated = await http(`/monitoring/penilaian${qs}`).catch(() => null)
  if (dedicated?.success && Array.isArray(dedicated.data?.classes)) {
    return {
      classes: dedicated.data.classes,
      summary: dedicated.data.summary || null,
      deadline: dedicated.data.deadline || null,
    }
  }

  // Fallback aman (tanpa memanggil endpoint yang 404 / VALIDATION_ERROR)
  const [classesRes, teachersRes, schedulesRes, cardsRes] = await Promise.all([
    http('/classes?limit=100').catch(() => null),
    http('/teachers?limit=100').catch(() => null),
    http(`/schedules${qs}`).catch(() => http('/schedules?limit=100').catch(() => null)),
    getReportCards({ limit: 100 }).catch(() => null),
  ])

  const classes = extractList(classesRes)
  const teachers = extractList(teachersRes)
  const schedules = extractList(schedulesRes)
  const cards = extractList(cardsRes)

  const teacherMap = new Map()
  teachers.forEach((t) => {
    const id = String(t.id || t._id || '')
    if (id) teacherMap.set(id, t)
  })

  const classMap = new Map()
  classes.forEach((c) => {
    const id = String(c.id || c._id || '')
    if (id) classMap.set(id, c)
  })

  // Kelompokkan skor siswa per (classId + subjectKey) dari report-cards
  const scoresByKey = new Map()
  cards.forEach((card) => {
    const classId = String(card.class?.id || card.classId || '')
    const studentName = card.student?.name || '-'
    const nisn = card.student?.nisn || '-'
    const subjects = Array.isArray(card.subjects) ? card.subjects : []

    subjects.forEach((sub) => {
      const subjectId = String(sub.subjectId || '')
      const subjectCode = String(sub.subjectCode || '')
      const subjectName = String(sub.subjectName || sub.name || '')
      const keys = [
        subjectId ? `${classId}__id:${subjectId}` : '',
        subjectCode ? `${classId}__code:${subjectCode}` : '',
        subjectName ? `${classId}__name:${subjectName.toLowerCase()}` : '',
      ].filter(Boolean)

      const entry = {
        studentId: card.student?.id || card.studentId || `${nisn}-${studentName}`,
        nisn,
        studentName,
        cardStatus: card.status || '-',
        formatif: sub.formativeScore ?? sub.tugas ?? '-',
        sumatif: sub.summativeScore ?? sub.uts ?? '-',
        uas: sub.examScore ?? sub.uas ?? '-',
        finalScore: sub.finalScore ?? sub.score ?? '-',
        description: sub.description || sub.capaianKompetensi || '-',
        progress: sub.progress ?? (sub.finalScore != null ? 100 : 0),
      }

      keys.forEach((k) => {
        if (!scoresByKey.has(k)) scoresByKey.set(k, [])
        scoresByKey.get(k).push(entry)
      })
    })
  })

  // Kelompokkan per Kelas -> daftar Mapel
  const groupedClasses = new Map()

  const sourceRows = schedules.length > 0 ? schedules : cards
  sourceRows.forEach((row, idx) => {
    const classId = String(row.class?.id || row.classId || '')
    if (!classId) return

    const cls = classMap.get(classId) || row.class || {}
    const teacherId = String(row.teacher?.id || row.teacherId || cls.homeroomTeacherId || '')
    const teacher = teacherMap.get(teacherId) || row.teacher || {}

    const subjectId = String(row.subject?.id || row.subjectId || '')
    const subjectCode = String(row.subject?.code || row.subjectCode || '')
    const subjectName =
      row.subject?.name ||
      row.subjectName ||
      row.subjects?.[0]?.subjectName ||
      'Mata Pelajaran'

    const matchedScores =
      scoresByKey.get(`${classId}__id:${subjectId}`) ||
      scoresByKey.get(`${classId}__code:${subjectCode}`) ||
      scoresByKey.get(`${classId}__name:${subjectName.toLowerCase()}`) ||
      []

    const firstMatch = matchedScores[0]
    const rawProgress =
      row.progress ??
      row.completionPercentage ??
      firstMatch?.progress ??
      (matchedScores.length > 0
        ? Math.round(
            (matchedScores.filter((s) => s.finalScore !== '-' && s.finalScore !== null).length /
              matchedScores.length) *
              100
          )
        : 0)

    const progress = Math.max(0, Math.min(100, Number(rawProgress) || 0))
    const isFinal =
      ['final', 'validated', 'forwarded_to_tu', 'published'].includes(
        String(row.status || firstMatch?.cardStatus || '').toLowerCase()
      ) || progress >= 100

    if (!groupedClasses.has(classId)) {
      const homeroomTeacher = teacherMap.get(String(cls.homeroomTeacherId || '')) || cls.homeroomTeacher || {}
      groupedClasses.set(classId, {
        classId,
        className: cls.name || row.className || '-',
        grade: cls.grade || '',
        major: cls.major || '',
        homeroomTeacherName: homeroomTeacher.name || '-',
        subjects: [],
      })
    }

    const group = groupedClasses.get(classId)
    // Hindari duplikasi mapel yang sama di kelas yang sama (misal dari jadwal >1 hari/minggu)
    const exists = group.subjects.some(
      (s) =>
        (subjectId && s.subjectId === subjectId) ||
        s.subjectName.toLowerCase() === subjectName.toLowerCase()
    )

    if (!exists) {
      group.subjects.push({
        id: String(row.id || row._id || `${classId}-${subjectName}-${idx}`),
        scheduleId: String(row.id || row._id || ''),
        classId,
        className: group.className,
        subjectId,
        subjectName,
        teacherId,
        teacherUserId: String(teacher.userId || row.teacher?.userId || ''),
        teacherName: teacher.name || row.teacherName || '-',
        progress,
        status: isFinal ? 'Final' : 'Draf',
        studentScores: matchedScores,
      })
    }
  })

  return {
    classes: Array.from(groupedClasses.values()).sort((a, b) =>
      a.className.localeCompare(b.className, 'id')
    ),
    summary: null,
    deadline: null,
  }
}

/**
 * Ambil rincian nilai siswa untuk 1 mapel di 1 kelas.
 * Memanggil endpoint baru BE jika sudah dibuat, jika belum fallback ke data lokal dari report-cards.
 */
export async function fetchSubjectScoresDetail({ classId, subjectId, academicYearId = '', semester = '', fallbackRows = [] }) {
  if (!classId || !subjectId) return fallbackRows

  const query = new URLSearchParams()
  if (academicYearId) query.set('academicYearId', academicYearId)
  if (semester) query.set('semester', semester)
  const qs = query.toString() ? `?${query.toString()}` : ''

  const res = await http(
    `/monitoring/penilaian/classes/${encodeURIComponent(classId)}/subjects/${encodeURIComponent(subjectId)}/scores${qs}`
  ).catch(() => null)

  const list = extractList(res)
  if (list.length > 0) {
    return list.map((item, idx) => ({
      studentId: item.studentId || item.student?.id || idx,
      nisn: item.nisn || item.student?.nisn || '-',
      studentName: item.studentName || item.student?.name || '-',
      formatif: item.formativeScore ?? item.formatif ?? '-',
      sumatif: item.summativeScore ?? item.sumatif ?? '-',
      uas: item.examScore ?? item.uas ?? '-',
      finalScore: item.finalScore ?? '-',
      description: item.description || item.capaianKompetensi || '-',
    }))
  }

  return fallbackRows
}

/**
 * Kirim pengingat ke guru mapel & wali kelas.
 * Memanggil endpoint baru POST /monitoring/penilaian/reminders jika sudah tersedia,
 * lalu fallback ke notify-homeroom yang sudah aktif.
 */
export async function sendAssessmentReminder({
  classIds = [],
  teacherIds = [],
  teacherUserIds = [],
  academicYearId = '',
  semester = '',
  message = '',
}) {
  const reminderPayload = {
    academicYearId,
    semester,
    classIds,
    teacherIds,
    teacherUserIds,
    message: message || 'Pengingat: mohon segera finalisasi input nilai sumatif, tugas, dan UAS.',
  }

  const bulkRes = await http('/monitoring/penilaian/reminders', {
    method: 'POST',
    body: JSON.stringify(reminderPayload),
  }).catch(() => null)

  if (bulkRes?.success) {
    return {
      homeroomSent: bulkRes.data?.homeroomNotifiedCount ?? classIds.length,
      homeroomTotal: classIds.length,
      teacherNotified: bulkRes.data?.teacherNotifiedCount ?? teacherUserIds.length,
    }
  }

  // Fallback ke notify-homeroom per kelas
  const targets = classIds.length > 0 ? classIds : ['']
  const homeroomResults = await Promise.allSettled(
    targets.map((classId) =>
      notifyHomeroomReportMode({
        classId,
        message: reminderPayload.message,
      })
    )
  )

  return {
    homeroomSent: homeroomResults.filter((r) => r.status === 'fulfilled').length,
    homeroomTotal: targets.length,
    teacherNotified: 0,
  }
}