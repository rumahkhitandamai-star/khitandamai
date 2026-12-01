# Graph Report - khitandamai.my.id  (2026-12-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 425 nodes · 1059 edges · 22 communities (21 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 40 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c6dd8a33`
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
- appsscript.json
- invalidateDataset_
- AGENTS.md
- normalizeYmd_
- getSpreadsheet_
- normalizeYmd_
- scripts
- getKuotaJamSummary_
- setTelegramWebhookUrl_

## God Nodes (most connected - your core abstractions)
1. `doPost()` - 91 edges
2. `doGet()` - 54 edges
3. `@playwright/test` - 48 edges
4. `handleTelegramWebhookUpdate_()` - 46 edges
5. `escapeTelegramHtml_()` - 25 edges
6. `normalizeYmd_()` - 21 edges
7. `getTelegramConfig_()` - 20 edges
8. `handleSyncAdminData()` - 20 edges
9. `getSheet()` - 16 edges
10. `rescheduleBookingFromTelegram_()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Architecture` --references--> `doPost()`  [INFERRED]
  AGENTS.md → asset/Code.gs
- `9.4 Peningkatan Bot Telegram (@khitandamai_bot) & Keamanan Backend` --references--> `doPost()`  [INFERRED]
  prd.md → asset/Code.gs
- `9.5 Integrasi Notifikasi Google Review ke Bot Telegram Admin` --references--> `getAdminTelegramChatIds_()`  [INFERRED]
  prd.md → asset/Code.gs
- `9.6 Peningkatan Lanjutan Bot Telegram (@khitandamai_bot): Pagination, Pengingat Pasien, Aftercare, & Layanan Mandiri` --references--> `getKuotaJamSummary_()`  [INFERRED]
  prd.md → asset/Code.gs
- `9.1 Panduan Setup Time-Driven Trigger Pengingat Jadwal (< 12 Jam) di Google Apps Script` --references--> `checkUpcomingKhitanReminders()`  [INFERRED]
  prd.md → asset/Code.gs

## Import Cycles
- None detected.

## Communities (22 total, 1 thin omitted)

### Community 0 - "@playwright/test"
Cohesion: 0.06
Nodes (8): description, devDependencies, playwright@^1.64.0, @playwright/test@^1.64.0, name, version, playwright, @playwright/test

### Community 1 - "upload-docs-to-drive.js"
Cohesion: 0.12
Nodes (54): answerTelegramCallbackQuery_(), buildBookingActionInlineKeyboard_(), buildSchedulePaginationKeyboard_(), buildTelegramEvaluasiCombinedResponse_(), buildTelegramEvaluasiDailyDigest_(), buildTelegramEvaluasiH1Response_(), buildTelegramEvaluasiH2Response_(), buildWaEvaluasiH2Text_() (+46 more)

### Community 2 - "Code.gs"
Cohesion: 0.06
Nodes (35): ALAMAT_HEADERS, ALLOWED_RUNNING_TEXT_FONTS, buildPatientActionInlineKeyboard_(), DEFAULT_FAQ, DEFAULT_HERO_CARD, DEFAULT_METODE, DEFAULT_PROGRAM, DEFAULT_RUNNING_TEXT (+27 more)

### Community 3 - "checkUpcomingKhitanReminders"
Cohesion: 0.10
Nodes (31): authorizeGmailAccess(), checkGoogleReviewsAndNotify_(), checkGoogleReviewsTrigger(), checkUpcomingKhitanReminders(), diagnoseGoogleReviews_(), ensureAutomaticTriggers_(), ensureTelegramWebhookRegistered_(), executeDatabaseBackup_() (+23 more)

### Community 4 - "asset/prd.md"
Cohesion: 0.09
Nodes (30): checkLoginRateLimit(), clearLoginAttempts(), doPost(), fetchSuratMerokokTemplateBlob_(), generateGaleriId(), generateJumatBerkahRegister_(), generateSaranId(), generateUniqueBookingId() (+22 more)

