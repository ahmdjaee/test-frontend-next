# Petunjuk Instalasi & Menjalankan Development

## Prasyarat
- Node.js LTS (>= 16)
- npm (>= 8) atau yarn
- Git

## Clone repository
```bash
git clone https://github.com/ahmdjaee/test-frontend-next.git
cd test-frontend-next
```

## Instalasi dependensi
Menggunakan npm:
```bash
npm install
```
atau menggunakan yarn:
```bash
yarn
```

## Menjalankan development server
```bash
npm run dev
# atau
yarn dev
```
Default: hot-reload aktif, server berjalan di http://localhost:3000 (atau port yang tertera di .env).

## Build untuk produksi
Untuk menghasilkan bundle siap deploy:
```bash
npm run build
# atau
yarn build
```
Preview hasil build:
```bash
npm run preview
# atau
yarn preview
```
