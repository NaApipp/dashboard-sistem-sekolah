export async function getMapelList(params = {}) {
  const useMock = import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true'
  if (useMock) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockData = [
          { id: 1, kode: 'MTK-W', nama: 'Matematika Wajib', kelompok: 'Wajib Nasional', kkm: 75, alokasi: 4 },
          { id: 2, kode: 'BIN-W', nama: 'Bahasa Indonesia', kelompok: 'Wajib Nasional', kkm: 75, alokasi: 4 },
          { id: 3, kode: 'FIS-P', nama: 'Fisika Terapan', kelompok: 'Peminatan MIPA', kkm: 75, alokasi: 4 },
          { id: 4, kode: 'EKO-P', nama: 'Ekonomi & Akuntansi', kelompok: 'Peminatan IPS', kkm: 75, alokasi: 4 },
          { id: 5, kode: 'BIO-P', nama: 'Biologi Lanjutan', kelompok: 'Peminatan MIPA', kkm: 75, alokasi: 3 },
        ]
        let filtered = mockData
        if (params.q) {
          const q = params.q.toLowerCase()
          filtered = mockData.filter(m => m.nama.toLowerCase().includes(q) || m.kode.toLowerCase().includes(q))
        }
        if (params.kelompok && params.kelompok !== 'Semua') {
          filtered = filtered.filter(m => m.kelompok === params.kelompok)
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
