---
name: e2e-pipeline
description: "一鍵執行完整的 E2E 測試流程：規劃測試計畫、生成 Playwright 測試腳本、執行測試並自動修復、輸出報告。整合 plan-test、gen-test、run-test 三個階段。觸發關鍵字：'e2e', 'pipeline', 'full test', '完整測試', '全流程', '自動化測試'。"
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, mcp__playwright-test__planner_setup_page, mcp__playwright-test__planner_save_plan, mcp__playwright-test__generator_setup_page, mcp__playwright-test__generator_read_log, mcp__playwright-test__generator_write_test, mcp__playwright-test__browser_navigate, mcp__playwright-test__browser_snapshot, mcp__playwright-test__browser_click, mcp__playwright-test__browser_close, mcp__playwright-test__browser_type, mcp__playwright-test__browser_hover, mcp__playwright-test__browser_press_key, mcp__playwright-test__browser_select_option, mcp__playwright-test__browser_drag, mcp__playwright-test__browser_evaluate, mcp__playwright-test__browser_file_upload, mcp__playwright-test__browser_handle_dialog, mcp__playwright-test__browser_wait_for, mcp__playwright-test__browser_take_screenshot, mcp__playwright-test__browser_console_messages, mcp__playwright-test__browser_network_requests, mcp__playwright-test__browser_navigate_back, mcp__playwright-test__browser_tabs, mcp__playwright-test__browser_verify_element_visible, mcp__playwright-test__browser_verify_text_visible, mcp__playwright-test__browser_verify_list_visible, mcp__playwright-test__browser_verify_value, mcp__playwright-test__test_run, mcp__playwright-test__test_list, mcp__playwright-test__test_debug, mcp__playwright-test__browser_generate_locator
---

# E2E Pipeline — 一鍵全流程

使用方式：`/e2e-pipeline <url> [--prd <spec-path>] [--auth <storageState.json>] [--project <name>]`

---

## Input Parsing

Parse `$ARGUMENTS`:
- First argument starting with `http` → target URL
- `--prd <path>` → PRD/Spec 需求文件路徑
- `--auth <path>` → storageState JSON 路徑（預先登入狀態）
- `--project <name>` → Playwright project name (e.g., `chromium`)

If no URL provided, ask the user for the target URL.

---

