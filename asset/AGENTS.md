# AGENTS.md

## Layout & source of truth
- **Edit only in `asset/`**: `asset/Index.html` (whole frontend), `asset/Code.gs` (GAS backend),
  `asset/appsscript.json`, `asset/prd.md`, `asset/AGENTS.md`.
- `backend/` and `public/` are byte-identical mirrors. There is NO sync script — copy manually
  after every edit:
  ```powershell
  Copy-Item asset\Code.gs            backend\Code.gs -Force
  Copy-Item asset\Index.html         backend\Index.html -Force
  Copy-Item asset\appsscript.json    backend\appsscript.json -Force
  Copy-Item asset\Index.html         public\index.html -Force
  ```
- Forgetting a mirror breaks real workflows: `.clasp.json` pushes `rootDir: backend`, `firebase.json`
  deploys `public/`, and 2 of 30 specs (`admin-hero-card-setting`, `check-dark-mode-contrast`) load
  `../public/index.html` while the other 28 load `../asset/Index.html`.
- Root `AGENTS.md` is the master; `sync:docs` uploads **`asset/AGENTS.md`** and `asset/prd.md`, so copy
  root `AGENTS.md` → `asset/AGENTS.md` before syncing docs. Root `prd.md` must stay identical to `asset/prd.md`.
- `wrapper/index.html` + `firebase.wrapper.json`: separate loader page that iframes the GAS `/exec` URL,
  deployed with its own Firebase config. ⚠️ `firebase.wrapper.json` has **no `site` field**, so it targets
  the project's default site — which is now the MAIN site (`khitandamai-9f3a9`). Deploying the wrapper
  as-is would **overwrite the SPA**. The custom domain `khitandamai.my.id` is served straight from
  `public/` (no iframe), so the wrapper is currently unused; give it its own site before reviving it.

## Architecture
- Single-file SPA: HTML5 + Vue 3 CDN + Tailwind CDN; all templates, styles, components, routing and
  logic live inside `asset/Index.html` (~2.7 MB). Hard rule: NO bundler/build tools (Vite, Webpack,
  PostCSS, React, Angular, Node dev server) and never split into separate `.js`/`.css`/`.vue` files.
- Client-side hash routing `#/path` only — no page reloads.
- Backend: GAS `doGet`/`doPost` in `asset/Code.gs` over Sheets (`BOOKING`, `USERS`, `KUNJUNGAN`,
  `SETTINGS`), plus a Telegram bot webhook and hourly reminder triggers (manual setup steps in
  `prd.md` §9.1).
- `GAS_ENDPOINT_URL` is hardcoded in `asset/Index.html` (~line 11642) and `wrapper/index.html` as
  `/macros/s/<deploymentId>/exec`. It must match the `clasp deploy --deploymentId ...` value below;
  deploying a new deployment ID means updating both URLs.

## Commands
- Preview (static server only, never `npm run dev`): `npm run serve` (= `npx serve public`) or
  `npm run serve:asset`.
- Tests: `npx playwright test` (config: `testDir: ./tests`, `workers: 1`). One file:
  `npx playwright test tests/whatsapp-fab.spec.js` (add `--headed` to watch).
  - First run: `npm install` + `npx playwright install`.
  - Tests open the app via `file://` URLs and stub GAS with `page.route(/script\.google\.com/)` —
    no dev server, no network, no Google login needed.
  - **NEVER pass `--ui`** to Playwright; it hangs CLI/agent environments indefinitely.
  - `npm run test:qc` runs `qc-test.spec.js`, which is gitignored and usually absent — use `npx playwright test`.
  - Many spec files (and `asset/Code.gs`, `prd.md`, `AGENTS.md`) have the Windows *Hidden* attribute:
    `Get-ChildItem` / `Select-String -Path tests\*.spec.js` silently under-report them (only 6 of 30 show).
    Use `-Force`, or glob/ripgrep, to see the whole suite.
