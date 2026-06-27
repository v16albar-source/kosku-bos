/**
 * KOSKU ADMIN – app.js
 * Sistem Informasi Pembayaran Kos (Pemilik/Admin)
 */

/* ============================================================
   DATA
   ============================================================ */
const LAYERS = [
  { id: 'login',     label: '1. Login',           icon: 'ti-login' },
  { id: 'dashboard', label: '2. Dashboard',        icon: 'ti-layout-dashboard' },
  { id: 'penghuni',  label: '3. Data Penghuni',    icon: 'ti-users' },
  { id: 'kamar',     label: '4. Data Kamar',       icon: 'ti-door' },
  { id: 'cash',      label: '5. Input Cash',       icon: 'ti-cash' },
  { id: 'transfer',  label: '6. Verif Transfer',   icon: 'ti-transfer' },
  { id: 'laporan',   label: '7. Lap. Bayar',       icon: 'ti-report' },
  { id: 'tunggakan', label: '8. Lap. Tunggakan',   icon: 'ti-alert-circle' },
  { id: 'keluar',    label: '9. Penghuni Keluar',  icon: 'ti-door-exit' },
  { id: 'pindah',    label: '10. Pindah Kamar',    icon: 'ti-arrows-transfer-down' },
  { id: 'notif',     label: '11. Notifikasi',      icon: 'ti-bell' },
  { id: 'profil',    label: '12. Profil',          icon: 'ti-user-circle' },
  { id: 'pengaturan',label: '13. Pengaturan',      icon: 'ti-settings' },
  { id: 'infobayar', label: '14. Info Bayar',      icon: 'ti-credit-card' },
  { id: 'peraturan', label: '15. Peraturan Kos',   icon: 'ti-clipboard-list' },
];

const SIDEBAR_ITEMS = [
  { icon: 'ti-layout-dashboard', label: 'Dashboard',               layer: 'dashboard' },
  { icon: 'ti-users',            label: 'Data Penghuni',            layer: 'penghuni' },
  { icon: 'ti-door',             label: 'Data Kamar',               layer: 'kamar' },
  { icon: 'ti-cash',             label: 'Input Pembayaran',         layer: 'cash' },
  { icon: 'ti-transfer',         label: 'Verifikasi Transfer',      layer: 'transfer' },
  { icon: 'ti-report',           label: 'Laporan Pembayaran',       layer: 'laporan' },
  { icon: 'ti-alert-circle',     label: 'Laporan Tunggakan',        layer: 'tunggakan' },
  { icon: 'ti-door-exit',        label: 'Data Penghuni Keluar',     layer: 'keluar' },
  { icon: 'ti-bell',             label: 'Notifikasi',               layer: 'notif' },
  { icon: 'ti-user-circle',      label: 'Profil',                   layer: 'profil' },
  { icon: 'ti-settings',         label: 'Pengaturan',               layer: 'pengaturan' },
  { icon: 'ti-logout',           label: 'Logout',                   layer: null },
];

const PERATURAN = [
  'Pembayaran kos dilakukan pada tanggal pertama setiap bulan.',
  'Keterlambatan pembayaran dikenakan denda Rp 10.000 per hari.',
  'Tamu menginap wajib melapor kepada pemilik kos.',
  'Dilarang membuat keributan setelah pukul 22.00 WIB.',
  'Menjaga kebersihan kamar dan lingkungan kos.',
  'Dilarang membawa barang terlarang.',
  'Kerusakan fasilitas akibat kelalaian penghuni menjadi tanggung jawab penghuni.',
  'Penghuni wajib menjaga keamanan dan kenyamanan bersama.',
];

/* ============================================================
   HELPERS
   ============================================================ */
const badge = (text, type) => `<span class="badge badge-${type}">${text}</span>`;
const btn   = (icon, cls = 'btn-secondary') =>
  `<button class="btn btn-sm ${cls}"><i class="ti ${icon}" aria-hidden="true"></i></button>`;
const rowActions = () =>
  `<div class="row-action">${btn('ti-edit')}${btn('ti-trash','btn-sm')} </div>`.replace(
    'btn-sm btn-sm','btn-sm" style="background:#FEE2E2;color:#991B1B'
  );

/* ============================================================
   SIDEBAR
   ============================================================ */
