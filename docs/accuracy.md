# Accuracy notes — Bát Tự

## Engine

- **Library:** `shunshi-bazi-core@0.2.0` (MIT), calendar primitives via `tyme4ts`
- **Browser:** ESM via jsDelivr `+esm` (no Node builtins). Verified import path for this app.
- **Not used:** `china-testing/bazi` (Python) or 0★ forks

## Conventions exposed in UI

| Toggle | Meaning |
| --- | --- |
| 晚子时 thuộc ngày sau (sect 1, default on) | 23:00–23:59 → nhật trụ của **ngày sau** (khớp 问真八字 / backend Shunshi) |
| 晚子时 off (sect 2) | 23:00–23:59 vẫn thuộc **ngày hiện tại** |
| Giờ mặt trời thật | Cần nơi sinh / tọa độ; tắt = giờ đồng hồ (dễ đối chiếu 问真) |
| Năm trụ | Theo **lập xuân**, không theo 1/1 dương lịch |

## Golden fixtures

File: `tests/fixtures.json` (≥15 cases). Run: `npm install && npm run smoke`.

Coverage includes:

- README quickstart (广州 + true solar) — pillars `庚午 己卯 戊子 丁巳`, chỉnh −33.85 phút
- 23:xx / 晚子时 sect 1 vs 2
- Near 立春 2000 & 2012
- Hà Nội / TP.HCM true solar
- Female 大运, Tết 2024 window, hour-boundary 05:00

### Flag: self-derived expectations

External 问真 / iwzbz golden caches from the upstream repo are **not reachable** in this environment (local paths only on the author’s machine).

Therefore:

- **`readme-gz-tst`:** pillars + `trueSolarMinutes` cross-checked against the published package README (`external-readme`).
- **All other `expect.*` fields:** **self-derived** from pinned `shunshi-bazi-core@0.2.0` and flagged `source: "self-derived"` in the JSON. Re-check against 问真八字 (clock time, matching sect) before treating them as independent ground truth.

Upstream claims parity vs 问真-labeled cases and their Python backend; this app pins that engine rather than re-implementing pillars.
