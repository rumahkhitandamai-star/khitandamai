# Graph Report - khitandamai.my.id  (2026-12-05)

## Corpus Check
- 65 files · ~226,175 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .xml 1, .log 1)

## Summary
- 459 nodes · 1119 edges · 23 communities (21 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 42 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5acb4ac6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- @playwright/test
- upload-docs-to-drive.js
- Code.gs
- checkUpcomingKhitanReminders
- asset/prd.md
- prd.md
- handleTelegramWebhookUpdate_
- doGet
- with
- prd.md
- package.json
- checkUpcomingKhitanReminders
- getSpreadsheet_
- invalidateDataset_
- AGENTS.md
- normalizeYmd_
- getSpreadsheet_
- getKuotaJamSummary_
- package.json
- deploy-pages.yml
- normalizeYmd_
- sendTelegramBookingNotification_

## God Nodes (most connected - your core abstractions)
1. `doPost()` - 91 edges
2. `doGet()` - 59 edges
3. `@playwright/test` - 49 edges
4. `handleTelegramWebhookUpdate_()` - 46 edges
5. `escapeTelegramHtml_()` - 25 edges
6. `normalizeYmd_()` - 22 edges
7. `getTelegramConfig_()` - 20 edges
8. `handleSyncAdminData()` - 20 edges
9. `rescheduleBookingFromTelegram_()` - 16 edges
10. `getSheet()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Architecture` --references--> `doPost()`  [INFERRED]
  AGENTS.md → asset/Code.gs
- `9.6 Peningkatan Lanjutan Bot Telegram (@khitandamai_bot): Pagination, Pengingat Pasien, Aftercare, & Layanan Mandiri` --references--> `resolveHubunganKeluarga_()`  [INFERRED]
  prd.md → asset/Code.gs
- `9.1 Panduan Setup Time-Driven Trigger Pengingat Jadwal (< 12 Jam) di Google Apps Script` --references--> `checkUpcomingKhitanReminders()`  [INFERRED]
  prd.md → asset/Code.gs
- `9.5 Integrasi Notifikasi Google Review ke Bot Telegram Admin` --references--> `checkUpcomingKhitanReminders()`  [INFERRED]
  prd.md → asset/Code.gs
- `9.6 Peningkatan Lanjutan Bot Telegram (@khitandamai_bot): Pagination, Pengingat Pasien, Aftercare, & Layanan Mandiri` --references--> `checkUpcomingKhitanReminders()`  [INFERRED]
  prd.md → asset/Code.gs

## Import Cycles
- None detected.

## Communities (23 total, 2 thin omitted)

### Community 1 - "upload-docs-to-drive.js"
Cohesion: 0.10
Nodes (58): answerTelegramCallbackQuery_(), authorizeGmailAccess(), buildBookingActionInlineKeyboard_(), buildSchedulePaginationKeyboard_(), buildTelegramEvaluasiCombinedResponse_(), buildTelegramEvaluasiDailyDigest_(), buildTelegramEvaluasiH1Response_(), buildTelegramEvaluasiH2Response_() (+50 more)

### Community 2 - "Code.gs"
Cohesion: 0.06
Nodes (35): ALAMAT_HEADERS, ALLOWED_RUNNING_TEXT_FONTS, buildPatientActionInlineKeyboard_(), DEFAULT_FAQ, DEFAULT_HERO_CARD, DEFAULT_METODE, DEFAULT_PROGRAM, DEFAULT_RUNNING_TEXT (+27 more)

### Community 3 - "checkUpcomingKhitanReminders"
Cohesion: 0.16
Nodes (19): checkUpcomingKhitanReminders(), ensureTelegramWebhookRegistered_(), executeDatabaseBackup_(), getTelegramHookSecret_(), maybeRunMonthlyBackup_(), pruneOldBackups_(), setTelegramWebhookUrl_(), testMonthlyBackupNow() (+11 more)

### Community 4 - "asset/prd.md"
Cohesion: 0.09
Nodes (31): authenticateUser(), checkLoginRateLimit(), clearLoginAttempts(), createJsonResponse(), doPost(), generateGaleriId(), generateJumatBerkahRegister_(), generateSaranId() (+23 more)

### Community 5 - "prd.md"
Cohesion: 0.15
Nodes (19): fetchGasProcessedIds(), doGet(), fetchReviews(), main(), recordReviewInGas(), doGet(), sendTelegramNotification(), triggerGasPoll() (+11 more)

### Community 6 - "handleTelegramWebhookUpdate_"
Cohesion: 0.27
Nodes (17): buildAlamatProvinceTreeFromRows_(), computeDatasetVersion_(), getAlamatDataset_(), getAlamatSheet(), getChunkedCache(), handleSyncAdminData(), putChunkedCache(), readAlamatProvinceTree_() (+9 more)

### Community 7 - "doGet"
Cohesion: 0.25
Nodes (19): Cmd-Ask(), Cmd-Convos(), Cmd-Metadata(), Cmd-Send(), Cmd-Status(), Cmd-Transcript(), ConvertTo-StepView(), Get-AntigravityHub() (+11 more)

### Community 8 - "with"
Cohesion: 0.10
Nodes (19): 1. Problem Statements, 2. Goals & Success Metrics, 3. Target Users, 4. User Stories, 5.1 Alur Utama: Melakukan Booking (Happy Path), 5.2 Alur Alternatif: Cek Status Booking, 5. User Flow, 6. Functional Requirements (+11 more)

### Community 9 - "prd.md"
Cohesion: 0.10
Nodes (19): 1. Problem Statements, 2. Goals & Success Metrics, 3. Target Users, 4. User Stories, 5.1 Alur Utama: Melakukan Booking (Happy Path), 5.2 Alur Alternatif: Cek Status Booking, 5. User Flow, 6. Functional Requirements (+11 more)

### Community 10 - "package.json"
Cohesion: 0.11
Nodes (17): name, runs-on, steps, TELEGRAM_BOT_TOKEN, jobs, check_reviews, name, cron (+9 more)

### Community 11 - "checkUpcomingKhitanReminders"
Cohesion: 0.13
Nodes (14): runs-on, steps, jobs, build_and_deploy, name, branches, uses, with (+6 more)

### Community 12 - "getSpreadsheet_"
Cohesion: 0.29
Nodes (7): ensureKunjunganColumns_(), generateKunjunganRegister_(), getGaleriSheet(), getKunjunganSheet(), getSaranSheet(), getSpreadsheet_(), writeKunjunganRowsToSheet_()

### Community 13 - "invalidateDataset_"
Cohesion: 0.13
Nodes (22): bumpKuotaCacheVersion_(), clearAllServerCaches(), clearHistorySheet_(), doGet(), deleteBookingRowById_(), fetchSuratMerokokTemplateBlob_(), formatDisplayPhone(), generateUniqueBookingId() (+14 more)

### Community 14 - "AGENTS.md"
Cohesion: 0.20
Nodes (8): Antigravity bridge (opsional), API & network quirks (Google Apps Script), Architecture, Commands, Design & product constraints, Layout & source of truth, Muse → Opencode relay (opsional), Rule Sinkronisasi Graph

### Community 15 - "normalizeYmd_"
Cohesion: 0.20
Nodes (8): Antigravity bridge (opsional), API & network quirks (Google Apps Script), Architecture, Commands, Design & product constraints, Layout & source of truth, Muse → Opencode relay (opsional), Rule Sinkronisasi Graph

### Community 16 - "getSpreadsheet_"
Cohesion: 0.22
Nodes (8): dependencies, exceptionLogging, oauthScopes, runtimeVersion, timeZone, webapp, access, executeAs

### Community 17 - "getKuotaJamSummary_"
Cohesion: 0.25
Nodes (11): editTelegramMessage_(), getKuotaCacheVersion_(), getKuotaJamRange_(), getKuotaJamSummary_(), getReferensiSheet(), maybeSendDailyEvaluasiReminder_(), readReferensiOptions(), readReferensiOptionsCached() (+3 more)

### Community 18 - "package.json"
Cohesion: 0.15
Nodes (13): description, devDependencies, playwright@^1.64.0, @playwright/test@^1.64.0, name, scripts, agy, serve (+5 more)

### Community 19 - "deploy-pages.yml"
Cohesion: 0.08
Nodes (24): concurrency, cancel-in-progress, group, environment, runs-on, steps, name, url (+16 more)

### Community 20 - "normalizeYmd_"
Cohesion: 0.36
Nodes (8): calculateUsiaTahun_(), getUpcomingBookingsGroupedByDate_(), jumatBerkahObjectToRow_(), kunjunganObjectToRow_(), normalizeYmd_(), rowToJumatBerkahObject_(), sanitizeSpreadsheetFormula(), toProperCase_()

### Community 22 - "sendTelegramBookingNotification_"
Cohesion: 0.33
Nodes (7): buildWaSambutanText_(), formatIndonesianDateFull_(), getJakartaTimestamp(), getKunjunganEvaluasiItems_(), getSettingsSheet(), sendTelegramBookingNotification_(), testSendTelegramAlert()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `doPost()` connect `asset/prd.md` to `upload-docs-to-drive.js`, `Code.gs`, `checkUpcomingKhitanReminders`, `handleTelegramWebhookUpdate_`, `getSpreadsheet_`, `invalidateDataset_`, `AGENTS.md`, `normalizeYmd_`, `getKuotaJamSummary_`, `normalizeYmd_`, `sendTelegramBookingNotification_`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `doPost()` (e.g. with `Architecture` and `Architecture`) actually correct?**
  _`doPost()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Should `@playwright/test` be split into smaller, more focused modules?**
  _Cohesion score 0.07767722473604827 - nodes in this community are weakly interconnected._
- **Why does `9. Panduan Operasional & Integrasi` connect `checkUpcomingKhitanReminders` to `with`, `upload-docs-to-drive.js`, `getKuotaJamSummary_`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `upload-docs-to-drive.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10403272939801286 - nodes in this community are weakly interconnected._
- **Why does `9. Panduan Operasional & Integrasi` connect `checkUpcomingKhitanReminders` to `prd.md`, `upload-docs-to-drive.js`, `getKuotaJamSummary_`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `Code.gs` be split into smaller, more focused modules?**
  _Cohesion score 0.05512820512820513 - nodes in this community are weakly interconnected._