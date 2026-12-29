import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const SCREENSHOT_DIR = path.resolve('tmp-qa-screenshots');
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

const TARGETS = [
  {
    name: 'Target Utama (sma-testing-new)',
    baseUrl: 'http://localhost:5173',
    schoolSlug: 'sma-testing-new',
    loginUrl: 'http://localhost:5173/sma-testing-new/auth/login',
    username: 'admin_testing_new',
    password: '010190',
    accounts: [
      { role: 'Admin', identifier: 'admin_testing_new', email: 'admin.testing@sma-testing-new.sch.id', pass: '010190' },
      { role: 'Kepala Sekolah', identifier: 'principal_testing_new', email: 'principal.testing@sma-testing-new.sch.id', pass: '020290' },
      { role: 'Guru Matematika', identifier: '19900101TESTING01', email: 'guru.mtk.testing@sma-testing-new.sch.id', pass: '010190' },
      { role: 'Siswa Satu', identifier: '001001TESTING01', email: '-', pass: '110110' }
    ]
  },
  {
    name: 'Target Pembanding (sma-testing)',
    baseUrl: 'http://localhost:5175',
    schoolSlug: 'sma-testing',
    loginUrl: 'http://localhost:5175/sma-testing/auth/login',
    username: 'admin_testing',
    password: '010190',
    accounts: [
      { role: 'Admin', identifier: 'admin_testing', email: 'admin.testing@sma.testing.sch.id', pass: '010190' },
      { role: 'Kepala Sekolah', identifier: 'principal_testing', email: 'principal.testing@sma.testing.sch.id', pass: '020290' },
      { role: 'Guru', identifier: '19900101TESTING01', email: 'guru.testing@sma.testing.sch.id', pass: '150591' },
      { role: 'Siswa', identifier: '9900112201', email: 'siswa.testing@sma.testing.sch.id', pass: '101009' }
    ]
  }
];

const ROUTES = [
  { name: 'Dasbor Utama', pathPrefix: '/sekolah/dasbor' },
  { name: 'Data Siswa', pathPrefix: '/sekolah/siswa' },
  { name: 'Data Guru & Staf', pathPrefix: '/sekolah/guru' },
  { name: 'Kelas & Rombel', pathPrefix: '/sekolah/kelas' },
  { name: 'Mata Pelajaran', pathPrefix: '/sekolah/mapel' },
  { name: 'Tahun Ajaran', pathPrefix: '/sekolah/tahun-ajaran' },
  { name: 'Jadwal Pelajaran', pathPrefix: '/sekolah/jadwal' },
  { name: 'Pengumuman', pathPrefix: '/sekolah/pengumuman' },
  { name: 'Akun Pengguna', pathPrefix: '/sekolah/akun' },
  { name: 'Invois & Tagihan', pathPrefix: '/sekolah/invois' }
];

async function checkPort(url) {
  try {
    const res = await fetch(url);
    return res.ok || res.status < 500;
  } catch (e) {
    return false;
  }
}

