---
name: e2e-pipeline
description: "一鍵執行完整的 E2E 測試流程：規劃測試計畫、生成 Playwright 測試腳本、執行測試並自動修復、輸出報告。整合 plan-test、gen-test、run-test 三個階段。觸發關鍵字：'e2e', 'pipeline', 'full test', '完整測試', '全流程', '自動化測試'。"
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, mcp__playwright-test__planner_setup_page, mcp__playwright-test__planner_save_plan, mcp__playwright-test__generator_setup_page, mcp__playwright-test__generator_read_log, mcp__playwright-test__generator_write_test, mcp__playwright-test__browser_navigate, mcp__playwright-test__browser_snapshot, mcp__playwright-test__browser_click, mcp__playwright-test__browser_close, mcp__playwright-test__browser_type, mcp__playwright-test__browser_hover, mcp__playwright-test__browser_press_key, mcp__playwright-test__browser_select_option, mcp__playwright-test__browser_drag, mcp__playwright-test__browser_evaluate, mcp__playwright-test__browser_file_upload, mcp__playwright-test__browser_handle_dialog, mcp__playwright-test__browser_wait_for, mcp__playwright-test__browser_take_screenshot, mcp__playwright-test__browser_console_messages, mcp__playwright-test__browser_network_requests, mcp__playwright-test__browser_navigate_back, mcp__playwright-test__browser_tabs, mcp__playwright-test__browser_verify_element_visible, mcp__playwright-test__browser_verify_text_visible, mcp__playwright-test__browser_verify_list_visible, mcp__playwright-test__browser_verify_value, mcp__playwright-test__test_run, mcp__playwright-test__test_list, mcp__playwright-test__test_debug, mcp__playwright-test__browser_generate_locator
---

# E2E Pipeline — 一鍵全流程

使用方式：`/e2e-pipeline <url> [--prd <spec-path>] [--auth <storageState.json>] [--depth <N>] [--project <name>]`

---

## Input Parsing

Parse `$ARGUMENTS`:
- First argument starting with `http` → target URL
- `--prd <path>` → PRD/Spec 需求文件路徑
- `--auth <path>` → storageState JSON 路徑（預先登入狀態）
- `--depth <N>` → DFS 探索深度（預設 3）
- `--project <name>` → Playwright project name (e.g., `chromium`)

If no URL provided, ask the user for the target URL.

---

## Pipeline Overview

```
Stage 1: Plan  ──→ specs/*.plan.md
Stage 2: Generate ──→ tests/**/*.spec.ts
Stage 3: Run + Heal ──→ reports/*.md
```

Report progress to the user after each stage completes.

---

## Stage 1: 測試計畫生成（/plan-test 邏輯）

Execute the full `/plan-test` workflow:

### 1.1 Seed 檔案準備
- Read `seed.spec.ts`
- If `--auth` provided, create modified seed with `test.use({ storageState: '<path>' })`
- Call `mcp__playwright-test__planner_setup_page` with seed file

### 1.2 DFS 網頁探索
- Start from the target URL
- Use `browser_navigate` + `browser_snapshot` for each page
- Extract and classify all interactive elements (Forms, Buttons, Links, Interactive, Content)
- Recursively explore same-domain links up to `--depth` levels
- Build a complete Site Map

### 1.3 測試計畫生成
- If PRD provided: map requirements to Site Map elements
- If no PRD: infer user flows from navigation patterns
- Generate test scenarios: Happy Path, Edge Cases, Error Handling, Cross-page Flows
- Each test includes: name, steps, expected results, suite, target file path

### 1.4 儲存計畫
- Call `mcp__playwright-test__planner_save_plan`
- Save to `specs/<plan-name>.plan.md`

**Stage 1 Output**: `specs/<plan-name>.plan.md`

---

## Stage 2: 測試腳本生成（/gen-test 邏輯）

Execute the full `/gen-test` workflow using the plan from Stage 1:

### 2.1 讀取計畫
- Read the plan file generated in Stage 1
- Parse all test suites and test cases

### 2.2 逐一生成測試
For each test case:
1. Call `mcp__playwright-test__generator_setup_page` with the test plan and seed
2. Execute steps using browser tools (navigate, click, type, etc.)
3. Verify expected results using `browser_verify_*` tools
4. Call `mcp__playwright-test__generator_read_log`
5. Call `mcp__playwright-test__generator_write_test` to save the test file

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

## All Constraints (from Notice.md)

### Planner
1. 提供 storageState 來做預先登入
2. 不要讓 agent 透過 UI 自己建立狀態
3. 所有探索僅供分析，不進行實際測試操作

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

## Output

- `specs/<plan-name>.plan.md` — Test plan
- `tests/<suite>/<test>.spec.ts` — Test files
- `reports/YYYYMMDD_e2eqa_HHMM.md` — Test report
- `test-results/` — Playwright native output + traces

## Language

All output in 繁體中文 (Traditional Chinese).