- Backend deploy (mirror first, then):
  ```bash
  npx @google/clasp push --force
  npx @google/clasp deploy --deploymentId AKfycbwauluf8oZX58tJl14StNtwzknkB5jY8jI4Gofk_ssmhgXrBw7V-aNjYtYdPu-6yZs --description "Update"
  node scripts/upload-docs-to-drive.js   # atau: npm run sync:docs
  ```
  - Script ID `1kQELrNR8XG8ukJYxJOI74uv3n9SPvw_uveBpesLi-eslPo2b49b6J7_A` (folder `1I9j4MFkWThgt4ml_H5vtXcU_6mCoiZe-`);
    Spreadsheet `1j4oUNDspniMA-rEHrRis6RprLIip63UTCluqeU2YiuA`; docs Drive folder `1uYsc5PERl_KHx5SJaiUyUxt09Ozsxb_0`.
  - **Mandatory**: SETIAP KALI `clasp push` / `clasp deploy`, WAJIB jalankan `npm run sync:docs` untuk
    mengunggah `asset/AGENTS.md` dan `asset/prd.md` ke folder Drive `1uYsc5PERl_KHx5SJaiUyUxt09Ozsxb_0`.
    Script reads `~/.clasprc.json` — run `npx @google/clasp login` if missing.
- Firebase: `firebase deploy --only hosting` (site `khitandamai-9f3a9`, project `khitandamai-9f3a9`) →
  **https://khitandamai-9f3a9.web.app**. Live since 2026-11-20.
  - **Old project `khitandamai-9c7bf`** (site `rumahkhitandamai`, `rumahkhitandamai.web.app`) is retired:
    its free-tier bandwidth quota is exhausted, so it answers **HTTP 509 "Quota Exceeded"**. Never point
    anything at it. CLI login: `khitandamai01@gmail.com` (owner of the new project);
    `rumahkhitandamai@gmail.com` only owns the old one.
  - **Custom domain `khitandamai.my.id` is NO LONGER on Firebase Hosting** (changed 2026-12-02).
    Current wiring: **Cloudflare DNS (proxied) → GitHub Pages**. Evidence to trust, not the old notes:
    NS are `sharon.ns.cloudflare.com` / `donald.ns.cloudflare.com` (were `ns1/ns2.idwebhost.id`),
    GitHub Pages reports `"cname":"khitandamai.my.id"` with `build_type: workflow`, and asking Firebase
    for `Host: khitandamai.my.id` answers **404 "Site Not Found"** (the TXT
    `hosting-site=khitandamai-9f3a9` claim is gone too). The apex + `www` are both **LIVE** and serve
    the SPA.
  - Therefore the domain is deployed by `.github/workflows/deploy-pages.yml`, which uploads the
    **`public/`** directory to Pages on every push to `main` — `firebase deploy --only hosting` updates
    `khitandamai-9f3a9.web.app` only and does **not** touch `khitandamai.my.id`.
  - ⚠️ Cloudflare rewrites the HTML in transit: HTML minification + **email obfuscation** (every
    `mailto:` becomes `/cdn-cgi/l/email-protection#<hex>`, and the hex changes on each request). So the
    byte size and MD5 of `khitandamai.my.id` **never** match `public/index.html`, and two fetches of the
    same URL differ. Verify by checking for markers (e.g. `const ensureXlsx`, absence of
    `<script src="https://cdn.sheetjs.com`) or by normalizing line endings and ignoring `mailto:` —
    never by MD5. Note `khitandamai-9f3a9.web.app` (no Cloudflare) *is* MD5-comparable after LF
    normalization.
  - Firebase Hosting custom domains have **no CLI command**; the REST API path (Hosting v1beta1
    `projects.sites.domains` with a user access token from
    `~/.config/configstore/firebase-tools.json`, provisioning ~15 min through
    `CERT_PENDING` → `CERT_PROPAGATING` → `CERT_ACTIVE`) still works **if** you ever want to re-attach
    the domain — but it needs the TXT claim back plus DNS pointed at `199.36.158.100`. The SA JSON key
    is rejected with "Invalid JWT Signature"; use the CLI refresh token. The token in that file was
    observed returning `invalid_client` on refresh on 2026-12-02, so re-run `firebase login` first.
  - Two workflows auto-deploy on push to `main`, and **neither runs tests**:
    `.github/workflows/deploy.yml` (Firebase Hosting, secret `FIREBASE_SERVICE_ACCOUNT_KHITANDAMAI`,
    the JSON key of `firebase-hosting-deployer@khitandamai-9f3a9`, role `roles/firebasehosting.admin`)
    and `.github/workflows/deploy-pages.yml` (GitHub Pages, `path: public`, `id-token: write`).
    Run Playwright locally before pushing.

