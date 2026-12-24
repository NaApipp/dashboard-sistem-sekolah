<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div class="flex items-center space-x-3">
        <input
          type="text"
          placeholder="Cari nama sekolah atau NPSN..."
          class="rounded-lg border border-border px-3 py-2 text-body-md w-full sm:w-80 bg-surface"
        >
        <select class="rounded-lg border border-border px-3 py-2 text-body-md bg-surface">
          <option value="">Semua Status</option>
          <option value="aktif">Aktif</option>
          <option value="nonaktif">Nonaktif</option>
        </select>
      </div>
      <button class="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-label-lg font-medium text-on-primary bg-primary hover:bg-primary/90">
        Tambah Sekolah Baru
      </button>
    </div>

    <div class="bg-surface shadow-sm rounded-xl border border-border overflow-hidden">
      <table class="min-w-full divide-y divide-border">
        <thead class="bg-surface-subtle">
          <tr>
            <th class="px-6 py-3 text-left text-label-sm font-medium text-text-secondary uppercase">Nama Sekolah</th>
            <th class="px-6 py-3 text-left text-label-sm font-medium text-text-secondary uppercase">NPSN</th>
            <th class="px-6 py-3 text-left text-label-sm font-medium text-text-secondary uppercase">Paket</th>
            <th class="px-6 py-3 text-left text-label-sm font-medium text-text-secondary uppercase">Status</th>
            <th class="px-6 py-3 text-right text-label-sm font-medium text-text-secondary uppercase">Aksi</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border bg-surface">
          <tr v-for="i in 5" :key="i">
            <td class="px-6 py-4 whitespace-nowrap text-body-md font-medium text-text-primary">SMAN Contoh {{ i }} Jakarta</td>
            <td class="px-6 py-4 whitespace-nowrap text-body-sm text-text-secondary">2010293{{ i }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-body-sm text-text-secondary">Premium (Full)</td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm font-medium bg-success-soft text-on-success-soft">Aktif</span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-body-sm font-medium">
              <button class="text-primary hover:underline mr-3">Kelola</button>
              <button class="text-error hover:underline">Blokir</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script setup></script>
