export async function getSiswaList(params = {}) {
  const useMock = import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true'
  if (useMock) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockData = [
          { id: 1, nama: 'Ahmad Zaki Al-Faruq', nisn: '0081928374', kelas: 'XII IPA 1', status: 'Aktif', jenisKelamin: 'L', wali: 'Bapak Faruq' },
          { id: 2, nama: 'Siti Rahmawati', nisn: '0081928375', kelas: 'XII IPA 2', status: 'Aktif', jenisKelamin: 'P', wali: 'Ibu Rahma' },
          { id: 3, nama: 'Budi Santoso', nisn: '0081928376', kelas: 'XI IPS 1', status: 'Aktif', jenisKelamin: 'L', wali: 'Bapak Santoso' },
          { id: 4, nama: 'Dewi Lestari', nisn: '0081928377', kelas: 'X MIPA 3', status: 'Cuti', jenisKelamin: 'P', wali: 'Ibu Lestari' },
          { id: 5, nama: 'Eko Prasetyo', nisn: '0081928378', kelas: 'XII IPA 1', status: 'Aktif', jenisKelamin: 'L', wali: 'Bapak Prasetyo' },
          { id: 6, nama: 'Fitri Handayani', nisn: '0081928379', kelas: 'XI IPA 3', status: 'Aktif', jenisKelamin: 'P', wali: 'Bapak Handayani' },
        ]
        let filtered = mockData
        if (params.q) {
          const q = params.q.toLowerCase()
          filtered = mockData.filter(s => s.nama.toLowerCase().includes(q) || s.nisn.includes(q))
        }
        if (params.status && params.status !== 'Semua') {
          filtered = filtered.filter(s => s.status === params.status)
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