## API & network quirks (Google Apps Script)
- **Aset cetak ada di backend, bukan di halaman**: 8 konstanta besar (template DOCX/HTML Form
  Kunjungan & Sertifikat + gambar letterhead/border/stempel, ~1,43 MB) tinggal di `asset/Code.gs`
  dan disajikan via `action=getPrintAssets` (GET, wajib token admin). Frontend memuatnya lazy lewat
  `ensurePrintAssets()` saat tombol cetak ditekan — **jangan pernah menempelkannya kembali ke
  `Index.html`** (merusak performa beban awal). `TEMPLATE_SURAT_MEROKOK_BASE64` di frontend sudah
  dihapus sebagai dead code; backend punya salinannya sendiri untuk `exportJumatWord`.
- **Bootstrap pemuatan awal**: `action=getBootstrap` (GET) menggabungkan `getSettings` +
  `getGaleri` (+ `getSaran` bila sesi valid) dalam 1 request. Frontend memakai single-flight
  `fetchBootstrapOnce()` dan fallback otomatis ke request individual bila action tidak dikenal —
  jadi aman terhadap backend lama maupun stub test yang tidak mengenal `getBootstrap`.
- **Native `fetch()` only**: never Axios or jQuery.
- **Redirects**: always pass `{ redirect: 'follow' }` (GAS web apps 302-redirect).
- **CORS bypass on POST**: header `'Content-Type': 'text/plain;charset=utf-8'` + `JSON.stringify(payload)`;
  GAS blocks `application/json` preflight.
- **Output format**: `ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);`
- **Manifest `appsscript.json`**: lowercase `"webapp"` key with `"access": "ANYONE_ANONYMOUS"` and
  `"executeAs": "USER_DEPLOYING"` — never camelCase `webApp`.
- **Offline mocking**: `const USE_MOCK = false;` in `asset/Index.html` (~line 11641); set `true` to test
  against `LOCAL_MOCK_DATABASE` without network.

## Antigravity bridge (opsional)
- Helper: `scripts/antigravity.ps1` — menembak agent Antigravity IDE yang sedang login di mesin ini
  lewat subcommand bawaan `language_server.exe agentapi`. **Bukan** bagian dari deploy situs ini;
  alat bantu dev saja.
- Koneksi TIDAK bisa ditebak: port + CSRF token di `%USERPROFILE%\.gemini\antigravity\daemon\hub_*.json`
  dan **berubah setiap Antigravity restart**. Wajib dibaca ulang, jangan di-hardcode:
  ```powershell
  $env:ANTIGRAVITY_LS_ADDRESS = "127.0.0.1:<httpPort>"   # host:port, TANPA http://
  $env:ANTIGRAVITY_CSRF_TOKEN = "<csrfToken>"
  ```
- Perintah: `status` | `ask [-Raw|-Json] "prompt"` | `transcript <id>` | `convos` |
  `metadata <id>` | `send <id> "pesan"`. Exit code: `0` ok, `1` argumen/id hilang,
  `2` error sisi server (mis. HTTP 503 no capacity), `3` tidak ada jawaban MODEL.
