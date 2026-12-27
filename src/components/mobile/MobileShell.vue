<script setup>
import './mobile.css'

defineProps({ judul: { type: String, required: true } })
</script>

<template>
  <div class="m-page">
    <header class="m-head"><h1>{{ judul }}</h1></header>
    <main class="m-main"><slot /></main>
    <nav class="m-nav" aria-label="Navigasi guru">
      <router-link :to="{ name: 'guru-beranda' }">Beranda</router-link>
      <router-link :to="{ name: 'guru-jadwal' }">Jadwal</router-link>
      <router-link :to="{ name: 'guru-absensi' }">Absensi</router-link>
      <router-link :to="{ name: 'guru-nilai' }">Nilai</router-link>
      <router-link :to="{ name: 'guru-walikelas' }">Wali</router-link>
    </nav>
  </div>
</template>