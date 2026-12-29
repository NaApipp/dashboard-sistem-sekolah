<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Page Heading & Actions -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Invois &amp; Pengeluaran Sekolah</h1>
        <p class="font-body text-body-md text-text-secondary mt-1">
          Kelola tagihan langganan SIMS, catatan biaya pengeluaran operasional sekolah, dan arsip bukti pembayaran.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-gutter-sm shrink-0">
        <button
          type="button"
          @click="showToast('Rekap invois & pengeluaran Desember 2026 sedang disiapkan.')"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-surface border border-border text-text-primary font-label text-label-md hover:bg-surface-subtle transition-colors cursor-pointer"
        >
          <Download aria-hidden="true" class="w-4 h-4 text-text-secondary" />
          <span>Unduh Rekap</span>
        </button>
        <button
          type="button"
          @click="openCreateModal"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary/90 transition-colors shadow-sm cursor-pointer"
        >
          <Plus aria-hidden="true" class="w-4 h-4" />
          <span>Catat Pengeluaran</span>
        </button>
      </div>
    </div>

    <!-- KPI Summary Cards -->
    <section aria-label="Ringkasan Keuangan TU" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
        <div class="flex items-center justify-between">
          <span class="font-label text-label-sm text-text-secondary">Pengeluaran Bulan Ini</span>
          <span class="w-8 h-8 rounded-lg bg-primary-soft text-on-primary-soft flex items-center justify-center">
            <Wallet aria-hidden="true" class="w-4 h-4" />
          </span>
        </div>
        <p class="font-headline text-headline-md text-text-primary tabular-nums">{{ formatCurrency(monthlyExpenseTotal) }}</p>
        <p class="font-body text-body-sm text-text-secondary">{{ expenseCount }} transaksi operasional tercatat</p>
      </div>

      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
        <div class="flex items-center justify-between">
          <span class="font-label text-label-sm text-text-secondary">Tagihan Langganan SIMS</span>
          <span class="w-8 h-8 rounded-lg bg-accent-soft text-on-accent-soft flex items-center justify-center">
            <Layers aria-hidden="true" class="w-4 h-4" />
          </span>
        </div>
        <p class="font-headline text-headline-md text-text-primary tabular-nums">Rp 2.500.000</p>
        <p class="font-body text-body-sm text-text-secondary">Paket Enterprise • 5 Jan 2027</p>
      </div>

      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
        <div class="flex items-center justify-between">
          <span class="font-label text-label-sm text-text-secondary">Menunggu Pembayaran</span>
          <span class="w-8 h-8 rounded-lg bg-warning-soft text-on-warning-soft flex items-center justify-center">
            <Clock aria-hidden="true" class="w-4 h-4" />
          </span>
        </div>
        <p class="font-headline text-headline-md text-text-primary tabular-nums">{{ pendingItems.length }} Invois</p>
        <p class="font-body text-body-sm text-text-secondary">Total {{ formatCurrency(pendingAmount) }} belum lunas</p>
      </div>

      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
        <div class="flex items-center justify-between">
          <span class="font-label text-label-sm text-text-secondary">Sudah Lunas (Triwulan IV)</span>
          <span class="w-8 h-8 rounded-lg bg-success-soft text-on-success-soft flex items-center justify-center">
            <CheckCircle2 aria-hidden="true" class="w-4 h-4" />
          </span>
        </div>
        <p class="font-headline text-headline-md text-text-primary tabular-nums">Rp 48.900.000</p>
        <p class="font-body text-body-sm text-text-secondary">32 bukti bayar terverifikasi</p>
      </div>
    </section>

    <!-- Filter & Table Card -->
    <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
      <!-- Tabs + Search/Filter Bar -->
      <div class="p-gutter-md border-b border-border flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-md">
        <div class="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-surface-subtle border border-border w-fit" role="tablist" aria-label="Filter jenis invois">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            type="button"
            role="tab"
            :aria-selected="activeTab === tab.key"
            @click="activeTab = tab.key"
            :class="activeTab === tab.key
              ? 'bg-surface text-text-primary shadow-sm'
              : 'text-text-secondary hover:text-text-primary'"
            class="px-3 py-1.5 rounded-md font-label text-label-md cursor-pointer transition-colors"
          >
            {{ tab.label }}
          </button>
        </div>

        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
          <div class="relative">
            <Search aria-hidden="true" class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              v-model.trim="searchQuery"
              type="search"
              placeholder="Cari no. invois atau keterangan..."
              class="w-full sm:w-64 pl-9 pr-3 py-2 rounded-md border-border text-body-sm focus:border-primary focus:ring-primary"
            >
          </div>
          <select
            v-model="statusFilter"
            aria-label="Filter status pembayaran"
            class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary"
          >
            <option value="semua">Semua Status</option>
            <option value="Lunas">Lunas</option>
            <option value="Menunggu">Menunggu</option>
          </select>
        </div>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-gutter-md py-3 font-label text-label-sm text-on-surface-subtle uppercase tracking-wider">No. Invois</th>
              <th class="px-gutter-md py-3 font-label text-label-sm text-on-surface-subtle uppercase tracking-wider">Tanggal</th>
              <th class="px-gutter-md py-3 font-label text-label-sm text-on-surface-subtle uppercase tracking-wider">Kategori</th>
              <th class="px-gutter-md py-3 font-label text-label-sm text-on-surface-subtle uppercase tracking-wider">Keterangan &amp; Vendor</th>
              <th class="px-gutter-md py-3 font-label text-label-sm text-on-surface-subtle uppercase tracking-wider text-right">Nominal</th>
              <th class="px-gutter-md py-3 font-label text-label-sm text-on-surface-subtle uppercase tracking-wider">Status</th>
              <th class="px-gutter-md py-3 font-label text-label-sm text-on-surface-subtle uppercase tracking-wider text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr
              v-for="item in filteredTransactions"
              :key="item.id"
              class="hover:bg-surface-subtle/60 transition-colors"
            >
              <td class="px-gutter-md py-3.5 font-mono text-mono-sm text-text-primary whitespace-nowrap">{{ item.id }}</td>
              <td class="px-gutter-md py-3.5 font-body text-body-sm text-text-secondary whitespace-nowrap">{{ item.date }}</td>
              <td class="px-gutter-md py-3.5 whitespace-nowrap">
                <span
                  :class="item.type === 'langganan'
                    ? 'bg-primary-soft text-on-primary-soft'
                    : 'bg-surface-subtle text-on-surface-subtle'"
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm"
                >
                  {{ item.category }}
                </span>
              </td>
              <td class="px-gutter-md py-3.5">
                <p class="font-body text-body-sm text-text-primary font-medium">{{ item.title }}</p>
                <p class="font-body text-label-sm text-text-secondary">{{ item.meta }}</p>
              </td>
              <td class="px-gutter-md py-3.5 font-mono text-mono-sm text-text-primary text-right tabular-nums whitespace-nowrap">
                {{ formatCurrency(item.amount) }}
              </td>
              <td class="px-gutter-md py-3.5 whitespace-nowrap">
                <span
                  :class="item.status === 'Lunas'
                    ? 'bg-success-soft text-on-success-soft'
                    : 'bg-warning-soft text-on-warning-soft'"
                  class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-label text-label-sm"
                >
                  {{ item.status }}
                </span>
              </td>
              <td class="px-gutter-md py-3.5 text-right whitespace-nowrap">
                <button
                  type="button"
                  @click="openDetailModal(item)"
                  class="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-border bg-surface text-text-primary font-label text-label-sm hover:bg-surface-subtle cursor-pointer"
                >
                  Detail
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="filteredTransactions.length === 0" class="p-gutter-xl text-center">
        <p class="font-label text-label-md text-text-primary">Tidak ada data invois atau pengeluaran yang cocok.</p>
        <p class="font-body text-body-sm text-text-secondary mt-1">Ubah kata kunci pencarian atau filter status di atas.</p>
      </div>
    </section>

    <!-- Modal: Catat Pengeluaran Baru -->
    <div
      v-if="showCreateModal"
      class="fixed inset-0 z-50 bg-secondary/50 backdrop-blur-sm flex items-center justify-center p-gutter-md"
    >
      <div class="bg-surface border border-border rounded-xl shadow-xl max-w-lg w-full overflow-hidden">
        <div class="px-gutter-lg py-gutter-md border-b border-border flex items-center justify-between">
          <h2 class="font-headline text-title-lg text-text-primary">Catat Pengeluaran Baru</h2>
          <button
            type="button"
            @click="showCreateModal = false"
            aria-label="Tutup modal"
            class="p-1.5 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
          >
            <X aria-hidden="true" class="w-4 h-4" />
          </button>
        </div>
        <form @submit.prevent="submitExpense" class="p-gutter-lg space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="input-ref" class="block font-label text-label-sm text-text-secondary mb-1">No. Referensi / Nota</label>
              <input id="input-ref" v-model.trim="form.id" type="text" required class="w-full rounded-md border-border font-mono text-body-sm">
            </div>
            <div>
              <label for="input-kategori" class="block font-label text-label-sm text-text-secondary mb-1">Kategori</label>
              <select id="input-kategori" v-model="form.category" class="w-full rounded-md border-border text-body-sm">
                <option value="Operasional TU">Operasional TU</option>
                <option value="Pemeliharaan Sarpras">Pemeliharaan Sarpras</option>
                <option value="Utilitas &amp; Internet">Utilitas &amp; Internet</option>
                <option value="Kegiatan Sekolah">Kegiatan Sekolah</option>
              </select>
            </div>
          </div>
          <div>
            <label for="input-keterangan" class="block font-label text-label-sm text-text-secondary mb-1">Keterangan Pengeluaran</label>
            <input
              id="input-keterangan"
              v-model.trim="form.title"
              type="text"
              required
              placeholder="Contoh: Pembelian alat tulis & map arsip"
              class="w-full rounded-md border-border text-body-sm"
            >
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="input-vendor" class="block font-label text-label-sm text-text-secondary mb-1">Vendor / Penerima</label>
              <input
                id="input-vendor"
                v-model.trim="form.vendor"
                type="text"
                required
                placeholder="Contoh: Toko Buku Makmur"
                class="w-full rounded-md border-border text-body-sm"
              >
            </div>
            <div>
              <label for="input-nominal" class="block font-label text-label-sm text-text-secondary mb-1">Nominal (Rp)</label>
              <input
                id="input-nominal"
                v-model.number="form.amount"
                type="number"
                required
                min="1000"
                placeholder="750000"
                class="w-full rounded-md border-border font-mono text-body-sm"
              >
            </div>
          </div>
          <div>
            <label for="input-status" class="block font-label text-label-sm text-text-secondary mb-1">Status Pembayaran</label>
            <select id="input-status" v-model="form.status" class="w-full rounded-md border-border text-body-sm">
              <option value="Menunggu">Menunggu</option>
              <option value="Lunas">Lunas</option>
            </select>
          </div>
          <div class="flex justify-end gap-gutter-sm pt-2 border-t border-border">
            <button
              type="button"
              @click="showCreateModal = false"
              class="px-4 py-2 rounded-md border border-border bg-surface text-text-primary font-label text-label-md hover:bg-surface-subtle cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary/90 cursor-pointer"
            >
              Simpan Catatan
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal: Detail Invois -->
    <div
      v-if="selectedItem"
      class="fixed inset-0 z-50 bg-secondary/50 backdrop-blur-sm flex items-center justify-center p-gutter-md"
    >
      <div class="bg-surface border border-border rounded-xl shadow-xl max-w-md w-full overflow-hidden">
        <div class="px-gutter-lg py-gutter-md border-b border-border flex items-center justify-between">
          <div>
            <span class="font-label text-label-sm text-text-secondary">Rincian Transaksi</span>
            <h2 class="font-mono text-title-md text-text-primary">{{ selectedItem.id }}</h2>
          </div>
          <button
            type="button"
            @click="selectedItem = null"
            aria-label="Tutup rincian"
            class="p-1.5 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
          >
            <X aria-hidden="true" class="w-4 h-4" />
          </button>
        </div>
        <div class="p-gutter-lg space-y-3">
          <div class="flex justify-between text-body-sm">
            <span class="text-text-secondary">Tanggal</span>
            <span class="text-text-primary font-medium">{{ selectedItem.date }}</span>
          </div>
          <div class="flex justify-between text-body-sm">
            <span class="text-text-secondary">Kategori</span>
            <span class="text-text-primary font-medium">{{ selectedItem.category }}</span>
          </div>
          <div class="flex justify-between text-body-sm">
            <span class="text-text-secondary">Status</span>
            <span
              :class="selectedItem.status === 'Lunas'
                ? 'bg-success-soft text-on-success-soft'
                : 'bg-warning-soft text-on-warning-soft'"
              class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm"
            >
              {{ selectedItem.status }}
            </span>
          </div>
          <div class="pt-2 border-t border-border">
            <span class="block font-label text-label-sm text-text-secondary mb-1">Keterangan</span>
            <p class="font-body text-body-sm text-text-primary">{{ selectedItem.title }} — {{ selectedItem.meta }}</p>
          </div>
          <div class="p-gutter-md rounded-lg bg-surface-subtle border border-border flex items-center justify-between">
            <span class="font-label text-label-md text-text-secondary">Total Nominal</span>
            <span class="font-mono text-title-md text-text-primary tabular-nums">{{ formatCurrency(selectedItem.amount) }}</span>
          </div>
        </div>
        <div class="px-gutter-lg py-gutter-md border-t border-border flex justify-end gap-gutter-sm">
          <button
            v-if="selectedItem.status !== 'Lunas'"
            type="button"
            @click="markAsPaid(selectedItem)"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary/90 cursor-pointer"
          >
            Tandai Lunas
          </button>
          <button
            type="button"
            @click="downloadReceipt(selectedItem)"
            class="px-4 py-2 rounded-md border border-border bg-surface text-text-primary font-label text-label-md hover:bg-surface-subtle cursor-pointer"
          >
            Unduh Bukti
          </button>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"
    >
      <CheckCircle2 aria-hidden="true" class="w-4 h-4 text-accent shrink-0" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import {
  Download,
  Plus,
  Wallet,
  Layers,
  Clock,
  CheckCircle2,
  Search,
  X,
} from 'lucide-vue-next'
import { getInvoices } from '../../services/api/invoice'