function buildSidebar(activeLayer) {
  const items = SIDEBAR_ITEMS.map(s => `
    <div class="sidebar-item${s.layer === activeLayer ? ' active' : ''}"
         data-layer="${s.layer || ''}" onclick="handleSidebarClick(this)">
      <i class="ti ${s.icon}" aria-hidden="true"></i>
      <span>${s.label}</span>
    </div>`).join('');

  return `<div class="sidebar">
    <div class="sidebar-logo">
      <img src="assets/img/logo.svg" alt="KOSKU">
      <span>Pemilik Kos</span>
    </div>
    ${items}
  </div>`;
}

function handleSidebarClick(el) {
  const layer = el.dataset.layer;
  if (layer) switchLayer(layer);
}

/* ============================================================
   SHELL WRAPPER
   ============================================================ */
function shell(title, activeLayer, content) {
  return `<div class="shell">
    ${buildSidebar(activeLayer)}
    <div class="main">
      <div class="topbar">
        <h2>${title}</h2>
        <div class="topbar-user">
          <i class="ti ti-bell" style="font-size:16px;cursor:pointer" aria-hidden="true"></i>
          <span>Pemilik Kos</span>
          <div class="avatar" style="width:30px;height:30px;font-size:11px">PK</div>
        </div>
      </div>
      <div class="content">${content}</div>
    </div>
  </div>`;
}

/* ============================================================
   PAGE TEMPLATES
   ============================================================ */
