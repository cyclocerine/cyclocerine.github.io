/**
 * Konfigurasi Tailwind untuk halaman statis (index.html, novel/, jadwal/).
 *
 * tailwind.config.cjs yang lama hanya memindai komponen React untuk widget
 * lanyard, jadi tidak dipakai di sini. Sebelumnya halaman memakai
 * cdn.tailwindcss.com: ~400 KB JavaScript yang menyusun CSS saat runtime.
 * Itu penyebab utama TBT 1.160 ms di Lighthouse. CSS kini dibuat sekali
 * lewat `npm run build:site-css`.
 */
module.exports = {
  content: ["./**/*.html", "!./node_modules/**", "./assets/**/*.js"],
  theme: { extend: {} },
  plugins: [],
};
