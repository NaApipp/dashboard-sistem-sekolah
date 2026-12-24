export async function getGuruList(params = {}) {
  const useMock = import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true'
  if (useMock) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockData = [
          { id: 1, nama: 'Drs. Budi Santoso, M.Pd', nip: '196805121994031005', mapel: 'Matematika Wajib', status: 'Aktif', jenisKelamin: 'L', jabatan: 'Guru Madya' },
          { id: 2, nama: 'Siti Rahmawati, S.Si', nip: '197508202005012002', mapel: 'Fisika Terapan', status: 'Aktif', jenisKelamin: 'P', jabatan: 'Guru Pertama' },
          { id: 3, nama: 'Dr. Hartono, M.Sc', nip: '198212152009021001', mapel: 'Kimia Dasar', status: 'Aktif', jenisKelamin: 'L', jabatan: 'Guru Utama' },
          { id: 4, nama: 'Dewi Lestari, S.E', nip: '199003102014022004', mapel: 'Ekonomi & Akuntansi', status: 'Cuti', jenisKelamin: 'P', jabatan: 'Guru Muda' },
          { id: 5, nama: 'Ahmad Fauzi, S.Pd', nip: '198507112010011003', mapel: 'Sejarah Indonesia', status: 'Aktif', jenisKelamin: 'L', jabatan: 'Guru Pertama' },
        ]
        let filtered = mockData
        if (params.q) {
          const q = params.q.toLowerCase()
          filtered = mockData.filter(g => g.nama.toLowerCase().includes(q) || g.nip.includes(q))
        }
        if (params.status && params.status !== 'Semua') {
          filtered = filtered.filter(g => g.status === params.status)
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
