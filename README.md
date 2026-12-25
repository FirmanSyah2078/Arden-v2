<div align="center">

<h1>🛡️ ARDEN</h1>
<h3>Automated Record & Data Engine</h3>

<p>
<i>Sistem Manajemen Kehadiran Berbasis QR Code untuk Efisiensi & Keamanan Data Universitas</i>
</p>

<br>

<p>
<img src="https://img.shields.io/badge/Node.js-v24.14.0-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="NodeJS"/>
<img src="https://img.shields.io/badge/Next.js-16.1.6-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="NextJS"/>
<img src="https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"/>
<img src="https://img.shields.io/badge/pnpm-10.32.0-F69220?style=for-the-badge&logo=pnpm&logoColor=white" alt="pnpm"/>
</p>

</div>

<hr>

<h2>📖 Deskripsi Proyek</h2>

<p>
<b>ARDEN</b> dirancang untuk mengotomatisasi pencatatan data kehadiran mahasiswi
(khususnya perizinan ibadah / exemption) menggunakan teknologi <b>QR Code</b>.
Proyek ini mengedepankan keamanan data menggunakan enkripsi modern serta
antarmuka yang imersif untuk memberikan pengalaman pengguna yang maksimal.
</p>

<hr>

<h2>🚀 Fitur Utama</h2>

<table>
<tr>

<td width="50%" valign="top">

<b>⚡ Real-Time QR Scanner</b>

<p>
Pemindaian QR Code secara cepat menggunakan
<code>html5-qrcode</code> sehingga proses
pencatatan kehadiran dapat dilakukan secara instan.
</p>

</td>

<td width="50%" valign="top">

<b>📊 Interactive Dashboard</b>

<p>
Dashboard statistik yang dinamis menggunakan
<b>Recharts</b> untuk menampilkan data kehadiran
dalam bentuk grafik interaktif.
</p>

</td>

</tr>

<tr>

<td width="50%" valign="top">

<b>📑 Automated Reporting</b>

<p>
Mendukung ekspor laporan ke format
<b>Excel (.xlsx)</b> dengan implementasi
keamanan tambahan terhadap celah
<i>Prototype Pollution</i>.
</p>

</td>

<td width="50%" valign="top">

<b>🔒 Enterprise Security</b>

<p>
Proteksi data menggunakan
<b>Bcrypt</b> untuk hashing serta
<b>JOSE</b> untuk implementasi
autentikasi berbasis token modern.
</p>

</td>

</tr>
</table>

<hr>

<h2>🛠️ Tech Stack & Versi</h2>

<p>
Proyek ini menggunakan kombinasi teknologi modern tahun 2026:
</p>

<table>
<tr>
<th align="left">Modul</th>
<th align="left">Teknologi</th>
<th align="left">Versi</th>
</tr>

<tr>
<td><b>Framework</b></td>
<td>Next.js (App Router)</td>
<td><code>16.1.6</code></td>
</tr>

<tr>
<td><b>Library UI</b></td>
<td>React</td>
<td><code>19.2.4</code></td>
</tr>

<tr>
<td><b>Database</b></td>
<td>Supabase JS</td>
<td><code>2.99.0</code></td>
</tr>

<tr>
<td><b>Styling</b></td>
<td>Tailwind CSS</td>
<td><code>4.2.1</code></td>
</tr>

<tr>
<td><b>Components</b></td>
<td>Radix UI</td>
<td>Latest</td>
</tr>

<tr>
<td><b>Animation</b></td>
<td>Three.js &amp; @tsparticles</td>
<td>Latest</td>
</tr>

</table>

<hr>

<h2>📋 Persyaratan Sistem</h2>

<p>
Untuk menjaga konsistensi lingkungan pengembangan tim,
pastikan sistem Anda memenuhi persyaratan berikut:
</p>

<ul>

<li>
<b>Node.js</b> : Minimal <code>v22.x</code>  
(disarankan <code>v24.14.0 LTS</code>)
</li>

<li>
<b>Package Manager</b> : <b>pnpm v10.x</b> (Wajib)
</li>

