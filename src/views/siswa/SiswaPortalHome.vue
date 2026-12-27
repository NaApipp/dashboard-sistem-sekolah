<template>
  <div class="space-y-6">
    <div v-if="loading" class="text-center py-12 text-text-secondary">Memuat portal akademik siswa...</div>
    <div v-else-if="error" class="p-4 rounded-lg bg-red-50 text-error">{{ error }}</div>
    <template v-else>
      <!-- Welcome Banner -->
      <div class="bg-gradient-to-r from-primary to-blue-700 text-on-primary rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="space-y-2">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-on-primary font-label text-label-sm">
            Portal Akademik Siswa
          </span>
          <h2 class="text-headline-lg font-headline text-on-primary">Selamat Pagi, {{ portalData?.profile?.name || auth.displayName }}</h2>
          <p class="text-body-md text-blue-100">NISN: <span class="font-mono">{{ portalData?.profile?.nisn || portalData?.nisn || '-' }}</span> • Kelas: <span class="font-semibold">{{ portalData?.activeClass?.name || portalData?.className || '-' }}</span></p>
        </div>
        <div class="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 flex flex-col gap-1 text-sm">
          <span class="text-blue-100 font-label">Wali Kelas</span>
          <span class="font-bold text-on-primary">{{ portalData?.activeClass?.homeroomTeacher?.name || portalData?.homeroomTeacher || '-' }}</span>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-surface p-6 rounded-xl border border-border shadow-sm flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-body-sm text-text-secondary">Kehadiran (Hadir)</span>
            <div class="text-headline-lg font-bold text-success">{{ portalData?.attendance?.summary?.hadir || portalData?.attendanceSummary?.hadir || 0 }} hari</div>
          </div>
          <div class="w-12 h-12 rounded-xl bg-success-soft text-success flex items-center justify-center font-bold text-xl">✓</div>
        </div>
        <div class="bg-surface p-6 rounded-xl border border-border shadow-sm flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-body-sm text-text-secondary">Total Mata Pelajaran</span>
            <div class="text-headline-lg font-bold text-primary">{{ portalData?.grades?.length || portalData?.totalSubjects || 0 }} Mapel</div>
          </div>
          <div class="w-12 h-12 rounded-xl bg-primary-soft text-primary flex items-center justify-center font-bold text-xl">📚</div>
        </div>
        <div class="bg-surface p-6 rounded-xl border border-border shadow-sm flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-body-sm text-text-secondary">Tahun Ajaran Aktif</span>
            <div class="text-title-lg font-bold text-text-primary">{{ portalData?.activeAcademicYear || portalData?.academicYear || '-' }}</div>
          </div>
          <div class="w-12 h-12 rounded-xl bg-surface-subtle text-text-secondary flex items-center justify-center font-bold text-xl">📅</div>
        </div>
      </div>

      <!-- Two Column Details -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Jadwal / Schedules -->
        <div class="bg-surface border border-border rounded-xl p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-title-lg font-headline text-text-primary">Jadwal Pelajaran</h3>
            <span class="text-body-sm text-text-secondary">Hari Ini</span>
          </div>
          <div class="divide-y divide-border">
            <div v-for="(sch, idx) in (portalData?.schedules || portalData?.jadwal || [])" :key="idx" class="py-3 flex items-center justify-between">
              <div>
                <p class="font-bold text-text-primary">{{ sch.subject?.name || sch.subjectName || sch.mapel || 'Mata Pelajaran' }}</p>
                <p class="text-body-sm text-text-secondary">Guru: {{ sch.teacher?.name || sch.teacherName || sch.guru || '-' }}</p>
              </div>
              <span class="font-mono text-sm bg-surface-subtle px-2.5 py-1 rounded text-primary">{{ sch.startTime || sch.jam || '07:00' }}</span>
            </div>
            <div v-if="(!portalData?.schedules && !portalData?.jadwal) || (portalData?.schedules || portalData?.jadwal || []).length === 0" class="py-6 text-center text-text-secondary">
              Belum ada data jadwal
            </div>
          </div>
        </div>

        <!-- Nilai / Grades -->
        <div class="bg-surface border border-border rounded-xl p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-title-lg font-headline text-text-primary">Nilai Akademik</h3>
            <span class="text-body-sm text-text-secondary">Semester Aktif</span>
          </div>
          <div class="divide-y divide-border">
            <div v-for="(g, idx) in (portalData?.grades || portalData?.nilai || [])" :key="idx" class="py-3 flex items-center justify-between">
              <div>
                <p class="font-bold text-text-primary">{{ g.subject?.name || g.subjectName || g.mapel || 'Mapel' }}</p>
                <p class="text-body-sm text-text-secondary">Kategori: {{ g.category || g.kategori || 'Tugas / UTS' }}</p>
              </div>
              <span class="font-mono font-bold text-lg text-primary">{{ g.score || g.nilai || '-' }}</span>
            </div>
            <div v-if="(!portalData?.grades && !portalData?.nilai) || (portalData?.grades || portalData?.nilai || []).length === 0" class="py-6 text-center text-text-secondary">
              Belum ada data nilai
            </div>
          </div>
        </div>
      </div>

      <!-- Pengumuman & Absensi History -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-surface border border-border rounded-xl p-6 shadow-sm space-y-4">
          <h3 class="text-title-lg font-headline text-text-primary">Pengumuman Sekolah</h3>
          <div class="space-y-3">
            <div v-for="(ann, idx) in (portalData?.announcements || portalData?.pengumuman || [])" :key="idx" class="p-4 rounded-lg bg-surface-subtle border border-border space-y-1">
              <h4 class="font-bold text-text-primary">{{ ann.title || ann.judul || 'Pengumuman' }}</h4>
              <p class="text-body-sm text-text-secondary">{{ ann.content || ann.isi || '-' }}</p>
            </div>
            <div v-if="(!portalData?.announcements && !portalData?.pengumuman) || (portalData?.announcements || portalData?.pengumuman || []).length === 0" class="py-6 text-center text-text-secondary">
              Belum ada data pengumuman
            </div>
          </div>
        </div>

        <div class="bg-surface border border-border rounded-xl p-6 shadow-sm space-y-4">
          <h3 class="text-title-lg font-headline text-text-primary">Riwayat Kehadiran</h3>
          <div class="divide-y divide-border">
            <div v-for="(att, idx) in (portalData?.attendance?.history || portalData?.attendanceHistory || [])" :key="idx" class="py-3 flex items-center justify-between">
              <span class="font-mono text-sm">{{ att.date || att.tanggal || 'Hari ini' }}</span>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-success-soft text-on-success-soft">{{ att.status || 'Hadir' }}</span>
            </div>
            <div v-if="(!portalData?.attendance?.history && !portalData?.attendanceHistory) || (portalData?.attendance?.history || portalData?.attendanceHistory || []).length === 0" class="py-6 text-center text-text-secondary">
              Belum ada data
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { getStudentPortal } from '../../services/api/siswaPortal'

const auth = useAuthStore()
const portalData = ref(null)
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const res = await getStudentPortal()
    portalData.value = res.data || res
  } catch (err) {
    error.value = err.message || 'Gagal memuat portal siswa.'
  } finally {
    loading.value = false
  }
})
</script>