const tabs = [
  { key: 'semua', label: 'Semua Transaksi' },
  { key: 'pengeluaran', label: 'Pengeluaran Sekolah' },
  { key: 'langganan', label: 'Tagihan Langganan SIMS' },
]

const activeTab = ref('semua')
const searchQuery = ref('')
const statusFilter = ref('semua')
const showCreateModal = ref(false)
const selectedItem = ref(null)
const loading = ref(false)
const errorMessage = ref('')

const transactions = ref([])

const form = ref({
  id: 'EXP-OPS-2026-090',
  category: 'Operasional TU',
  title: '',
  vendor: '',
  amount: null,
  status: 'Menunggu',
})

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2600)
}

const loadInvoices = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await getInvoices()
    const list = Array.isArray(res) ? res : (res?.data || res?.items || [])
    transactions.value = list.map(item => ({
      id: item.id || item.no_invois || 'INV-001',
      date: item.date || item.tanggal || '28 Des 2026',
      type: item.type || 'langganan',
      category: item.category || 'Langganan SIMS',
      title: item.title || item.keterangan || 'Invois SIMS',
      meta: item.meta || item.vendor || 'PT Edutech Nusantara',
      amount: Number(item.amount || item.nominal || 2500000),
      status: item.status === 'paid' ? 'Lunas' : (item.status || 'Menunggu'),
    }))
    if (transactions.value.length === 0) {
      transactions.value = [
        {
          id: 'INV-SIMS-2026-12',
          date: '28 Des 2026',
          type: 'langganan',
          category: 'Langganan SIMS',
          title: 'Paket SIMS Enterprise Multi-Tenant (Des 2026)',
          meta: 'PT Edutech Nusantara • Jatuh tempo 5 Jan 2027',
          amount: 2500000,
          status: 'Menunggu',
        },
      ]
    }
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat invois.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadInvoices()
})

