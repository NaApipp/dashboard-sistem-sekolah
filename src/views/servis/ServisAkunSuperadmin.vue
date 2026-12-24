<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center">
      <h3 class="text-title-lg font-display text-text-primary">Daftar Akun Superadmin Sekolah</h3>
      <button class="px-4 py-2 bg-primary text-on-primary rounded-lg text-label-lg font-medium">Buat Superadmin</button>
    </div>
    <div class="bg-surface shadow-sm rounded-xl border border-border overflow-hidden">
      <table class="min-w-full divide-y divide-border">
        <thead class="bg-surface-subtle">
          <tr>
            <th class="px-6 py-3 text-left text-label-sm text-text-secondary uppercase">Nama</th>
            <th class="px-6 py-3 text-left text-label-sm text-text-secondary uppercase">Email</th>
            <th class="px-6 py-3 text-left text-label-sm text-text-secondary uppercase">Sekolah</th>
            <th class="px-6 py-3 text-right text-label-sm text-text-secondary uppercase">Aksi</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border">
          <tr v-for="i in 3" :key="i">
            <td class="px-6 py-4 text-body-md text-text-primary">Superadmin SMAN {{ i }}</td>
            <td class="px-6 py-4 text-body-sm text-text-secondary">admin{{ i }}@sekolah.id</td>
            <td class="px-6 py-4 text-body-sm text-text-secondary">SMAN {{ i }} Jakarta</td>
            <td class="px-6 py-4 text-right text-body-sm font-medium"><button class="text-primary hover:underline">Reset Sandi</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script setup></script>
