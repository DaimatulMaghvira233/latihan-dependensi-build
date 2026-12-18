# Dokumentasi Dependensi

| Paket | Versi | Alasan |
|---|---|---|
| express | 4.22.3 (exact) | Framework HTTP minimalis untuk server |
| lodash | 4.17.21 (exact) | Utilitas koleksi data |

## Prosedur update
1. Jalankan npm audit dan npm outdated.
2. Patch otomatis via Dependabot, minor review ringan, major review dan test menyeluruh.
3. Kerjakan di branch terpisah, jalankan npm test, buka Pull Request.
4. Merge hanya jika pipeline hijau.