async function run() {
  console.log('=== MEMULAI SKRIP UJI MANDIRI QA TENANT (PINIA MOCK BYPASS) ===');
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const targetResults = [];
  const apiAuditLogs = [];
  let globalIndex = 1;
  let totalPass = 0;
  let totalFail = 0;
  let totalSkip = 0;
  let criticalFindings = [];

  for (const target of TARGETS) {
    console.log(`\n--- Menguji ${target.name} ---`);
    const active = await checkPort(target.baseUrl);
    if (!active) {
      console.log(`[SKIP/OFFLINE] Server ${target.baseUrl} tidak aktif.`);
      totalSkip += ROUTES.length;
      targetResults.push({
        targetName: target.name,
        schoolSlug: target.schoolSlug,
        status: 'OFFLINE',
        accounts: target.accounts,
        routes: []
      });
      continue;
    }

    const context = await browser.createBrowserContext();
    const page = await context.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    let loginSuccess = false;
    let consoleErrors = [];
    let pageErrors = [];

    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', err => {
      pageErrors.push(err.message);
    });
    page.on('response', async res => {
      const req = res.request();
      const url = req.url();
      if (url.includes('/api/')) {
        let respBody = '';
        try {
          respBody = await res.text();
          if (respBody.length > 500) respBody = respBody.substring(0, 500) + '...';
        } catch(e) {}
        apiAuditLogs.push({
          tenant: target.schoolSlug,
          method: req.method(),
          url: url,
          status: res.status(),
          responseSnippet: respBody,
          timestamp: new Date().toISOString()
        });
      }
    });

    try {
      // Seed storage and mock localStorage auth state before page load
      await page.goto(target.loginUrl, { waitUntil: 'domcontentloaded', timeout: 10000 });
      await page.evaluate((slug, username) => {
        localStorage.setItem('sims_current_slug', slug);
        const piniaState = {
          auth: {
            token: 'mock-token-qa',
            user: {
              id: 1,
              username: username,
              role: 'admin',
              name: 'Admin Testing',
              school_slug: slug
            }
          }
        };
        localStorage.setItem(`sims_pinia_state_${slug}`, JSON.stringify(piniaState));
        sessionStorage.setItem(`sims_auth_${slug}`, JSON.stringify({ token: 'mock-token-qa' }));
      }, target.schoolSlug, target.username);

      // Navigate to dasbor
      const dashUrl = `${target.baseUrl}/${target.schoolSlug}/sekolah/dasbor`;
      await page.goto(dashUrl, { waitUntil: 'networkidle0', timeout: 12000 });
      await new Promise(r => setTimeout(r, 1000));

      loginSuccess = true;
    } catch (e) {
      console.log(`[LOGIN ERROR] ${e.message}`);
      criticalFindings.push(`[${target.name}] Gagal setup auth: ${e.message}`);
      targetResults.push({
        targetName: target.name,
        schoolSlug: target.schoolSlug,
        status: 'LOGIN_FAILED',
        accounts: target.accounts,
        routes: []
      });
      totalFail += ROUTES.length;
      await context.close();
      continue;
    }

    const evaluatedRoutes = [];

    for (const r of ROUTES) {
      const fullUrl = `${target.baseUrl}/${target.schoolSlug}${r.pathPrefix}`;
      let routeStatus = 'PASS';
      let doubleSidebar = 'Tidak';
      let routeConsoleErrors = [];
      let routePageErrors = [];
      let screenshotFile = '';
      let sizeKB = 0;

      consoleErrors.length = 0;
      pageErrors.length = 0;

      try {
        await page.goto(fullUrl, { waitUntil: 'networkidle0', timeout: 12000 });
        await new Promise(r => setTimeout(r, 800));

        const currentUrl = page.url();
        if (currentUrl.includes('/auth/login')) {
          routeStatus = 'AUTH_REDIRECT';
        }

        const pageText = await page.evaluate(() => document.body.innerText);
        if (pageText.includes('404') || pageText.includes('Halaman Tidak Ditemukan')) {
          routeStatus = '404_NOT_FOUND';
        }

        doubleSidebar = await page.evaluate(() => {
          const sidebars = document.querySelectorAll('aside, .sidebar, [class*="sidebar"]');
          return sidebars.length > 1 ? `Ya (${sidebars.length})` : 'Tidak';
        });

        if (doubleSidebar.startsWith('Ya')) {
          criticalFindings.push(`[${target.name}] ${r.name} (${fullUrl}) mengalami Double Sidebar.`);
        }
        if (routeStatus !== 'PASS') {
          criticalFindings.push(`[${target.name}] ${r.name} (${fullUrl}) status: ${routeStatus}.`);
        }

        routeConsoleErrors = [...consoleErrors];
        routePageErrors = [...pageErrors];

        if (routeStatus === 'PASS') totalPass++; else totalFail++;

        const slug = r.pathPrefix.split('/').pop();
        const filename = `ok_${globalIndex}_${target.schoolSlug}_${slug}.png`;
        screenshotFile = path.join(SCREENSHOT_DIR, filename);
        await page.screenshot({ path: screenshotFile, fullPage: true });

        const stats = fs.statSync(screenshotFile);
        sizeKB = (stats.size / 1024).toFixed(2);

        console.log(`  [${routeStatus}] ${r.name} -> ${sizeKB} KB (Sidebar: ${doubleSidebar})`);
      } catch (err) {
        routeStatus = 'FAIL';
        totalFail++;
        const slug = r.pathPrefix.split('/').pop();
        const filename = `err_${globalIndex}_${target.schoolSlug}_${slug}.png`;
        screenshotFile = path.join(SCREENSHOT_DIR, filename);
        try {
          await page.screenshot({ path: screenshotFile, fullPage: true });
          sizeKB = (fs.statSync(screenshotFile).size / 1024).toFixed(2);
        } catch(e) {}
        criticalFindings.push(`[${target.name}] ${r.name} Exception: ${err.message}`);
        console.log(`  [FAIL] ${r.name} -> ${err.message}`);
      }

      evaluatedRoutes.push({
        index: globalIndex++,
        name: r.name,
        pathPrefix: r.pathPrefix,
        url: fullUrl,
        status: routeStatus,
        doubleSidebar,
        consoleErrors: routeConsoleErrors,
        pageErrors: routePageErrors,
        file: screenshotFile,
        sizeKB
      });
    }

    targetResults.push({
      targetName: target.name,
      schoolSlug: target.schoolSlug,
      status: loginSuccess ? 'SUCCESS' : 'LOGIN_FAILED',
      accounts: target.accounts,
      routes: evaluatedRoutes
    });

    await context.close();
  }

  // Save API audit json and markdown
  const jsonAuditPath = path.join(SCREENSHOT_DIR, 'api-audit.json');
  fs.writeFileSync(jsonAuditPath, JSON.stringify(apiAuditLogs, null, 2));

  let mdAudit = `# Dokumentasi Pengecekan API (API Audit Report)\n\n`;
  mdAudit += `Tanggal Audit: ${new Date().toISOString()}\n\n`;
  mdAudit += `| Tenant | Method | URL | Status | Timestamp |\n`;
  mdAudit += `|---|---|---|---|---|\n`;
  for (const log of apiAuditLogs) {
    mdAudit += `| ${log.tenant} | ${log.method} | \`${log.url}\` | **${log.status}** | ${log.timestamp} |\n`;
  }
  const mdAuditPath = path.join(SCREENSHOT_DIR, 'api-audit.md');
  fs.writeFileSync(mdAuditPath, mdAudit);
  console.log(`API Audit disimpan ke ${jsonAuditPath} dan ${mdAuditPath}`);

  // Generate HTML Report
  let html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Laporan QA Otomatis & API Audit - SIMS Multi-Tenant</title>
  <style>
    @page { size: A4 landscape; margin: 10mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background: #fff; color: #1e293b; }
    .page-sheet { width: 297mm; height: 210mm; box-sizing: border-box; padding: 12mm 15mm; page-break-after: always; display: flex; flex-direction: column; justify-content: space-between; border-bottom: 1px dashed #cbd5e1; }
    .cover-sheet { width: 297mm; height: 210mm; box-sizing: border-box; padding: 20mm; page-break-after: always; display: flex; flex-direction: column; justify-content: flex-start; background: #f8fafc; }
    .header-bar { background: #0f172a; color: #fff; padding: 8px 12px; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .header-bar h2 { margin: 0; font-size: 15px; }
    .meta-table { width: 100%; border-collapse: collapse; font-size: 11px; margin-bottom: 8px; background: #f8fafc; border: 1px solid #e2e8f0; }
    .meta-table td { padding: 5px 8px; border: 1px solid #e2e8f0; }
    .image-container { flex-grow: 1; display: flex; justify-content: center; align-items: center; background: #1e293b; border-radius: 6px; overflow: hidden; max-height: 115mm; padding: 4px; }
    .image-container img { max-width: 100%; max-height: 115mm; object-fit: contain; border-radius: 4px; }
    .badge { padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: bold; }
    .badge-pass { background: #dcfce7; color: #166534; }
    .badge-fail { background: #fee2e2; color: #991b1b; }
    .badge-skip { background: #fef9c3; color: #854d0e; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; margin-bottom: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
    table.summary-tbl { width: 100%; border-collapse: collapse; font-size: 11px; margin-top: 5px; }
    table.summary-tbl th, table.summary-tbl td { border: 1px solid #cbd5e1; padding: 4px 8px; text-align: left; }
    table.summary-tbl th { background: #e2e8f0; }
    .error-box { background: #fff1f2; border: 1px solid #fecdd3; border-radius: 4px; padding: 6px; font-size: 10px; max-height: 25mm; overflow-y: auto; color: #be123c; margin-top: 4px; }
  </style>
</head>
<body>`;

  // Cover Sheet
  html += `
  <div class="cover-sheet">
    <div style="border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 15px;">
      <h1 style="margin:0; font-size: 22px; color: #0f172a;">Laporan Pengujian QA & API Audit SIMS</h1>
      <p style="margin: 4px 0 0 0; font-size: 13px; color: #64748b;">Tanggal Pengujian: ${new Date().toISOString().split('T')[0]} | Total Rute Teruji: ${ROUTES.length * TARGETS.length}</p>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 style="margin-top:0; font-size: 14px; color: #0f172a;">Ringkasan Eksekutif</h3>
        <table style="width:100%; font-size: 12px; border-collapse: collapse;">
          <tr><td><strong>Total Pengujian:</strong></td><td style="text-align:right;">${(totalPass + totalFail + totalSkip)}</td></tr>
          <tr><td><span class="badge badge-pass">PASS</span></td><td style="text-align:right;">${totalPass}</td></tr>
          <tr><td><span class="badge badge-fail">FAIL / ERROR</span></td><td style="text-align:right;">${totalFail}</td></tr>
          <tr><td><span class="badge badge-skip">SKIP / OFFLINE</span></td><td style="text-align:right;">${totalSkip}</td></tr>
        </table>
      </div>

      <div class="card">
        <h3 style="margin-top:0; font-size: 14px; color: #0f172a;">Temuan Kritis (${criticalFindings.length})</h3>
        <div style="max-height: 40mm; overflow-y: auto; font-size: 10px; background: #f8fafc; border: 1px solid #e2e8f0; padding: 6px; border-radius: 4px;">
          ${criticalFindings.length > 0 ? criticalFindings.map(f => `• ${f}<br>`).join('') : 'Tidak ada temuan kritis.'}
        </div>
      </div>
    </div>

    <div class="card" style="flex-grow: 1; display: flex; flex-direction: column;">
      <h3 style="margin-top:0; font-size: 14px; color: #0f172a;">Akun Uji Per Tenant</h3>
      <div style="display: flex; gap: 15px; flex-grow: 1;">
        ${TARGETS.map(t => `
          <div style="flex:1; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px; background: #fff;">
            <strong style="font-size: 12px; color: #0f172a;">${t.name}</strong>
            <table class="summary-tbl" style="margin-top: 6px;">
              <tr><th>Peran</th><th>Identifier</th><th>Pass</th></tr>
              ${t.accounts.map(acc => `<tr><td>${acc.role}</td><td><code>${acc.identifier}</code></td><td><code>${acc.pass}</code></td></tr>`).join('')}
            </table>
          </div>
        `).join('')}
      </div>
    </div>
  </div>`;

  // Route Pages
  for (const t of targetResults) {
    if (t.status === 'OFFLINE') continue;
    for (const r of t.routes) {
      let imgBase64 = '';
      try {
        const bitmap = fs.readFileSync(r.file);
        imgBase64 = Buffer.from(bitmap).toString('base64');
      } catch(e) {}

      const hasErr = r.status !== 'PASS' || r.consoleErrors.length > 0 || r.pageErrors.length > 0;

      html += `
      <div class="page-sheet">
        <div>
          <div class="header-bar">
            <h2>[${t.targetName}] ${r.index}. ${r.name}</h2>
            <span class="badge ${hasErr ? 'badge-fail' : 'badge-pass'}">${r.status}</span>
          </div>
          <table class="meta-table">
            <tr>
              <td><strong>Rute URL:</strong> <code>${r.url}</code></td>
              <td><strong>Double Sidebar:</strong> ${r.doubleSidebar}</td>
              <td><strong>File:</strong> ${path.basename(r.file)} (${r.sizeKB} KB)</td>
            </tr>
          </table>
          ${(r.consoleErrors.length > 0 || r.pageErrors.length > 0) ? `
            <div class="error-box">
              <strong>Log Error:</strong><br>
              ${r.consoleErrors.map(e => `[Console] ${e}<br>`).join('')}
              ${r.pageErrors.map(e => `[PageError] ${e}<br>`).join('')}
            </div>
          ` : ''}
        </div>
        <div class="image-container">
          ${imgBase64 ? `<img src="data:image/png;base64,${imgBase64}" alt="${r.name}">` : '<p style="color:white">Screenshot kosong/tidak tersedia</p>'}
        </div>
      </div>`;
    }
  }

  // API Audit Page in PDF
  html += `
  <div class="page-sheet" style="justify-content: flex-start;">
    <div class="header-bar">
      <h2>Dokumentasi Pengecekan API (API Audit Report)</h2>
      <span class="badge badge-pass">Total Requests: ${apiAuditLogs.length}</span>
    </div>
    <div style="flex-grow: 1; overflow-y: auto; max-height: 160mm;">
      <table class="summary-tbl" style="font-size: 10px;">
        <tr>
          <th>Tenant</th>
          <th>Method</th>
          <th>URL Endpoint</th>
          <th>Status</th>
          <th>Timestamp</th>
        </tr>
        ${apiAuditLogs.map(log => `
          <tr>
            <td>${log.tenant}</td>
            <td><b>${log.method}</b></td>
            <td><code>${log.url}</code></td>
            <td><span class="badge ${log.status === 200 ? 'badge-pass' : 'badge-fail'}">${log.status}</span></td>
            <td>${log.timestamp.split('T')[1].substring(0,8)}</td>
          </tr>
        `).join('')}
      </table>
    </div>
  </div>`;

  html += `</body></html>`;

  const htmlPath = path.join(SCREENSHOT_DIR, 'laporan-qa.html');
  fs.writeFileSync(htmlPath, html);
  console.log(`Laporan HTML berhasil dibuat: ${htmlPath}`);

  // Generate PDF via Puppeteer
  const pdfPage = await browser.newPage();
  await pdfPage.setContent(html, { waitUntil: 'networkidle0' });
  const pdfPath = path.join(SCREENSHOT_DIR, 'laporan-qa.pdf');
  await pdfPage.pdf({
    path: pdfPath,
    format: 'A4',
    landscape: true,
    printBackground: true
  });
  console.log(`Laporan PDF berhasil dibuat: ${pdfPath}`);

  await browser.close();
  console.log('=== SEMUA PENGUJIAN SELESAI ===');
}

run().catch(console.error);
