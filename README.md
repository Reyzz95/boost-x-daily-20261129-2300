# boost-x-daily-20261129-2300

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/Reyzz95/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/Reyzz95/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

## Entry

**Deal finder Black Friday udah ada juaranya**

Entry ini berisi empat quote post yang sudah dipublikasikan oleh @Mr_Pengki untuk kompetisi make.fun. Alamatnya tercantum sesuai urutan di `POSTS.json`. Play code: `makefun-oboe-bubble-tricycle`.

`main.ts` memvalidasi JSON serta memastikan `posts` berisi 1–4 URL post X, kemudian menuliskan byte sumber tanpa perubahan ke `POSTS.json` di direktori output. Input tidak valid menghasilkan pesan error dan exit 1. Program ini tidak menerbitkan atau mengubah post.

## Menjalankan

Gunakan Node.js 22 dengan dukungan menjalankan berkas `.ts` secara langsung. Dari root repo:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Jika kedua variabel lingkungan tidak diberikan, program membaca `/bot/POSTS.json` dan menulis `/output/POSTS.json`. Input yang valid menghasilkan exit 0 dan keluaran identik pada setiap eksekusi.

## Lisensi

MIT; teks lengkap tersedia di `LICENSE`.
