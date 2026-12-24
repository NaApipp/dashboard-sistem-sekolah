export async function getKelasList(params = {}) {
  const useMock = import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true'
  if (useMock) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockData = [
          { id: 1, kelas: 'XI IPA 2', tingkat: 'XI (Fase F)', waliKelas: 'Ratna Dewi, S.Pd', kapasitas: '34 / 36', siswaCount: 34 },
          { id: 2, kelas: 'X IPA 1', tingkat: 'X (Fase E)', waliKelas: 'Ahmad Fauzi, M.Pd', kapasitas: '36 / 36', siswaCount: 36 },
          { id: 3, kelas: 'XII IPS 1', tingkat: 'XII (Fase F)', waliKelas: 'Hendra Gunawan, S.E', kapasitas: '32 / 36', siswaCount: 32 },
          { id: 4, kelas: 'X IPA 2', tingkat: 'X (Fase E)', waliKelas: 'Siti Aminah, S.Pd', kapasitas: '35 / 36', siswaCount: 35 },
          { id: 5, kelas: 'XI IPS 1', tingkat: 'XI (Fase F)', waliKelas: 'Drs. Joko Sutrisno', kapasitas: '30 / 36', siswaCount: 30 },
        ]
        let filtered = mockData
        if (params.q) {
          const q = params.q.toLowerCase()
          filtered = mockData.filter(k => k.kelas.toLowerCase().includes(q) || k.waliKelas.toLowerCase().includes(q))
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
