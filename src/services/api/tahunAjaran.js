export async function getTahunAjaranList(params = {}) {
  const useMock = import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true'
  if (useMock) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockData = [
          { id: 1, tahun: '2026/2027', semester: 'Ganjil', status: 'Aktif', mulai: '13 Juli 2026', selesai: '18 Desember 2026' },
          { id: 2, tahun: '2025/2026', semester: 'Genap', status: 'Selesai', mulai: '5 Januari 2026', selesai: '20 Juni 2026' },
          { id: 3, tahun: '2025/2026', semester: 'Ganjil', status: 'Selesai', mulai: '14 Juli 2025', selesai: '19 Desember 2025' },
        ]
        let filtered = mockData
        if (params.q) {
          const q = params.q.toLowerCase()
          filtered = mockData.filter(t => t.tahun.toLowerCase().includes(q) || t.semester.toLowerCase().includes(q))
        }
        resolve({
          items: filtered,
          total: filtered.length,
          page: params.page || 1,
          limit: params.limit || 10
        })
      }, 300)
    })
  }
  return { items: [], total: 0, page: 1, limit: 10 }
}