## Pipeline Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                      E2E Pipeline                               │
├─────────────────────────────────────────────────────────────────┤
│  Stage 1: Plan (L1+L2)                                          │
│    ├─ L1 場景模組化  ──→  JSON (extracted_data: [])             │
│    ├─ L2 元素抽取    ──→  JSON (extracted_data: populated)      │
│    └─ L2 精煉驗證    ──→  specs/*.layers.json + *.plan.md       │
│                                                                 │
│  Stage 2: Generate                                              │
│    └─ 讀取 L2 JSON   ──→  tests/**/*.spec.ts                    │
│                                                                 │
│  Stage 3: Run + Heal                                            │
│    └─ 執行 + 修復    ──→  reports/*.md                          │
└─────────────────────────────────────────────────────────────────┘
```

Report progress to the user after each stage completes.

---

## Stage 1: 測試計畫生成（L1 + L2 分層架構）

Execute the full `/plan-test` workflow with L1+L2 layers:

### 1.1 Seed 檔案準備
- Read `seed.spec.ts`
- If `--auth` provided, create modified seed with `test.use({ storageState: '<path>' })`
- Call `mcp__playwright-test__planner_setup_page` with seed file

### 1.2 L1 場景模組化

**目標**：將 PRD 轉成結構化 JSON，以 URL 變化為模組切分點

- 讀取 PRD/Spec 文件（如提供）
- 將測試流程切分為多個 Modules
- **關鍵原則**：URL 變化時為模組邊界 (Module Boundary)
- 每個 module 包含 `execution_steps`，標記 action 類型

#### 前置操作處理 (Prerequisites)

**重要**：某些頁面可能需要前置操作才能存取

| 類型 | 處理方式 |
|-----|---------|
| 登入 | 依 PRD 提供的帳密執行登入流程 |
| 權限 | 依 PRD 描述切換角色或使用對應帳號 |
| 資料準備 | 依 PRD 步驟建立必要資料 |

- **所有前置操作必須嚴格依照 PRD 描述執行**
- 在 module 中標記 `prerequisites` 欄位
- 使用 PRD 或用戶提供的資訊（帳號、密碼等）

**L1 輸出**：JSON with `extracted_data: []` and `prerequisites`

### 1.3 L2 元素抽取

**目標**：為每個步驟抽取對應的 UI 元素 selector

- **一次只處理一頁**：逐 module 處理
- **處理前置操作**：如 module 有 `prerequisites`，依 PRD 執行並抽取元素
- `browser_navigate` to module URL
- `browser_snapshot` capture page state
- `browser_generate_locator` 獲取穩定定位器
- 填充 `extracted_data` array（包含前置操作和主要步驟）

**定位器規範**（一律使用，禁止 XPath/CSS）：
1. `data-testid` (最穩定)
2. `getByRole` with accessible name
3. `getByLabel` for form fields

### 1.4 L2 精煉驗證

**目標**：精煉並驗證 selector 品質

| 問題類型 | 修復策略 |
|---------|---------|
| Selector 重複 | 保留最穩定的一個 |
| Selector 不穩定 | 改用 role/label/testid |
| 步驟對應不清 | 重新對應正確元素 |

### 1.5 儲存計畫
- Save JSON to `specs/<plan-name>.layers.json`
- Call `mcp__playwright-test__planner_save_plan` for Markdown
- Save to `specs/<plan-name>.plan.md`

**Stage 1 Output**:
- `specs/<plan-name>.layers.json` — L2 結構化資料
- `specs/<plan-name>.plan.md` — 人類可讀文件

---

## Stage 2: 測試腳本生成（/gen-test 邏輯）

Execute the full `/gen-test` workflow using the L2 plan from Stage 1:

### 2.1 讀取計畫
- **優先讀取** `specs/<plan-name>.layers.json`（L2 結構化資料）
- 解析所有 test cases 和 modules
- 使用預先綁定的 `extracted_data` selector

### 2.2 逐一生成測試
For each test case:
1. Call `mcp__playwright-test__generator_setup_page` with the test plan and seed
2. 使用 L2 的 `extracted_data` 中的 selector 進行操作
3. Execute steps using browser tools (navigate, click, type, etc.)
4. Verify expected results using `browser_verify_*` tools
5. Call `mcp__playwright-test__generator_read_log`
6. Call `mcp__playwright-test__generator_write_test` to save the test file

### 2.3 約束注入
Every `.spec.ts` must include:
- Animation disable (CSS injection in `beforeEach`)
- Time freeze (`page.clock.install()`)
- Third-party API mocking (route handlers)
- Only `getByRole`/`getByLabel`/`data-testid` locators (no `nth-child`)

### 2.4 驗證
- Scan all generated files for forbidden selectors
- Auto-fix any violations

**Stage 2 Output**: `tests/<suite>/<test>.spec.ts`

---

## Stage 3: 測試執行 + 修復 + 報告（/run-test 邏輯）

Execute the full `/run-test` workflow on the tests from Stage 2:

### 3.1 執行測試
- Run via `npx playwright test --trace on --reporter=list` or `mcp__playwright-test__test_run`
- Parse pass/fail/skip counts

### 3.2 自動修復（一次嘗試）
For each failed test:
1. `mcp__playwright-test__test_debug` to enter debug mode
2. `browser_snapshot` to inspect page state
3. Analyze failure cause (selector, timing, auth, assertion)
4. Attempt fix using `Edit` tool
5. Re-run **once**
6. If still fails → mark `test.fixme()` with explanation, move on

### 3.3 生成報告
Save to `reports/YYYYMMDD_e2eqa_HHMM.md`:
- Test summary (pass/fail/skip/rate)
- Per-test details
- Healing attempt records with diffs
- Trace file paths
- Issues found
- Improvement suggestions

**Stage 3 Output**: `reports/YYYYMMDD_e2eqa_HHMM.md`

---

## All Constraints

### Planner (L1 + L2)
1. 提供 storageState 來做預先登入
2. 不要讓 agent 透過 UI 自己建立狀態
3. 所有探索僅供分析，不進行實際測試操作
4. **一次只處理一頁**：L2 extraction 逐 module 處理
5. **Locator 規範**：一律使用 `getByRole`/`getByLabel`/`data-testid`，禁止 XPath、CSS、nth-child

### Generator
1. 一律使用 `getByRole`/`getByLabel` 和 `data-testid`
2. 禁止使用 `nth-child`
3. 關閉動畫（CSS injection）
4. Route handlers mock 掉第三方呼叫
5. 凍結時間（`page.clock.install()`）避免 flaky spinner

### Healer
1. 自動修復限制只嘗試一次就快速失敗
2. 輸出 trace 和 diff 方便定位
3. 找尋 timing 與 multi-step-auth 加強方式

### Agent
1. 不要讓 agent 透過 UI 自己建立狀態

---

## Output

```
specs/
├── <plan-name>.layers.json   # L2 結構化資料 (JSON)
└── <plan-name>.plan.md       # 人類可讀文件 (Markdown)

tests/
└── <suite>/<test>.spec.ts    # Playwright 測試腳本

reports/
└── YYYYMMDD_e2eqa_HHMM.md    # 測試報告

test-results/                  # Playwright native output + traces
```

## Language

All output in 繁體中文 (Traditional Chinese).