<li>
<b>Operating System</b> : Windows 11 Home (Direkomendasikan)
</li>

</ul>

<hr>

<h2>⚙️ Panduan Instalasi</h2>

<h3>1. Repositori</h3>

<pre>
git clone https://github.com/FirmanSyah2078/Arden.git
cd arden
pnpm install
</pre>

<h3>2. konfigurasi .env.local</h3>

<pre>
# URL dari Supabase Settings > API
NEXT_PUBLIC_SUPABASE_URL=

# Kunci 'anon' dari Supabase Settings > API
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Ambil dari Supabase > Settings > API > service_role key
SUPABASE_SERVICE_ROLE_KEY=

# Rahasia JWT dari Supabase Settings > API > JWT Settings
JWT_SECRET=


# URL API Waktu Sholat
NEXT_PUBLIC_API_TIME_SHOLAT=https://api.aladhan.com


# URL Base aplikasi kita
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# URL API Internal kita (Arahkan ke folder api yang kita buat tadi)
NEXT_PUBLIC_API_URL=/api/auth/login


# Connect to Supabase via connection pooling
DATABASE_URL="..."

# Direct connection to the database. Used for migrations
DIRECT_URL="..."

# Image Supabase
SUPABASE_IMAGE_HOSTNAME=

# Menyembunyikan peringatan Turbopack dari Serwist (PWA) di terminal saat mode development
SERWIST_SUPPRESS_TURBOPACK_WARNING=1
</pre>

<h3>3. Jalankan Server Pengembangan</h3>

<pre>
pnpm dev
</pre>


<hr>

<h2>⚠️ Catatan Penting Pengembang</h2>

<h3>🔐 Keamanan Library XLSX</h3>

<p>
Kami menggunakan versi <code>0.20.3</code> yang diunduh langsung dari
CDN resmi <b>SheetJS</b>. Hal ini dilakukan untuk menutup celah
keamanan kritis yang ditemukan pada distribusi npm tertentu.
</p>

<p>
<b>Jangan mengubah konfigurasi ini di package.json
kembali ke registry npm publik.</b>
</p>

<br>

<h3>💻 Efisiensi RAM 4GB</h3>

<p>
Jika bekerja pada perangkat dengan RAM terbatas
(seperti <i>Axioo MyBook</i>), disarankan:
</p>

<ul>

<li>Menutup tab browser yang tidak diperlukan.</li>

<li>Menjalankan perintah berikut secara berkala:</li>

</ul>

<pre>
<code>
pnpm exec next clean
</code>
</pre>

<hr>

<h2>🤝 Standar Kontribusi</h2>

<ul>

<li>
Selalu jalankan <code>pnpm lint</code>
sebelum membuat Pull Request.
</li>

<li>
Gunakan <b>TypeScript</b> secara ketat dan
hindari penggunaan tipe <code>any</code>.
</li>

<li>
Pastikan file <code>pnpm-lock.yaml</code>
ikut terupdate saat menambah paket baru.
</li>

</ul>

<hr>

<h2>🌲 Struktur Folder </h2>

