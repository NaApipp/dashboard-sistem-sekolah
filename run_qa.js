const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ 
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  
  const routes = [
    { name: 'Dashboard Utama', path: '/sma-testing-new/sekolah/dashboard' },
    { name: 'Data Siswa', path: '/sma-testing-new/sekolah/siswa' },
    { name: 'Data Guru', path: '/sma-testing-new/sekolah/guru' },
    { name: 'Data Kelas', path: '/sma-testing-new/sekolah/kelas' },
    { name: 'Mata Pelajaran', path: '/sma-testing-new/sekolah/mapel' },
    { name: 'Jadwal Pelajaran', path: '/sma-testing-new/sekolah/jadwal' },
    { name: 'Absensi Siswa', path: '/sma-testing-new/sekolah/absensi' },
    { name: 'Nilai & Rapor', path: '/sma-testing-new/sekolah/nilai' },
    { name: 'Keuangan / SPP', path: '/sma-testing-new/sekolah/keuangan' },
    { name: 'Perpustakaan', path: '/sma-testing-new/sekolah/perpustakaan' },
    { name: 'Inventaris / Sarpras', path: '/sma-testing-new/sekolah/sarpras' },
    { name: 'Surat & Persuratan', path: '/sma-testing-new/sekolah/surat' },
    { name: 'Bimbingan Konseling', path: '/sma-testing-new/sekolah/bk' },
    { name: 'Ekstrakurikuler', path: '/sma-testing-new/sekolah/ekskul' },
    { name: 'Pengumuman / Berita', path: '/sma-testing-new/sekolah/pengumuman' },
    { name: 'Kalender Akademik', path: '/sma-testing-new/sekolah/kalender' },
    { name: 'Manajemen Pengguna', path: '/sma-testing-new/sekolah/pengguna' },
    { name: 'Pengaturan Sekolah', path: '/sma-testing-new/sekolah/pengaturan' },
    { name: 'Log Aktivitas / Audit', path: '/sma-testing-new/sekolah/log' }
  ];

  const results = [];

  for (let i = 0; i < routes.length; i++) {
    const r = routes[i];
    const url = 'http://localhost:5173' + r.path;
    let consoleErrors = [];
    let apiErrors = [];
    let status = 'OK';

    const consoleListener = msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    };
    const responseListener = response => {
      if (response.status() >= 400) {
        apiErrors.push(response.status() + ' ' + response.url());
      }
    };

    page.on('console', consoleListener);
    page.on('response', responseListener);

    try {
      const response = await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 });
      if (response) {
        const code = response.status();
        if (code >= 400) status = code.toString();
      }
      await new Promise(r => setTimeout(r, 1000));

      const doubleSidebar = await page.evaluate(() => {
        const sidebars = document.querySelectorAll('aside, .sidebar, [class*="sidebar"]');
        return sidebars.length > 1 ? 'Ya (' + sidebars.length + ')' : 'Tidak';
      });

      const slug = r.path.split('/').pop();
      const screenshotPath = `tmp-qa-screenshots/ok_${i + 1}_${slug}.png`;
      await page.screenshot({ path: screenshotPath, fullPage: true });

      const stats = fs.statSync(screenshotPath);
      results.push({
        index: i + 1,
        name: r.name,
        path: r.path,
        url: url,
        status: status,
        doubleSidebar: doubleSidebar,
        consoleErrors: consoleErrors,
        apiErrors: apiErrors,
        file: screenshotPath,
        sizeKB: (stats.size / 1024).toFixed(2)
      });
      console.log(`[OK] ${i+1}. ${r.name} -> ${stats.size} bytes`);
    } catch (err) {
      const slug = r.path.split('/').pop();
      const screenshotPath = `tmp-qa-screenshots/err_${i + 1}_${slug}.png`;
      let sizeKB = 0;
      try {
        await page.screenshot({ path: screenshotPath, fullPage: true });
        sizeKB = (fs.statSync(screenshotPath).size / 1024).toFixed(2);
      } catch(e) {}
      results.push({
        index: i + 1,
        name: r.name,
        path: r.path,
        url: url,
        status: 'Error: ' + err.message,
        doubleSidebar: 'Tidak',
        consoleErrors: consoleErrors,
        apiErrors: [err.message, ...apiErrors],
        file: screenshotPath,
        sizeKB: sizeKB
      });
      console.log(`[ERR] ${i+1}. ${r.name}: ${err.message}`);
    }

    page.off('console', consoleListener);
    page.off('response', responseListener);
  }

  fs.writeFileSync('tmp-qa-screenshots/results.json', JSON.stringify(results, null, 2));

  // Generate HTML Report with Base64 embedding
  let html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Laporan QA - Admin Sekolah / TU (sma-testing-new)</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 20px; background: #f8fafc; color: #1e293b; }
    h1 { text-align: center; color: #0f172a; margin-bottom: 5px; }
    p.subtitle { text-align: center; color: #64748b; margin-top: 0; margin-bottom: 30px; }
    .card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 30px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); overflow: hidden; page-break-inside: avoid; }
    .card-header { background: #f1f5f9; padding: 15px 20px; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; }
    .card-header h2 { margin: 0; font-size: 18px; color: #334155; }
    .badge { padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; }
    .badge-ok { background: #dcfce7; color: #166534; }
    .badge-err { background: #fee2e2; color: #991b1b; }
    .card-body { padding: 20px; }
    .meta-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 15px; font-size: 14px; background: #f8fafc; padding: 12px; border-radius: 6px; border: 1px solid #f1f5f9; }
    .meta-item strong { color: #475569; }
    .error-box { background: #fef2f2; border: 1px solid #fecaca; color: #991b1b; padding: 10px; border-radius: 6px; font-size: 13px; margin-bottom: 15px; white-space: pre-wrap; }
    .screenshot-container { text-align: center; background: #0f172a; border-radius: 6px; padding: 10px; }
    .screenshot-container img { max-width: 100%; height: auto; border-radius: 4px; border: 1px solid #334155; display: block; margin: 0 auto; }
  </style>
</head>
<body>
  <h1>Laporan QA Pengujian Modul Admin Sekolah / TU</h1>
  <p class="subtitle">Tenant: <code>sma-testing-new</code> | Tanggal: ${new Date().toISOString().split('T')[0]} | Total Modul: ${results.length}</p>
`;

  for (const item of results) {
    let imgBase64 = '';
    try {
      const bitmap = fs.readFileSync(item.file);
      imgBase64 = Buffer.from(bitmap).toString('base64');
    } catch(e) {}

    const hasErrors = item.consoleErrors.length > 0 || item.apiErrors.length > 0 || !item.status.startsWith('OK');
    const badgeClass = hasErrors ? 'badge-err' : 'badge-ok';
    const badgeText = hasErrors ? 'Perhatian / Error' : 'OK / Rendered';

    html += `
  <div class="card">
    <div class="card-header">
      <h2>${item.index}. ${item.name}</h2>
      <span class="badge ${badgeClass}">${badgeText}</span>
    </div>
    <div class="card-body">
      <div class="meta-grid">
        <div class="meta-item"><strong>Rute URL:</strong> <code>${item.path}</code></div>
        <div class="meta-item"><strong>Status HTTP:</strong> ${item.status}</div>
        <div class="meta-item"><strong>Double Sidebar:</strong> ${item.doubleSidebar}</div>
        <div class="meta-item"><strong>File & Ukuran:</strong> ${item.file} (${item.sizeKB} KB)</div>
      </div>`;

    if (item.consoleErrors.length > 0 || item.apiErrors.length > 0) {
      html += `
      <div class="error-box">
        <strong>Error Terdeteksi:</strong><br>
        ${item.consoleErrors.map(e => '[Console] ' + e).join('<br>')}<br>
        ${item.apiErrors.map(e => '[API] ' + e).join('<br>')}
      </div>`;
    }

    html += `
      <div class="screenshot-container">
        ${imgBase64 ? `<img src="data:image/png;base64,${imgBase64}" alt="${item.name}">` : '<p style="color:white">Screenshot tidak tersedia</p>'}
      </div>
    </div>
  </div>`;
  }

  html += `</body></html>`;

  fs.writeFileSync('tmp-qa-screenshots/laporan-qa.html', html);
  console.log('laporan-qa.html generated successfully.');

  // Generate PDF via Puppeteer
  const pdfPage = await browser.newPage();
  await pdfPage.setContent(html, { waitUntil: 'networkidle0' });
  await pdfPage.pdf({
    path: 'tmp-qa-screenshots/laporan-qa.pdf',
    format: 'A4',
    printBackground: true,
    margin: { top: '20px', bottom: '20px', left: '20px', right: '20px' }
  });
  console.log('laporan-qa.pdf generated successfully.');

  await browser.close();
  console.log('All QA tasks completed.');
})();