- Jalur termudah lewat npm (argumen setelah `--`): `npm run agy -- status`,
  `npm run agy -- ask -Raw "prompt"`. Pakai `--silent` kalau mau keluaran `-Json`
  bersih — banner npm ikut tercetak ke stdout dan merusak parse:
  `npm run --silent agy -- transcript <id> -Json`.
- `ask` **memanggil model Gemini sungguhan dan memakan kuota akun login**
  (`rumahkhitandamai@gmail.com`). Default `-Model flash_lite` (termurah); hindari `pro`.
  `transcript` membaca file lokal saja → gratis.
- Balasan dibaca dari
  `%USERPROFILE%\.gemini\antigravity\brain\<conversationId>\.system_generated\logs\transcript.jsonl`.
  Selesai ditandai langkah terakhir `status=DONE` yang diam `-StableSec` (default 3 dtk).
- `ERROR_MESSAGE` yang **lebih awal** daripada langkah `source=MODEL` terakhir = retry berhasil →
  bukan kegagalan; script sudah menanganinya.
- Antigravity hanya menjawab bila aplikasinya terbuka. Kalau `hub_*.json` ada tapi proses/port
  mati, buka ulang Antigravity dulu.

## Muse → Opencode relay (opsional)
- `relay-opencode-v6.ps1` (root repo) — jembatan HTTP antara aplikasi **Muse** di perangkat lain dan
  server Opencode lokal. Sama seperti Antigravity bridge: alat bantu dev, **bukan** bagian deploy situs.
- Alur: Muse → `http://100.99.226.94:5000` (IP Tailscale komputer ini) → relay meneruskan ke
  `http://localhost:4096` (`opencode serve --hostname 0.0.0.0 --port 4096`, v2.4.2) dengan header
  Basic Auth yang dihitung dari `$env:OPENCODE_SERVER_PASSWORD`. **Password tidak pernah keluar dari
  komputer ini**, jadi jangan pernah menaruhnya di klien Muse / perangkat lain.
- Config Muse: base URL `http://100.99.226.94:5000`, API key **kosong**, project
  `D:\@aiagent\khitandamai.my.id`. Jangan pakai `:4096` langsung (butuh Basic Auth).
- Relay hanya menempel di IP tailnet (`100.99.226.94`) + `localhost` — tidak tersentuh internet umum.
- **SSE tidak didukung**: relay membalas `501` untuk `/api/event`, jadi Muse harus polling
  `GET /api/session/<id>/message`. Kalau ada error SSE/streaming di Muse, matikan opsi streaming-nya.
- Cek sehat (dari perangkat yang sama tailnet):
  ```bash
  curl http://100.99.226.94:5000/api/info     # {"version":..., "pid":...}
  curl http://100.99.226.94:5000/api/session  # daftar session
  ```
- Relay mati → jalankan ulang (PowerShell **Administrator**), *stop relay lama dulu*, karena script
  **berhenti sendiri kalau port 5000 sudah dipakai** (arti: relay lama masih hidup, jangan start dua):
  ```powershell
  Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
  $env:OPENCODE_SERVER_PASSWORD = "KATA_SANDI"
  .\relay-opencode-v6.ps1
  ```
  Biarkan jendelanya terbuka; semua log transcript tersimpan di `$HOME\Downloads\relay-opencode.log`
  (berisi baris `TERIMA <METHOD> <path> -> <status>` — dipakai untuk diagnosis).

## Design & product constraints
- Mobile-first 360–430 px, Primary Tosca `#008080` (`tailwind.config` `tosca.700`), sticky bottom navigation.
- Phone numbers in booking lookup results must be masked (`0812****1234`).

## Rule Sinkronisasi Graph
- Jika kamu selesai melakukan refactoring atau menambahkan modul/file baru, jalankan perintah terminal: `graphify .`
- Pastikan perubahan node pada `graphify-out/graph.json` digunakan sebagai referensi untuk task berikutnya.