```
Arden
├─ .npmrc
├─ .prettierrc
├─ components.json
├─ eslint.config.mjs
├─ next.config.ts
├─ package.json
├─ pnpm-lock.yaml
├─ pnpm-workspace.yaml
├─ postcss.config.mjs
├─ prisma
│  ├─ migrations
│  │  └─ 0_init
│  │     └─ migration.sql
│  ├─ schema.prisma
│  ├─ seed.ts
│  └─ seeders
│     ├─ ClassSeeder.ts
│     ├─ StudentSeeder.ts
│     └─ UserSeeder.ts
├─ prisma.config.ts
├─ public
│  ├─ arden.svg
│  ├─ baner.png
│  ├─ banner.png
│  ├─ bg-banner.jpeg
│  ├─ file.svg
│  ├─ globe.svg
│  ├─ icon-192.png
│  ├─ icon-512.png
│  ├─ icon.ico
│  ├─ icons
│  │  ├─ icon-192x192.png
│  │  └─ icon-512x512.png
│  ├─ manifest.webmanifest
│  ├─ next.svg
│  ├─ photo.jpg
│  ├─ vercel.svg
│  └─ window.svg
├─ README.md
├─ skills-lock.json
├─ src
│  ├─ app
│  │  ├─ (auth)
│  │  │  ├─ layout.tsx
│  │  │  └─ login
│  │  │     └─ page.tsx
│  │  ├─ (desktop)
│  │  │  ├─ dashboard
│  │  │  │  ├─ academic
│  │  │  │  │  ├─ layout.tsx
│  │  │  │  │  ├─ page.tsx
│  │  │  │  │  └─ [slug]
│  │  │  │  │     ├─ page.tsx
│  │  │  │  │     └─ [nanoId]
│  │  │  │  │        └─ page.tsx
│  │  │  │  ├─ bridges
│  │  │  │  │  └─ page.tsx
│  │  │  │  ├─ directory
│  │  │  │  │  ├─ classes
│  │  │  │  │  │  └─ page.tsx
│  │  │  │  │  ├─ layout.tsx
│  │  │  │  │  ├─ students
│  │  │  │  │  │  └─ page.tsx
│  │  │  │  │  └─ users
│  │  │  │  │     └─ page.tsx
│  │  │  │  ├─ dispatch
│  │  │  │  │  └─ page.tsx
│  │  │  │  ├─ docs
│  │  │  │  │  └─ page.tsx
│  │  │  │  ├─ gatekeeper
│  │  │  │  │  └─ page.tsx
│  │  │  │  ├─ globals
│  │  │  │  │  └─ page.tsx
│  │  │  │  ├─ loading.tsx
│  │  │  │  ├─ page.tsx
│  │  │  │  ├─ phases
│  │  │  │  │  └─ page.tsx
│  │  │  │  ├─ planning
│  │  │  │  │  └─ page.tsx
│  │  │  │  └─ rekapitulasi
│  │  │  │     └─ page.tsx
│  │  │  └─ layout.tsx
│  │  ├─ (mobile)
│  │  │  ├─ go
│  │  │  │  └─ page.tsx
│  │  │  ├─ guide
│  │  │  │  └─ page.tsx
│  │  │  ├─ history
│  │  │  │  └─ page.tsx
│  │  │  ├─ layout.tsx
│  │  │  ├─ me
│  │  │  │  └─ page.tsx
│  │  │  ├─ queue
│  │  │  │  └─ page.tsx
│  │  │  ├─ settings
│  │  │  │  ├─ edit-profile.tsx
│  │  │  │  └─ help-guide.tsx
│  │  │  └─ type
│  │  │     └─ qr.tsx
│  │  ├─ api
│  │  │  ├─ attendance
│  │  │  │  └─ route.ts
│  │  │  ├─ auth
│  │  │  │  ├─ login
│  │  │  │  │  └─ route.ts
│  │  │  │  └─ logout
│  │  │  │     └─ route.ts
│  │  │  ├─ class
│  │  │  │  └─ route.ts
│  │  │  ├─ generate
│  │  │  │  └─ route.ts
│  │  │  ├─ menstrual
│  │  │  │  └─ route.ts
│  │  │  ├─ prayers
│  │  │  │  ├─ copy-fallback
│  │  │  │  │  └─ route.ts
│  │  │  │  ├─ geographic
│  │  │  │  │  └─ route.ts
│  │  │  │  ├─ routine
│  │  │  │  │  └─ route.ts
│  │  │  │  └─ sync
│  │  │  │     └─ route.ts
│  │  │  ├─ student
│  │  │  │  ├─ import
│  │  │  │  │  └─ route.ts
│  │  │  │  └─ route.ts
│  │  │  ├─ upload
│  │  │  │  └─ route.ts
│  │  │  └─ user
│  │  │     ├─ me
│  │  │     │  └─ route.ts
│  │  │     ├─ reset-password
│  │  │     │  └─ route.ts
│  │  │     └─ route.ts
│  │  ├─ favicon.ico
│  │  ├─ globals.css
│  │  ├─ layout.tsx
│  │  ├─ page.tsx
│  │  └─ sw.ts
│  ├─ components
│  │  ├─ dashboard
│  │  │  ├─ academic
│  │  │  │  ├─ card-data.ts
│  │  │  │  ├─ fonts.ts
│  │  │  │  ├─ identity
│  │  │  │  │  ├─ card-back.tsx
│  │  │  │  │  ├─ card-front.tsx
│  │  │  │  │  ├─ card-motion.ts
│  │  │  │  │  ├─ card-panel.tsx
│  │  │  │  │  └─ card-print.tsx
│  │  │  │  ├─ qr-corner-frame.tsx
│  │  │  │  ├─ qrprint-modal.tsx
│  │  │  │  ├─ recent-orders-panel.tsx
│  │  │  │  └─ validation-hub-panel.tsx
│  │  │  ├─ app-sidebar.tsx
│  │  │  ├─ directory
│  │  │  │  ├─ core-table.tsx
│  │  │  │  └─ dialog
│  │  │  │     ├─ create.tsx
│  │  │  │     ├─ delete.tsx
│  │  │  │     ├─ edit.tsx
│  │  │  │     ├─ import.tsx
│  │  │  │     └─ reset.tsx
│  │  │  ├─ globals
│  │  │  │  ├─ city-combobox.tsx
│  │  │  │  └─ generator-engine-preview.tsx
│  │  │  ├─ header.tsx
│  │  │  ├─ home
│  │  │  │  ├─ activity-log.tsx
│  │  │  │  ├─ bottom-grids.tsx
│  │  │  │  ├─ cycle-quality-chart.tsx
│  │  │  │  ├─ dashboard-banner.tsx
│  │  │  │  ├─ overview-chart.tsx
│  │  │  │  ├─ section-cards.tsx
│  │  │  │  └─ stat-card.tsx
│  │  │  ├─ nav-group.tsx
│  │  │  ├─ nav-role.tsx
│  │  │  ├─ nav-user.tsx
│  │  │  └─ settings
│  │  │     ├─ settings-dialog.tsx
│  │  │     └─ tabs
│  │  │        ├─ connections-form.tsx
│  │  │        ├─ profile-form.tsx
│  │  │        └─ security-form.tsx
│  │  ├─ logo.tsx
│  │  ├─ mobile
│  │  │  ├─ core
│  │  │  │  ├─ bottom-dock.tsx
│  │  │  │  ├─ manager.tsx
│  │  │  │  └─ status-card.tsx
│  │  │  ├─ popups
│  │  │  │  ├─ alert.tsx
│  │  │  │  └─ form.tsx
│  │  │  ├─ settings
│  │  │  │  ├─ edit-profile.tsx
│  │  │  │  ├─ help-guide.tsx
│  │  │  │  └─ settings-hub.tsx
│  │  │  ├─ type
│  │  │  │  └─ manual.tsx
│  │  │  └─ ui
│  │  │     ├─ bottom-dock.tsx
│  │  │     ├─ card-sholat.tsx
│  │  │     ├─ global-menu.tsx
│  │  │     ├─ header.tsx
│  │  │     ├─ pending-attendance-list.tsx
│  │  │     └─ unified-header.tsx
│  │  ├─ ornament.tsx
│  │  ├─ particles.tsx
│  │  ├─ pwa-register.tsx
│  │  ├─ ui
│  │  │  ├─ alert-dialog.tsx
│  │  │  ├─ avatar.tsx
│  │  │  ├─ badge.tsx
│  │  │  ├─ breadcrumb.tsx
│  │  │  ├─ button.tsx
│  │  │  ├─ card.tsx
│  │  │  ├─ chart.tsx
│  │  │  ├─ checkbox.tsx
│  │  │  ├─ collapsible.tsx
│  │  │  ├─ dialog.tsx
│  │  │  ├─ dropdown-menu.tsx
│  │  │  ├─ form.tsx
│  │  │  ├─ input.tsx
│  │  │  ├─ label.tsx
│  │  │  ├─ pagination.tsx
│  │  │  ├─ progress.tsx
│  │  │  ├─ radio-group.tsx
│  │  │  ├─ scroll-area.tsx
│  │  │  ├─ select.tsx
│  │  │  ├─ separator.tsx
│  │  │  ├─ sheet.tsx
│  │  │  ├─ sidebar.tsx
│  │  │  ├─ skeleton.tsx
│  │  │  ├─ sonner.tsx
│  │  │  ├─ switch.tsx
│  │  │  ├─ table.tsx
│  │  │  ├─ tabs.tsx
│  │  │  ├─ toggle-group.tsx
│  │  │  ├─ toggle.tsx
│  │  │  └─ tooltip.tsx
│  │  └─ vanta-background.tsx
│  ├─ config
│  │  └─ nav-dashboard.ts
│  ├─ context
│  │  └─ dock-context.tsx
│  ├─ contexts
│  │  └─ cont-dashboard.tsx
│  ├─ db
│  │  ├─ auth
│  │  │  └─ service.ts
│  │  ├─ directory
│  │  │  ├─ class.service.ts
│  │  │  ├─ student.service.ts
│  │  │  └─ user.service.ts
│  │  ├─ menstrual
│  │  │  └─ menstrual.service.ts
│  │  ├─ mobile
│  │  │  └─ attendance.service.ts
│  │  ├─ prayers
│  │  │  ├─ geographic.service.ts
│  │  │  ├─ routine.service.ts
│  │  │  └─ sync.service.ts
│  │  ├─ settings
│  │  │  └─ profile.service.ts
│  │  └─ structure
│  │     └─ generate.service.ts
│  ├─ hooks
│  │  ├─ academic
│  │  │  ├─ use-academic-class.ts
│  │  │  ├─ use-academic-student.ts
│  │  │  └─ use-class.ts
│  │  ├─ auth
│  │  │  ├─ use-login.ts
│  │  │  └─ use-logout.ts
│  │  ├─ bridges
│  │  │  └─ use-aladhan.ts
│  │  ├─ directory
│  │  │  ├─ use-classes.ts
│  │  │  ├─ use-students.ts
│  │  │  └─ use-users.ts
│  │  ├─ dispatch
│  │  │  └─ use-communications.ts
│  │  ├─ gatekeeper
│  │  │  └─ use-gate.ts
│  │  ├─ globals
│  │  │  ├─ use-generate.ts
│  │  │  └─ use-geographic.ts
│  │  ├─ home
│  │  │  └─ use-home.ts
│  │  ├─ mobile
│  │  │  ├─ use-attendance.ts
│  │  │  └─ use-sholat.ts
│  │  ├─ phases
│  │  │  └─ use-Four-Phase.ts
│  │  ├─ planning
│  │  │  └─ use-routine.ts
│  │  ├─ settings
│  │  │  ├─ use-profile.ts
│  │  │  └─ use-security.ts
│  │  ├─ use-mobile.ts
│  │  └─ useError.tsx
│  ├─ lib
│  │  ├─ academic
│  │  │  └─ cycle-engine.ts
│  │  ├─ date.ts
│  │  ├─ dumy-class.ts
│  │  ├─ indonesia-cities.ts
│  │  ├─ offline
│  │  │  ├─ attendance-queue.ts
│  │  │  ├─ attendance-sync.ts
│  │  │  ├─ history-cache.ts
│  │  │  ├─ offline-gatekeeper.ts
│  │  │  ├─ profile-queue.ts
│  │  │  └─ student-cache.ts
│  │  ├─ prisma.ts
│  │  ├─ qr
│  │  │  └─ arden-qr-engine.ts
│  │  └─ utils.ts
│  ├─ proxy.ts
│  ├─ types
│  │  └─ api.ts
│  └─ types.d.ts
├─ tsconfig.json
└─ vercel.json
```

<div align="center">

<p>
© 2026 <b>ARDEN Project Team</b>  
<br>
Universitas TI
</p>

</div>