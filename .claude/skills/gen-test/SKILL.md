---
name: gen-test
description: "根據測試計畫生成 Playwright 測試腳本。讀取 specs/ 中的計畫文件，逐一為每個測試場景生成 .spec.ts 測試檔案，嚴格遵守 locator 規範與穩定性要求。觸發關鍵字：'generate test', 'gen test', '生成測試', '產生腳本', '生成腳本'。"
allowed-tools: Read, Write, Glob, Grep, mcp__playwright-test__generator_setup_page, mcp__playwright-test__generator_read_log, mcp__playwright-test__generator_write_test, mcp__playwright-test__browser_navigate, mcp__playwright-test__browser_snapshot, mcp__playwright-test__browser_click, mcp__playwright-test__browser_type, mcp__playwright-test__browser_hover, mcp__playwright-test__browser_press_key, mcp__playwright-test__browser_select_option, mcp__playwright-test__browser_drag, mcp__playwright-test__browser_evaluate, mcp__playwright-test__browser_file_upload, mcp__playwright-test__browser_handle_dialog, mcp__playwright-test__browser_wait_for, mcp__playwright-test__browser_verify_element_visible, mcp__playwright-test__browser_verify_text_visible, mcp__playwright-test__browser_verify_list_visible, mcp__playwright-test__browser_verify_value
---

# Gen Test — 測試腳本生成

使用方式：`/gen-test <plan-path> [--seed <seed-file>]`

---

## Input Parsing

Parse `$ARGUMENTS`:
- First argument → path to test plan file (e.g., `specs/my-app.plan.md`)
- `--seed <path>` → custom seed file path (預設 `seed.spec.ts`)

If no plan path provided, use `Glob` to find available plans in `specs/*.plan.md` and ask user to choose.

---

## Phase 1: 讀取計畫

1. Use `Read` to load the specified `specs/*.plan.md` test plan
2. Parse all test suites and test cases from the plan
3. Confirm seed file path (default: `seed.spec.ts`)
4. Read `references/constraints.md` for constraint rules

## Phase 2: 逐一生成測試

For each test case in the plan:

1. **Setup**: Call `mcp__playwright-test__generator_setup_page` with:
   - `plan`: The test case plan text (steps + expected results)
   - `seedFile`: The seed file path

2. **Execute Steps**: Follow the plan steps using browser tools:
   - `browser_navigate` for navigation
   - `browser_snapshot` to get page state
   - `browser_click` for click actions
   - `browser_type` for text input
   - `browser_hover` for hover actions
   - `browser_select_option` for dropdowns
   - `browser_press_key` for keyboard actions
   - `browser_wait_for` for waiting conditions

3. **Verify Results**: Use verification tools:
   - `browser_verify_element_visible` for element presence
   - `browser_verify_text_visible` for text content
   - `browser_verify_list_visible` for list items
   - `browser_verify_value` for input values

4. **Read Log**: Call `mcp__playwright-test__generator_read_log` to capture execution log

5. **Write Test**: Call `mcp__playwright-test__generator_write_test` with:
   - `fileName`: The target test file path from the plan (e.g., `tests/<suite>/<test>.spec.ts`)
   - `code`: The generated test code

## Phase 3: 生成後約束注入

Every generated `.spec.ts` file MUST include these stability patterns:

### Disable Animations
```typescript
test.beforeEach(async ({ page }) => {
  // Disable CSS animations
  await page.addStyleTag({
    content: '*, *::before, *::after { animation-duration: 0s !important; transition-duration: 0s !important; }'
  });
  // Freeze time to avoid flaky spinners
  await page.clock.install();
});
```

### Mock Third-party API Calls
```typescript
// Mock third-party APIs via route handlers
await page.route('**/api/third-party/**', route =>
  route.fulfill({ status: 200, body: '{}' })
);
```

### Locator Rules
- **ALWAYS use**: `getByRole()`, `getByLabel()`, `data-testid`
- **NEVER use**: `nth-child`, CSS positional selectors

## Phase 4: 生成後驗證

After generating all test files:

1. Use `Glob` to scan all generated `tests/**/*.spec.ts` files
2. Use `Grep` to search for forbidden selectors:
   - Search for `nth-child` → must be zero matches
   - Search for `nth-of-type` → must be zero matches
3. If forbidden selectors found, use `Read` + `Write` to replace them with `getByRole` / `data-testid` equivalents
4. Verify all files contain `page.clock.install()` and animation disable code

---

## Constraints (from Notice.md)

1. 一律使用 `getByRole`/`getByLabel` 和 `data-testid`
2. **禁止**使用 `nth-child`
3. 關閉動畫（CSS injection）
4. Route handlers mock 掉第三方呼叫
5. 凍結時間（`page.clock.install()`）避免 flaky spinner
6. 不要讓 agent 透過 UI 自己建立狀態

## Output

- `tests/<suite-name>/<test-name>.spec.ts` — Playwright test files

## Language

All output in 繁體中文 (Traditional Chinese).
