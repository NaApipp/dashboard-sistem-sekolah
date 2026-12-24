<template>
  <div class="space-y-6">
    <!-- KPI Cards -->
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <div class="bg-surface overflow-hidden shadow-sm rounded-xl border border-border p-5">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-primary-soft p-3 rounded-lg text-on-primary-soft">
            <Building2 class="w-6 h-6" />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-body-sm font-medium text-text-secondary truncate">Total Sekolah</dt>
              <dd class="text-headline-md font-display text-text-primary">142</dd>
            </dl>
          </div>
        </div>
      </div>
      <div class="bg-surface overflow-hidden shadow-sm rounded-xl border border-border p-5">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-success-soft p-3 rounded-lg text-on-success-soft">
            <Activity class="w-6 h-6" />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-body-sm font-medium text-text-secondary truncate">Sistem Sehat</dt>
            <dd class="text-headline-md font-display text-text-primary">99.9%</dd>
            </dl>
          </div>
        </div>
      </div>
      <div class="bg-surface overflow-hidden shadow-sm rounded-xl border border-border p-5">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-warning-soft p-3 rounded-lg text-on-warning-soft">
            <MessageSquare class="w-6 h-6" />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-body-sm font-medium text-text-secondary truncate">Konsultasi Baru</dt>
              <dd class="text-headline-md font-display text-text-primary">8</dd>
            </dl>
          </div>
        </div>
      </div>
      <div class="bg-surface overflow-hidden shadow-sm rounded-xl border border-border p-5">
        <div class="flex items-center">
          <div class="flex-shrink-0 bg-accent-soft p-3 rounded-lg text-on-accent-soft">
            <Package class="w-6 h-6" />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-body-sm font-medium text-text-secondary truncate">Paket Premium</dt>
              <dd class="text-headline-md font-display text-text-primary">96</dd>
            </dl>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Overview Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-surface shadow-sm rounded-xl border border-border p-6">
        <h3 class="text-title-lg font-display text-text-primary mb-4">Aktivitas Sekolah Terbaru</h3>
        <div class="space-y-4">
          <div v-for="i in 4" :key="i" class="flex items-center justify-between py-3 border-b border-border last:border-0">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-lg bg-surface-subtle flex items-center justify-center font-bold text-primary">SM</div>
              <div>
                <div class="text-label-lg text-text-primary">SMAN {{ i }} Contoh</div>
                <div class="text-body-sm text-text-secondary">Pembaruan paket langganan</div>
              </div>
            </div>
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm font-medium bg-success-soft text-on-success-soft">Aktif</span>
          </div>
        </div>
      </div>

      <div class="bg-surface shadow-sm rounded-xl border border-border p-6">
        <h3 class="text-title-lg font-display text-text-primary mb-4">Status Sistem</h3>
        <div class="space-y-4">
          <div class="flex items-center justify-between p-3 bg-surface-subtle rounded-lg">
            <span class="text-body-md font-medium text-text-primary">Database Server</span>
            <span class="text-success font-medium text-body-sm">Normal (12ms)</span>
          </div>
          <div class="flex items-center justify-between p-3 bg-surface-subtle rounded-lg">
            <span class="text-body-md font-medium text-text-primary">API Gateway</span>
            <span class="text-success font-medium text-body-sm">Normal (99.98% uptime)</span>
          </div>
          <div class="flex items-center justify-between p-3 bg-surface-subtle rounded-lg">
            <span class="text-body-md font-medium text-text-primary">Storage AWS S3</span>
            <span class="text-success font-medium text-body-sm">Optimal (42% terpakai)</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Building2, Activity, MessageSquare, Package } from 'lucide-vue-next'
</script>