const PAGES = {

  /* ------ 1. LOGIN ------ */
  login: `<div class="login-wrap">
    <div class="login-container">
      <div class="login-illustration">
        <img src="assets/img/login-illustration.svg" alt="KOSKU Illustration">
      </div>
      <div class="login-card">
        <div class="login-logo"><i class="ti ti-home" aria-hidden="true"></i></div>
        <div class="login-title">Sistem Informasi Pembayaran Kos</div>
        <div class="login-subtitle">Login Pemilik (Admin)</div>
        <div class="form-group">
          <label>Username / Email</label>
          <div class="input-icon-wrap">
            <i class="ti ti-user input-icon" aria-hidden="true"></i>
            <input class="form-control" placeholder="Username / Email">
          </div>
        </div>
        <div class="form-group">
          <label>Password</label>
          <div class="input-icon-wrap">
            <i class="ti ti-lock input-icon" aria-hidden="true"></i>
            <input class="form-control" type="password" placeholder="Password">
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;font-size:12px">
          <label style="display:flex;align-items:center;gap:5px;cursor:pointer">
            <input type="checkbox"> Ingat saya
          </label>
          <a href="#">Lupa password?</a>
        </div>
        <button class="btn btn-primary btn-lg" style="width:100%" onclick="switchLayer('dashboard')">Masuk</button>
        <div style="text-align:center;font-size:11px;color:var(--text-muted);margin-top:14px">
          <i class="ti ti-shield-check" aria-hidden="true"></i> Sistem aman dan terpercaya
        </div>
      </div>
    </div>
  </div>`,

  /* ------ 2. DASHBOARD ------ */
  dashboard: shell('Dashboard', 'dashboard', `
    <div class="grid4" style="margin-bottom:16px">
      <div class="stat-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <div class="stat-label">Total Penghuni</div>
            <div class="stat-num">32</div>
            <div class="stat-sub">Orang</div>
          </div>
          <div class="stat-icon" style="background:#EDE9FE;color:#5B21B6">
            <i class="ti ti-users" aria-hidden="true"></i>
          </div>
        </div>
      </div>
      <div class="stat-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <div class="stat-label">Kamar Terisi</div>
            <div class="stat-num">24</div>
            <div class="stat-sub">Kamar</div>
          </div>
          <div class="stat-icon" style="background:#DBEAFE;color:#1E40AF">
            <i class="ti ti-door" aria-hidden="true"></i>
          </div>
        </div>
      </div>
      <div class="stat-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <div class="stat-label">Kamar Kosong</div>
            <div class="stat-num">8</div>
            <div class="stat-sub">Kamar</div>
          </div>
          <div class="stat-icon" style="background:#FEF3C7;color:#92400E">
            <i class="ti ti-door-off" aria-hidden="true"></i>
          </div>
        </div>
      </div>
      <div class="stat-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <div class="stat-label">Total Tagihan Bulan Ini</div>
            <div class="stat-num" style="font-size:17px">Rp 12.500.000</div>
          </div>
          <div class="stat-icon" style="background:#D1FAE5;color:#065F46">
            <i class="ti ti-currency-dollar" aria-hidden="true"></i>
          </div>
        </div>
      </div>
    </div>
    <div class="grid2" style="margin-bottom:14px">
      <div class="card">
        <h3>Ringkasan Pembayaran Bulan Ini</h3>
        <div style="display:flex;gap:14px;align-items:center">
          <div class="donut-ring">70%</div>
          <div>
            <div style="display:flex;align-items:center;gap:7px;margin-bottom:6px">
              <div style="width:11px;height:11px;background:var(--primary);border-radius:3px"></div>
              <span style="font-size:12px;color:var(--text-secondary)">Lunas &nbsp;<strong>Rp 8.750.000</strong></span>
            </div>
            <div style="display:flex;align-items:center;gap:7px">
              <div style="width:11px;height:11px;background:var(--border);border-radius:3px"></div>
              <span style="font-size:12px;color:var(--text-secondary)">Belum &nbsp;<strong>Rp 3.750.000</strong></span>
            </div>
            <div style="margin-top:8px;font-size:11px;color:var(--text-muted)">Belum Lunas: 7 Penghuni</div>
          </div>
        </div>
      </div>
      <div class="card">
        <h3>Notifikasi Terbaru</h3>
        <div class="notif-item">
          <div class="notif-dot" style="background:#059669"></div>
          <div><div class="notif-text">Siti Asyah melakukan pembayaran</div><div class="notif-time">15/05/2024 10:15</div></div>
        </div>
        <div class="notif-item">
          <div class="notif-dot" style="background:#DC2626"></div>
          <div><div class="notif-text">Andi Saputra telat bayar 3 hari</div><div class="notif-time">15/05/2024 09:00</div></div>
        </div>
        <div class="notif-item">
          <div class="notif-dot" style="background:#D97706"></div>
          <div><div class="notif-text">Dewi Lestari upload bukti pembayaran</div><div class="notif-time">15/05/2024 08:45</div></div>
        </div>
        <div style="margin-top:10px">
          <a href="#" onclick="switchLayer('notif');return false;" style="font-size:12px">Lihat semua notifikasi →</a>
        </div>
      </div>
    </div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <h3 style="margin:0">Transfer Menunggu Verifikasi</h3>
        ${badge('2 Transaksi','yellow')}
      </div>
      <table class="tbl">
        <thead><tr><th>Nama</th><th>Kamar</th><th>Jumlah</th><th>Waktu</th><th>Aksi</th></tr></thead>
        <tbody>
          <tr><td>Rina Handayani</td><td>A4</td><td>Rp 500.000</td><td>15/05 08:20</td>
              <td><div class="row-action"><button class="btn btn-sm btn-green">✓</button><button class="btn btn-sm btn-secondary">✕</button></div></td></tr>
          <tr><td>Dewi Lestari</td><td>B4</td><td>Rp 500.000</td><td>15/05 08:45</td>
              <td><div class="row-action"><button class="btn btn-sm btn-green">✓</button><button class="btn btn-sm btn-secondary">✕</button></div></td></tr>
        </tbody>
      </table>
    </div>`),

  /* ------ 3. DATA PENGHUNI ------ */
  penghuni: shell('Data Penghuni', 'penghuni', `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
      <div class="input-icon-wrap">
        <i class="ti ti-search input-icon" aria-hidden="true"></i>
        <input class="form-control" style="padding-left:32px;width:230px" placeholder="Cari nama penghuni...">
      </div>
      <button class="btn btn-primary"><i class="ti ti-plus" aria-hidden="true"></i> Tambah Penghuni</button>
    </div>
    <div class="card">
      <table class="tbl">
        <thead><tr><th>No</th><th>Foto</th><th>Nama</th><th>No HP</th><th>Kamar</th><th>Tgl Masuk</th><th>Status</th><th>Aksi</th></tr></thead>
        <tbody>
          <tr><td>1</td><td><div class="avatar">BS</div></td><td>Budi Santoso</td><td>0812345678</td><td>A1</td><td>01/01/2024</td><td>${badge('Aktif','green')}</td><td><div class="row-action">${btn('ti-edit')}${btn('ti-trash','btn-sm" style="background:#FEE2E2;color:#991B1B"')}</div></td></tr>
          <tr><td>2</td><td><div class="avatar" style="background:#059669">SA</div></td><td>Siti Aisyah</td><td>0812345679</td><td>A2</td><td>05/01/2024</td><td>${badge('Aktif','green')}</td><td><div class="row-action">${btn('ti-edit')}${btn('ti-trash','btn-sm" style="background:#FEE2E2;color:#991B1B"')}</div></td></tr>
          <tr><td>3</td><td><div class="avatar" style="background:#D97706">AS</div></td><td>Andi Saputra</td><td>0812345680</td><td>B3</td><td>10/01/2024</td><td>${badge('Tunggakan','red')}</td><td><div class="row-action">${btn('ti-edit')}${btn('ti-trash','btn-sm" style="background:#FEE2E2;color:#991B1B"')}</div></td></tr>
          <tr><td>4</td><td><div class="avatar" style="background:#DC2626">DL</div></td><td>Dewi Lestari</td><td>0812345681</td><td>B4</td><td>15/01/2024</td><td>${badge('Menunggu','yellow')}</td><td><div class="row-action">${btn('ti-edit')}${btn('ti-trash','btn-sm" style="background:#FEE2E2;color:#991B1B"')}</div></td></tr>
          <tr><td>5</td><td><div class="avatar" style="background:#7C3AED">FN</div></td><td>Fajar Nugroho</td><td>0812345682</td><td>A3</td><td>20/01/2024</td><td>${badge('Aktif','green')}</td><td><div class="row-action">${btn('ti-edit')}${btn('ti-trash','btn-sm" style="background:#FEE2E2;color:#991B1B"')}</div></td></tr>
        </tbody>
      </table>
      <div class="pagination">
        <button class="btn btn-sm btn-secondary">‹</button>
        <button class="btn btn-sm btn-primary">1</button>
        <button class="btn btn-sm btn-secondary">2</button>
        <button class="btn btn-sm btn-secondary">›</button>
      </div>
    </div>`),

  /* ------ 4. DATA KAMAR ------ */
  kamar: shell('Data Kamar', 'kamar', `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
      <div class="input-icon-wrap">
        <i class="ti ti-search input-icon" aria-hidden="true"></i>
        <input class="form-control" style="padding-left:32px;width:230px" placeholder="Cari kamar...">
      </div>
      <button class="btn btn-primary"><i class="ti ti-plus" aria-hidden="true"></i> Tambah Kamar</button>
    </div>
    <div class="card">
      <table class="tbl">
        <thead><tr><th>No</th><th>Nomor Kamar</th><th>Tipe Kamar</th><th>Harga / Bulan</th><th>Status</th><th>Aksi</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>A1</td><td>Standar</td><td>Rp 500.000</td><td>${badge('Terisi','blue')}</td><td><div class="row-action">${btn('ti-edit')}${btn('ti-trash','btn-sm" style="background:#FEE2E2;color:#991B1B"')}</div></td></tr>
          <tr><td>2</td><td>A2</td><td>Standar</td><td>Rp 500.000</td><td>${badge('Terisi','blue')}</td><td><div class="row-action">${btn('ti-edit')}${btn('ti-trash','btn-sm" style="background:#FEE2E2;color:#991B1B"')}</div></td></tr>
          <tr><td>3</td><td>A3</td><td>Standar</td><td>Rp 500.000</td><td>${badge('Kosong','yellow')}</td><td><div class="row-action">${btn('ti-edit')}${btn('ti-trash','btn-sm" style="background:#FEE2E2;color:#991B1B"')}</div></td></tr>
          <tr><td>4</td><td>B1</td><td>VIP</td><td>Rp 700.000</td><td>${badge('Terisi','blue')}</td><td><div class="row-action">${btn('ti-edit')}${btn('ti-trash','btn-sm" style="background:#FEE2E2;color:#991B1B"')}</div></td></tr>
          <tr><td>5</td><td>B2</td><td>VIP</td><td>Rp 700.000</td><td>${badge('Perbaikan','red')}</td><td><div class="row-action">${btn('ti-edit')}${btn('ti-trash','btn-sm" style="background:#FEE2E2;color:#991B1B"')}</div></td></tr>
        </tbody>
      </table>
    </div>`),

  /* ------ 5. INPUT CASH ------ */
  cash: shell('Input Pembayaran (Cash)', 'cash', `
    <div style="max-width:480px">
      <div class="card">
        <h3>Input Pembayaran (Cash)</h3>
        <div class="form-group"><label>Pilih Penghuni</label>
          <select class="form-control"><option>Pilih penghuni</option><option>Budi Santoso – A1</option><option>Siti Aisyah – A2</option></select></div>
        <div class="form-group"><label>Kamar</label><input class="form-control" value="A1 – Budi Santoso" readonly></div>
        <div class="form-group"><label>Bulan</label><select class="form-control"><option>Mei 2024</option></select></div>
        <div class="form-group"><label>Jumlah Tagihan</label><input class="form-control" value="Rp 500.000" readonly></div>
        <div class="form-group"><label>Jumlah Bayar</label><input class="form-control" value="Rp 500.000"></div>
        <div class="form-group"><label>Tanggal Bayar</label><input class="form-control" type="date" value="2024-05-15"></div>
        <div class="form-group"><label>Metode Pembayaran</label><select class="form-control"><option>Cash</option></select></div>
        <div class="form-group"><label>Keterangan</label><input class="form-control" value="Pembayaran cash"></div>
        <div style="display:flex;gap:8px;margin-top:4px">
          <button class="btn btn-secondary" style="flex:1">Batal</button>
          <button class="btn btn-primary" style="flex:1">Simpan</button>
        </div>
      </div>
    </div>`),

  /* ------ 6. VERIF TRANSFER ------ */
  transfer: shell('Verifikasi Pembayaran (Transfer)', 'transfer', `
    <div class="grid3" style="margin-bottom:16px">
      <div class="stat-card"><div class="stat-label">Menunggu Verifikasi</div><div class="stat-num">8</div></div>
      <div class="stat-card" style="border-left:3px solid #059669"><div class="stat-label">Terverifikasi</div><div class="stat-num" style="color:#059669">15</div></div>
      <div class="stat-card" style="border-left:3px solid #DC2626"><div class="stat-label">Ditolak</div><div class="stat-num" style="color:#DC2626">2</div></div>
    </div>
    <div class="card">
      <table class="tbl">
        <thead><tr><th>No</th><th>Nama Penghuni</th><th>Kamar</th><th>Bulan</th><th>Jumlah</th><th>Metode</th><th>Tgl Upload</th><th>Aksi</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Dewi Lestari</td><td>B4</td><td>Mei 2024</td><td>Rp 500.000</td><td>Transfer</td><td>15/05 08:45</td><td><div class="row-action"><button class="btn btn-sm btn-green">✓</button><button class="btn btn-sm" style="background:#FEE2E2;color:#991B1B">✕</button></div></td></tr>
          <tr><td>2</td><td>Fajar Nugroho</td><td>A3</td><td>Mei 2024</td><td>Rp 500.000</td><td>Transfer</td><td>15/05 08:30</td><td><div class="row-action"><button class="btn btn-sm btn-green">✓</button><button class="btn btn-sm" style="background:#FEE2E2;color:#991B1B">✕</button></div></td></tr>
          <tr><td>3</td><td>Andi Saputra</td><td>B3</td><td>Mei 2024</td><td>Rp 500.000</td><td>Transfer</td><td>15/05 07:50</td><td><div class="row-action"><button class="btn btn-sm btn-green">✓</button><button class="btn btn-sm" style="background:#FEE2E2;color:#991B1B">✕</button></div></td></tr>
          <tr><td>4</td><td>Siti Aisyah</td><td>A2</td><td>Mei 2024</td><td>Rp 500.000</td><td>Transfer</td><td>15/05 07:30</td><td><div class="row-action"><button class="btn btn-sm btn-green">✓</button><button class="btn btn-sm" style="background:#FEE2E2;color:#991B1B">✕</button></div></td></tr>
        </tbody>
      </table>
    </div>`),

  /* ------ 7. LAPORAN BAYAR ------ */
  laporan: shell('Laporan Pembayaran', 'laporan', `
    <div class="card" style="margin-bottom:14px">
      <div style="display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap">
        <div class="form-group" style="margin:0"><label>Bulan</label><select class="form-control" style="width:110px"><option>Mei</option></select></div>
        <div class="form-group" style="margin:0"><label>Tahun</label><select class="form-control" style="width:90px"><option>2024</option></select></div>
        <div class="form-group" style="margin:0"><label>Metode</label><select class="form-control" style="width:110px"><option>Semua</option></select></div>
        <button class="btn btn-primary">Tampilkan</button>
        <button class="btn" style="background:#059669;color:#fff"><i class="ti ti-file-spreadsheet" aria-hidden="true"></i> Export Excel</button>
      </div>
    </div>
    <div style="margin-bottom:10px;font-size:13.5px;font-weight:600">Total Pemasukan: <span style="color:var(--primary)">Rp 8.750.000</span></div>
    <div class="card">
      <table class="tbl">
        <thead><tr><th>No</th><th>Metode</th><th>Jumlah Transaksi</th><th>Total Pemasukan</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Cash</td><td>8</td><td>Rp 4.000.000</td></tr>
          <tr><td>2</td><td>Transfer</td><td>15</td><td>Rp 4.750.000</td></tr>
        </tbody>
      </table>
    </div>`),

  /* ------ 8. TUNGGAKAN ------ */
  tunggakan: shell('Laporan Tunggakan', 'tunggakan', `
    <div class="card" style="margin-bottom:14px">
      <div style="display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap">
        <div class="form-group" style="margin:0"><label>Bulan</label><select class="form-control" style="width:110px"><option>Mei</option></select></div>
        <div class="form-group" style="margin:0"><label>Tahun</label><select class="form-control" style="width:90px"><option>2024</option></select></div>
        <button class="btn btn-primary">Tampilkan</button>
      </div>
    </div>
    <div style="margin-bottom:10px;font-size:13.5px;font-weight:600;color:#DC2626">Total Tunggakan: Rp 2.000.000 (4 Penghuni)</div>
    <div class="card">
      <table class="tbl">
        <thead><tr><th>No</th><th>Nama Penghuni</th><th>Kamar</th><th>Tunggakan</th><th>Telat (Hari)</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Andi Saputra</td><td>B3</td><td>Rp 500.000</td><td>${badge('5','red')}</td></tr>
          <tr><td>2</td><td>Rina Handayani</td><td>A4</td><td>Rp 500.000</td><td>${badge('4','yellow')}</td></tr>
          <tr><td>3</td><td>Joko Prasetyo</td><td>B2</td><td>Rp 500.000</td><td>${badge('3','yellow')}</td></tr>
          <tr><td>4</td><td>Dinda Lestari</td><td>C1</td><td>Rp 500.000</td><td>${badge('2','blue')}</td></tr>
        </tbody>
      </table>
    </div>`),

  /* ------ 9. PENGHUNI KELUAR ------ */
  keluar: shell('Data Penghuni Keluar', 'keluar', `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
      <div class="input-icon-wrap">
        <i class="ti ti-search input-icon" aria-hidden="true"></i>
        <input class="form-control" style="padding-left:32px;width:230px" placeholder="Cari nama penghuni...">
      </div>
    </div>
    <div class="card">
      <table class="tbl">
        <thead><tr><th>No</th><th>Nama Penghuni</th><th>Kamar</th><th>Tgl Masuk</th><th>Tgl Keluar</th><th>Alasan Keluar</th><th>Aksi</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Ahmad Hermawan</td><td>C1</td><td>01/10/2023</td><td>01/01/2024</td><td>Pindah Kerja</td><td>${btn('ti-eye')}</td></tr>
          <tr><td>2</td><td>Linda Wati</td><td>A2</td><td>05/06/2023</td><td>28/01/2024</td><td>Pulang Kampung</td><td>${btn('ti-eye')}</td></tr>
          <tr><td>3</td><td>Wahyu Setiawan</td><td>B1</td><td>10/08/2023</td><td>10/02/2024</td><td>Ekonomi</td><td>${btn('ti-eye')}</td></tr>
          <tr><td>4</td><td>Mega Sari</td><td>D2</td><td>01/09/2023</td><td>25/03/2024</td><td>Pindah Kerja</td><td>${btn('ti-eye')}</td></tr>
          <tr><td>5</td><td>Yoga Pratama</td><td>A3</td><td>15/06/2023</td><td>28/03/2024</td><td>Kerja di Luar Kota</td><td>${btn('ti-eye')}</td></tr>
        </tbody>
      </table>
      <div class="pagination">
        <button class="btn btn-sm btn-secondary">‹</button>
        <button class="btn btn-sm btn-primary">1</button>
        <button class="btn btn-sm btn-secondary">2</button>
        <button class="btn btn-sm btn-secondary">›</button>
      </div>
    </div>`),

  /* ------ 10. PINDAH ------ */
  pindah: shell('Keluar / Pindah Penghuni', 'keluar', `
    <div style="max-width:480px">
      <div class="card">
        <h3>Keluar / Pindah Penghuni</h3>
        <div class="form-group"><label>Pilih Penghuni</label>
          <select class="form-control"><option>Siti Aisyah (A2)</option><option>Budi Santoso (A1)</option></select></div>
        <div class="form-group"><label>Tanggal Masuk</label><input class="form-control" value="05/01/2024" readonly></div>
        <div class="form-group"><label>Tanggal Keluar</label><input class="form-control" type="date" value="2024-05-15"></div>
        <div class="form-group"><label>Alasan Keluar</label>
          <select class="form-control"><option>Pindah Kerja</option><option>Pulang Kampung</option><option>Ekonomi</option></select></div>
        <div class="form-group"><label>Kondisi Kamar</label>
          <select class="form-control"><option>Baik</option><option>Ada Kerusakan</option></select></div>
        <div class="form-group"><label>Catatan</label>
          <textarea class="form-control" rows="2" style="resize:none">Kunci sudah dikembalikan.</textarea></div>
        <div style="display:flex;gap:8px;margin-top:4px">
          <button class="btn btn-secondary" style="flex:1">Batal</button>
          <button class="btn btn-primary" style="flex:1">Simpan &amp; Keluar</button>
        </div>
      </div>
    </div>`),

  /* ------ 11. NOTIFIKASI ------ */
  notif: shell('Notifikasi', 'notif', `
    <div class="card">
      <h3>Semua Notifikasi</h3>
      ${[
        ['#059669', 'Dewi Lestari upload bukti pembayaran.', '15/05/2024 08:45'],
        ['#059669', 'Siti Aisyah melakukan pembayaran cash.', '15/05/2024 07:55'],
        ['#DC2626', 'Andi Saputra telat bayar 3 hari.', '15/05/2024 07:30'],
        ['#059669', 'Fajar Nugroho upload bukti pembayaran.', '14/05/2024 21:10'],
        ['#4F46E5', 'Pembayaran dari Rina Handayani telah diverifikasi.', '14/05/2024 19:05'],
        ['#D97706', 'Joko Prasetyo belum membayar untuk bulan ini.', '13/05/2024 09:00'],
      ].map(([c,t,d]) => `
        <div class="notif-item">
          <div class="notif-dot" style="background:${c}"></div>
          <div><div class="notif-text">${t}</div><div class="notif-time">${d}</div></div>
        </div>`).join('')}
    </div>`),

  /* ------ 12. PROFIL ------ */
  profil: shell('Profil', 'profil', `
    <div style="max-width:400px">
      <div class="card">
        <div style="text-align:center;margin-bottom:18px">
          <div style="width:76px;height:76px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;color:#fff;font-size:26px;font-weight:700;margin:0 auto 10px">BS</div>
          <div style="font-size:16px;font-weight:600">Budi Santoso</div>
          <div style="font-size:12px;color:var(--text-muted)">Pemilik Kos</div>
        </div>
        <div class="section-title">Profil Pemilik Kos</div>
        <div class="info-row"><span class="info-key">Nama Lengkap</span><span class="info-val">Budi Santoso</span></div>
        <div class="info-row"><span class="info-key">Username</span><span class="info-val">pemilikkos</span></div>
        <div class="info-row"><span class="info-key">Email</span><span class="info-val">budi@email.com</span></div>
        <div class="info-row"><span class="info-key">No. HP</span><span class="info-val">08123456780</span></div>
        <button class="btn btn-primary" style="width:100%;margin-top:16px">Ubah Password</button>
      </div>
    </div>`),

  /* ------ 13. PENGATURAN ------ */
  pengaturan: shell('Pengaturan', 'pengaturan', `
    <div style="max-width:500px">
      ${[
        ['Informasi Kos','Nama dan Alamat Kos'],
        ['Informasi Pembayaran','Akun rekening &amp; metode pembayaran'],
        ['Peraturan Kos','Kelola peraturan kos'],
        ['Laporan Pembayaran','Unduh laporan keuangan'],
        ['Notifikasi','Atur preferensi notifikasi'],
        ['Backup Data','Backup data sistem'],
      ].map(([title, sub]) => `
        <div class="card" style="margin-bottom:10px">
          <div class="section-title">${title}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;cursor:pointer">
            <span style="font-size:13px">${sub}</span>
            <i class="ti ti-chevron-right" style="color:var(--text-muted)" aria-hidden="true"></i>
          </div>
        </div>`).join('')}
    </div>`),

  /* ------ 14. INFO BAYAR ------ */
  infobayar: shell('Informasi Pembayaran', 'pengaturan', `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
      <div style="font-size:14px;font-weight:600">Informasi Pembayaran untuk Penghuni</div>
      <button class="btn btn-primary"><i class="ti ti-plus" aria-hidden="true"></i> Tambah Rekening</button>
    </div>
    <div class="card">
      <table class="tbl">
        <thead><tr><th>Metode Pembayaran</th><th>Atas Nama</th><th>Nomor / ID</th><th>Status</th><th>Aksi</th></tr></thead>
        <tbody>
          ${[
            ['#003087','BCA','BCA','1234 5678 9012 3456'],
            ['#F37321','BRI','BRI','5678 9012 3456 7890'],
            ['#00A0E3','DANA','DANA','0813 3456 7890'],
            ['#009933','OVO','OVO','0812 3456 7890'],
            ['#EE4040','GP','GoPay','0812 3456 7890'],
          ].map(([c,ab,name,num]) => `
            <tr>
              <td><div style="display:flex;align-items:center;gap:8px">
                <div style="width:24px;height:24px;background:${c};border-radius:4px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:7px;font-weight:700">${ab}</div>
                ${name}
              </div></td>
              <td>Budi Santoso</td>
              <td>${num}</td>
              <td>${badge('Aktif','green')}</td>
              <td><div class="row-action">${btn('ti-edit')}${btn('ti-trash','btn-sm" style="background:#FEE2E2;color:#991B1B"')}</div></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`),

  /* ------ 15. PERATURAN KOS ------ */
  peraturan: shell('Peraturan Kos', 'pengaturan', `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
      <div style="font-size:14px;font-weight:600">Peraturan Kos</div>
      <button class="btn btn-primary"><i class="ti ti-plus" aria-hidden="true"></i> Tambah Peraturan</button>
    </div>
    <div class="card">
      ${PERATURAN.map((r,i) => `
        <div style="display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--border)">
          <span style="min-width:24px;height:24px;background:var(--purple-bg);color:#5B21B6;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0">${i+1}</span>
          <span style="font-size:13px;color:var(--text-primary);flex:1;line-height:1.6">${r}</span>
          <div class="row-action">${btn('ti-edit')}${btn('ti-trash','btn-sm" style="background:#FEE2E2;color:#991B1B"')}</div>
        </div>`).join('')}
    </div>`),
};

/* ============================================================
   NAV BAR
   ============================================================ */
function buildNav() {
  const nav = document.getElementById('nav');
  const label = document.createElement('span');
  label.className = 'nav-bar-label';
  label.textContent = 'Halaman:';
  nav.appendChild(label);

  LAYERS.forEach((l, idx) => {
    const btn = document.createElement('button');
    btn.className = 'nav-btn' + (idx === 0 ? ' active' : '');
    btn.dataset.id = l.id;
    btn.innerHTML = `<i class="ti ${l.icon}" aria-hidden="true"></i> ${l.label}`;
    btn.addEventListener('click', () => switchLayer(l.id));
    nav.appendChild(btn);
  });
}

/* ============================================================
   LAYER SWITCHER
   ============================================================ */
function buildLayers() {
  const container = document.getElementById('layers');
  LAYERS.forEach((l, idx) => {
    const div = document.createElement('div');
    div.className = 'layer' + (idx === 0 ? ' active' : '');
    div.id = 'layer-' + l.id;
    div.innerHTML = PAGES[l.id] || '<div style="padding:30px;color:var(--text-muted)">Halaman dalam pengembangan.</div>';
    container.appendChild(div);
  });
}

function switchLayer(id) {
  // deactivate all
  document.querySelectorAll('.layer').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));

  // activate target
  const target = document.getElementById('layer-' + id);
  if (target) target.classList.add('active');

  const navBtn = document.querySelector(`.nav-btn[data-id="${id}"]`);
  if (navBtn) navBtn.classList.add('active');

  // scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  buildNav();
  buildLayers();
});
