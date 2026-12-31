import { http, buildQuery } from '../http'
import { getGuruList } from './guru'

const extractList = (res) => {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.items)) return res.items
  return []
}

const extractMetaTotal = (res, fallbackLength = 0) => {
  if (typeof res?.meta?.total === 'number') return res.meta.total
  if (typeof res?.total === 'number') return res.total
  return fallbackLength
}

export async function getKelasList(params = {}) {
  const safeLimit = Math.min(Number(params.limit) || 100, 100)
  const query = buildQuery({
    page: params.page || 1,
    limit: safeLimit,
    ...(params.search ? { search: params.search } : {}),
    ...(params.academicYearId ? { academicYearId: params.academicYearId } : {}),
    ...(params.grade ? { grade: params.grade } : {}),
  })
  return http(`/classes${query}`)
}

export async function getClassStudents(classId, params = {}) {
  if (!classId) return []
  const safeLimit = Math.min(Number(params.limit) || 100, 100)
  const query = buildQuery({
    page: params.page || 1,
    limit: safeLimit,
    ...(params.search ? { search: params.search } : {}),
  })
  return http(`/classes/${encodeURIComponent(classId)}/students${query}`)
}

export async function createKelas(payload = {}) {
  return http('/classes', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateKelas(classId, payload = {}) {
  return http(`/classes/${encodeURIComponent(classId)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export async function deleteKelas(classId) {
  return http(`/classes/${encodeURIComponent(classId)}`, {
    method: 'DELETE',
  })
}

export async function setHomeroom(classId, payload = {}) {
  const body =
    typeof payload === 'string' || typeof payload === 'number'
      ? { homeroomTeacherId: payload }
      : payload

  return http(`/classes/${encodeURIComponent(classId)}/homeroom`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  })
}

export async function enrollStudents(classId, payload = {}) {
  const studentIds = Array.isArray(payload)
    ? payload
    : (payload.studentIds || payload.student_ids || [])

  const body = Array.isArray(payload)
    ? { studentIds }
    : { ...payload, studentIds }

  return http(`/classes/${encodeURIComponent(classId)}/students`, {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

async function runWithConcurrency(items, limit, worker) {
  const results = new Array(items.length)
  let index = 0

  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (index < items.length) {
      const currentIndex = index++
      results[currentIndex] = await worker(items[currentIndex], currentIndex)
    }
  })

  await Promise.all(runners)
  return results
}

async function getAcademicYearsSafe() {
  try {
    const query = buildQuery({ page: 1, limit: 100 })
    const res = await http(`/academic-years${query}`)
    return extractList(res)
  } catch {
    return []
  }
}

async function getReportCardsSafe(params = {}) {
  try {
    const safeLimit = Math.min(Number(params.limit) || 100, 100)
    const query = buildQuery({
      page: params.page || 1,
      limit: safeLimit,
      ...(params.academicYearId ? { academicYearId: params.academicYearId } : {}),
      ...(params.classId ? { classId: params.classId } : {}),
    })
    const res = await http(`/report-cards${query}`)
    return extractList(res)
  } catch (err) {
    if (err?.status === 404 || err?.response?.status === 404) {
      return []
    }
    throw err
  }
}

export async function fetchPromotionOverview(params = {}) {
  const { sourceAcademicYearId = '', targetAcademicYearId = '' } = params

  const [academicYears, teachersRes, classesRes, reportCards] = await Promise.all([
    getAcademicYearsSafe(),
    getGuruList({ page: 1, limit: 100 }),
    getKelasList({
      page: 1,
      limit: 100,
      ...(sourceAcademicYearId ? { academicYearId: sourceAcademicYearId } : {}),
    }),
    getReportCardsSafe({
      page: 1,
      limit: 100,
      academicYearId: sourceAcademicYearId,
    }),
  ])

  const teachers = extractList(teachersRes)
  const rawClasses = extractList(classesRes)

  const teacherMap = new Map(
    teachers
      .map((t) => [String(t.id ?? t._id ?? ''), t.name || t.nama || ''])
      .filter(([id]) => Boolean(id))
  )

  const studentCounts = await runWithConcurrency(rawClasses, 6, async (cls) => {
    const classId = String(cls.id ?? cls._id ?? '')
    try {
      const res = await getClassStudents(classId)
      const list = extractList(res)
      return [classId, extractMetaTotal(res, list.length)]
    } catch {
      const fallback = cls.studentsCount ?? cls.students_count ?? cls.students?.length ?? 0
      return [classId, Number(fallback) || 0]
    }
  })
  const countMap = new Map(studentCounts)

  const reportsByClass = new Map()
  for (const rc of reportCards) {
    const classId = String(rc?.class?.id ?? rc?.classId ?? '')
    if (!classId) continue
    const list = reportsByClass.get(classId) || []
    list.push(rc)
    reportsByClass.set(classId, list)
  }

  const classes = rawClasses.map((cls) => {
    const classId = String(cls.id ?? cls._id ?? '')
    const gradeRaw = String(cls.grade ?? '').trim()
    const gradeNum = Number(gradeRaw)
    const totalStudents = countMap.get(classId) ?? 0
    const reports = reportsByClass.get(classId) || []

    const validatedReportCards = reports.filter((r) =>
      ['validated', 'forwarded_to_tu', 'published'].includes(r?.status)
    ).length

    const needsReviewStudents = reports.filter((r) =>
      ['tinggal_kelas', 'tidak_lulus'].includes(r?.promotionDecision)
    ).length

    let validationStatus = 'incomplete'
    if (totalStudents > 0 && validatedReportCards >= totalStudents && needsReviewStudents === 0) {
      validationStatus = 'ready'
    } else if (validatedReportCards > 0) {
      validationStatus = 'review_required'
    }

    const teacherId = String(cls.homeroomTeacherId ?? cls.homeroom_teacher_id ?? '')
    const suggestedTargetLabel =
      gradeNum >= 12 || gradeRaw.toUpperCase() === 'XII'
        ? 'Lulus / Arsip Alumni'
        : 'Menunggu Pemetaan BE'

    return {
      id: classId,
      name: cls.name || cls.nama || 'Kelas',
      grade: gradeRaw || 'X',
      major: cls.major ?? cls.jurusan ?? null,
      academicYearId: String(cls.academicYearId ?? cls.academic_year_id ?? ''),
      homeroomTeacherId: teacherId || null,
      homeroomTeacherName:
        (teacherId && teacherMap.get(teacherId)) ||
        cls.homeroomTeacher?.name ||
        '-',
      totalStudents,
      validatedReportCards,
      needsReviewStudents,
      validationStatus,
      suggestedTargetLabel,
    }
  })

  return {
    academicYears,
    sourceAcademicYearId,
    targetAcademicYearId,
    classes,
    batchSupported: false,
  }
}

export async function fetchClassPromotionStudents(classId, academicYearId = '') {
  const [studentsRes, reportCards] = await Promise.all([
    getClassStudents(classId),
    getReportCardsSafe({
      classId,
      academicYearId,
      page: 1,
      limit: 100,
    }),
  ])

  const students = extractList(studentsRes)
  const reportByStudent = new Map(
    reportCards
      .map((rc) => [String(rc?.student?.id ?? rc?.studentId ?? ''), rc])
      .filter(([id]) => Boolean(id))
  )

  return students.map((student) => {
    const studentId = String(student.id ?? student._id ?? '')
    const rc = reportByStudent.get(studentId)
    return {
      studentId,
      nisn: student.nisn || '-',
      name: student.name || student.nama || 'Siswa',
      reportCardStatus: rc?.status || 'belum_ada',
      averageScore: rc?.averageScore ?? null,
      promotionDecision: rc?.promotionDecision ?? null,
      homeroomNotes: rc?.homeroomNotes ?? '',
    }
  })
}