### Community 5 - "prd.md"
Cohesion: 0.15
Nodes (19): fetchGasProcessedIds(), doGet(), fetchReviews(), main(), recordReviewInGas(), doGet(), sendTelegramNotification(), triggerGasPoll() (+11 more)

### Community 6 - "handleTelegramWebhookUpdate_"
Cohesion: 0.23
Nodes (22): computeDatasetVersion_(), createJsonResponse(), doGet(), formatDisplayPhone(), getChunkedCache(), getStoredDatasetVersions_(), getUserRole_(), handleForgotPassword() (+14 more)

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

### Community 12 - "appsscript.json"
Cohesion: 0.24
Nodes (10): authenticateUser(), getGaleriSheet(), getJakartaTimestamp(), getSaranSheet(), getSettingsSheet(), getSpreadsheet_(), getUsersSheet(), sendTelegramBookingNotification_() (+2 more)

### Community 13 - "invalidateDataset_"
Cohesion: 0.24
Nodes (10): bumpKuotaCacheVersion_(), clearAllServerCaches(), clearHistorySheet_(), deleteBookingRowById_(), getHistorySheet_(), invalidateDataset_(), invalidateReferensiCache_(), logHistory_() (+2 more)

### Community 14 - "AGENTS.md"
Cohesion: 0.22
Nodes (7): Antigravity bridge (opsional), API & network quirks (Google Apps Script), Architecture, Commands, Design & product constraints, Layout & source of truth, Rule Sinkronisasi Graph

### Community 15 - "normalizeYmd_"
Cohesion: 0.22
Nodes (7): Antigravity bridge (opsional), API & network quirks (Google Apps Script), Architecture, Commands, Design & product constraints, Layout & source of truth, Rule Sinkronisasi Graph

### Community 16 - "getSpreadsheet_"
Cohesion: 0.22
Nodes (8): dependencies, exceptionLogging, oauthScopes, runtimeVersion, timeZone, webapp, access, executeAs

### Community 17 - "normalizeYmd_"
Cohesion: 0.36
Nodes (8): calculateUsiaTahun_(), getUpcomingBookingsGroupedByDate_(), jumatBerkahObjectToRow_(), kunjunganObjectToRow_(), normalizeYmd_(), rowToJumatBerkahObject_(), sanitizeSpreadsheetFormula(), toProperCase_()

### Community 18 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, agy, serve, serve:asset, sync:docs, test:qc

### Community 19 - "getKuotaJamSummary_"
Cohesion: 0.40
Nodes (5): getKuotaCacheVersion_(), getKuotaJamSummary_(), getReferensiSheet(), readReferensiOptions(), readReferensiOptionsCached()

### Community 20 - "setTelegramWebhookUrl_"
Cohesion: 0.50
Nodes (4): ensureKunjunganColumns_(), generateKunjunganRegister_(), getKunjunganSheet(), writeKunjunganRowsToSheet_()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `doPost()` connect `asset/prd.md` to `upload-docs-to-drive.js`, `Code.gs`, `checkUpcomingKhitanReminders`, `handleTelegramWebhookUpdate_`, `appsscript.json`, `invalidateDataset_`, `AGENTS.md`, `normalizeYmd_`, `normalizeYmd_`, `getKuotaJamSummary_`, `setTelegramWebhookUrl_`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `doPost()` (e.g. with `Architecture` and `Architecture`) actually correct?**
  _`doPost()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Should `@playwright/test` be split into smaller, more focused modules?**
  _Cohesion score 0.06370543541788427 - nodes in this community are weakly interconnected._
- **Why does `9. Panduan Operasional & Integrasi` connect `checkUpcomingKhitanReminders` to `with`, `upload-docs-to-drive.js`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `upload-docs-to-drive.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12188552188552189 - nodes in this community are weakly interconnected._
- **Why does `9. Panduan Operasional & Integrasi` connect `checkUpcomingKhitanReminders` to `prd.md`, `upload-docs-to-drive.js`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `Code.gs` be split into smaller, more focused modules?**
  _Cohesion score 0.057692307692307696 - nodes in this community are weakly interconnected._