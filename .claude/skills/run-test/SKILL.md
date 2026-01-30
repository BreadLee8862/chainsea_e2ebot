---
name: run-test
description: "執行 Playwright 測試腳本並自動修復失敗的測試。使用 npx playwright test 執行測試，失敗時進行一次性自動修復嘗試，最終生成詳細的測試報告。觸發關鍵字：'run test', 'execute test', '執行測試', '跑測試', 'heal test', '修復測試'。"
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, mcp__playwright-test__test_run, mcp__playwright-test__test_list, mcp__playwright-test__test_debug, mcp__playwright-test__browser_snapshot, mcp__playwright-test__browser_evaluate, mcp__playwright-test__browser_console_messages, mcp__playwright-test__browser_network_requests, mcp__playwright-test__browser_generate_locator
---

# Run Test — 測試執行 + 自動修復 + 報告

使用方式：`/run-test [test-path] [--trace] [--project <name>]`

---

## Input Parsing

Parse `$ARGUMENTS`:
- First argument → test file or directory path (e.g., `tests/login/` or `tests/login/happy-path.spec.ts`)
- `--trace` → enable trace recording
- `--project <name>` → Playwright project name (e.g., `chromium`)

If no path provided, list all available tests and let user choose.

---

## Phase 1: 測試探索

1. If no test path specified, call `mcp__playwright-test__test_list` to list all available tests
2. Display test list to user and let them choose which to execute
3. If path is specified, proceed directly

## Phase 2: 執行測試

Execute tests using one of:

### Option A: Bash execution (preferred for full output)
```bash
npx playwright test [path] --trace on --reporter=list
```

### Option B: MCP execution
Call `mcp__playwright-test__test_run` with:
- `locations`: Array of test paths
- `projects`: Array of project names (if `--project` specified)

### Parse Results
- Count passed / failed / skipped tests
- Capture error messages for failed tests
- Collect trace file paths

## Phase 3: 自動修復（Healing）— 僅一次嘗試

For each **failed** test:

1. **Debug**: Call `mcp__playwright-test__test_debug` to enter debug mode for the failing test
2. **Inspect**: Use `browser_snapshot` to check the current page state
3. **Analyze Failure**: Determine the root cause:
   - **Selector issue**: Element reference changed or no longer valid
   - **Timing issue**: Element not yet loaded, animation in progress
   - **Auth issue**: storageState expired or invalid
   - **Assertion mismatch**: Expected value differs from actual

4. **Attempt Fix**:
   - **Selector fix**: Use `browser_generate_locator` to get a fresh locator, then use `Edit` to update the test file
   - **Timing fix**: Use `Edit` to add appropriate `waitFor` calls
   - **Auth fix**: Log a warning about expired storageState
   - **Assertion fix**: Use `Edit` to update the expected value if appropriate

5. **Re-run Once**: Execute the fixed test **exactly once** using `mcp__playwright-test__test_run`

6. **If still fails**: Mark with `test.fixme()` and add a comment explaining the issue:
   ```typescript
   test.fixme('Selector changed: button "Submit" no longer found. Needs manual review.');
   ```
   Then **move on** — do not retry again.

## Phase 4: 輸出 Trace 與 Diff

1. Collect Playwright trace files from `test-results/` directory
2. For each modified test file, capture the before/after diff using `Bash`:
   ```bash
   git diff tests/
   ```
3. Include trace file paths in the report

## Phase 5: 生成報告

Save report to `reports/YYYYMMDD_e2eqa_HHMM.md` with this structure:

```markdown
# E2E 測試報告

## 測試摘要
| 指標 | 數值 |
|------|------|
| 總測試數 | X |
| 通過 | Y |
| 失敗 | Z |
| 跳過 | W |
| 通過率 | N% |

## 測試明細

### [Test Name]
- **檔案**: tests/suite/test.spec.ts
- **狀態**: PASS / FAIL / FIXME
- **錯誤訊息**: (if failed)
- **修復嘗試**: (if healed)
  - 問題: [description]
  - 修復: [what was changed]
  - 結果: 成功 / 仍然失敗

## 修復紀錄（Diff）
(git diff output for modified files)

## Trace 檔案
- test-results/[test-name]/trace.zip

## 發現的問題
1. [Issue description]
2. [Issue description]

## 改善建議
1. [Suggestion]
2. [Suggestion]
```

---

## Constraints (from Notice.md)

1. 自動修復限制只嘗試**一次**就快速失敗
2. 輸出 trace 和 diff 方便定位
3. 找尋 timing 與 multi-step-auth 加強方式
4. 不要讓 agent 透過 UI 自己建立狀態

## Output

- `reports/YYYYMMDD_e2eqa_HHMM.md` — Test report
- `test-results/` — Playwright native output
- Trace file links

## Language

All output in 繁體中文 (Traditional Chinese).
