<script setup>
import { ref } from 'vue'
import MobileShell from '../../components/mobile/MobileShell.vue'
import { izin } from '../../data/guruContoh'

const daftar = ref(izin.map((i) => ({ ...i, status: '' })))
function putuskan(item, status) {
  // TODO: kirim keputusan ke API sebelum mengubah status
  item.status = status
}
</script>

<template>
  <MobileShell judul="Wali kelas">
    <p v-if="!daftar.length" class="m-sub">Tidak ada pengajuan izin.</p>
    <article v-for="i in daftar" :key="i.id" class="m-card">
      <strong>{{ i.nama }}</strong>
      <p class="m-sub">{{ i.alasan }}</p>
      <p v-if="i.status" class="m-info">{{ i.status }} (contoh, belum tersimpan)</p>
      <div v-else class="m-grid" style="grid-template-columns: 1fr 1fr; margin-top: 10px">
        <button type="button" class="m-btn utama" @click="putuskan(i, 'Disetujui')">Setujui</button>
        <button type="button" class="m-btn" @click="putuskan(i, 'Ditolak')">Tolak</button>
      </div>
    </article>
  </MobileShell>
</template>