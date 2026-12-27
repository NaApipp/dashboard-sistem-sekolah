<script setup>
import MobileShell from '../../components/mobile/MobileShell.vue'
import { jadwal, izin } from '../../data/guruContoh'

const hariIni = new Date().toLocaleDateString('id-ID', { weekday: 'long' })
const sesi = jadwal[hariIni] || []
</script>

<template>
  <MobileShell judul="Beranda">
    <article class="m-card">
      <strong>Jadwal hari {{ hariIni }}</strong>
      <p v-if="!sesi.length" class="m-sub">Tidak ada jadwal mengajar hari ini.</p>
      <p v-for="j in sesi" :key="j.id" class="m-sub">{{ j.waktu }}, {{ j.kelas }}, {{ j.mapel }}</p>
    </article>

    <article class="m-card">
      <strong>Pengajuan izin siswa</strong>
      <p class="m-sub">{{ izin.length }} pengajuan.
        <router-link :to="{ name: 'guru-walikelas' }">Lihat</router-link>
      </p>
    </article>

    <router-link :to="{ name: 'GuruDashboard', query: { lengkap: 1 } }" class="m-sub">
      Buka dasbor lengkap (atur Security PIN)
    </router-link>
  </MobileShell>
</template>