const formatCurrency = (val) => `Rp ${Number(val || 0).toLocaleString('id-ID')}`

const expenseItems = computed(() => transactions.value.filter((t) => t.type === 'pengeluaran'))
const expenseCount = computed(() => expenseItems.value.length)
const monthlyExpenseTotal = computed(() =>
  expenseItems.value.reduce((sum, t) => sum + Number(t.amount || 0), 0)
)
const pendingItems = computed(() => transactions.value.filter((t) => t.status === 'Menunggu'))
const pendingAmount = computed(() =>
  pendingItems.value.reduce((sum, t) => sum + Number(t.amount || 0), 0)
)

const filteredTransactions = computed(() => {
  const q = searchQuery.value.toLowerCase()
  return transactions.value.filter((item) => {
    if (activeTab.value !== 'semua' && item.type !== activeTab.value) return false
    if (statusFilter.value !== 'semua' && item.status !== statusFilter.value) return false
    if (!q) return true
    return (
      item.id.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.meta.toLowerCase().includes(q)
    )
  })
})

const openCreateModal = () => {
  form.value = {
    id: `EXP-OPS-2026-0${Math.floor(Math.random() * 90) + 10}`,
    category: 'Operasional TU',
    title: '',
    vendor: '',
    amount: null,
    status: 'Menunggu',
  }
  showCreateModal.value = true
}

const submitExpense = () => {
  if (!form.value.title || !form.value.amount) return
  transactions.value.unshift({
    id: form.value.id,
    date: '28 Des 2026',
    type: 'pengeluaran',
    category: form.value.category,
    title: form.value.title,
    meta: `${form.value.vendor} • Input TU Sekolah`,
    amount: form.value.amount,
    status: form.value.status,
  })
  showCreateModal.value = false
  showToast('Catatan pengeluaran berhasil disimpan.')
}

const openDetailModal = (item) => {
  selectedItem.value = item
}

const markAsPaid = (item) => {
  item.status = 'Lunas'
  selectedItem.value = null
  showToast(`Invois ${item.id} ditandai lunas.`)
}

const downloadReceipt = (item) => {
  showToast(`Mengunduh bukti transaksi ${item.id}...`)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>
