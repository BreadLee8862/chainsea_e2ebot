---
name: plan-test
description: "根據 PRD/Spec 文件與網頁結構分析，生成結構化的 Playwright 測試計畫。使用 DFS 演算法探索網站架構，結合需求文件產出完整的測試案例規劃。觸發關鍵字：'plan test', 'test plan', '測試計畫', '規劃測試', 'analyze'。"
allowed-tools: Read, Write, Glob, Grep, mcp__playwright-test__planner_setup_page, mcp__playwright-test__planner_save_plan, mcp__playwright-test__browser_navigate, mcp__playwright-test__browser_snapshot, mcp__playwright-test__browser_click, mcp__playwright-test__browser_close, mcp__playwright-test__browser_evaluate, mcp__playwright-test__browser_wait_for, mcp__playwright-test__browser_hover, mcp__playwright-test__browser_take_screenshot, mcp__playwright-test__browser_console_messages, mcp__playwright-test__browser_network_requests, mcp__playwright-test__browser_navigate_back, mcp__playwright-test__browser_tabs, mcp__playwright-test__browser_press_key, mcp__playwright-test__browser_type, mcp__playwright-test__browser_select_option, mcp__playwright-test__browser_drag, mcp__playwright-test__browser_file_upload, mcp__playwright-test__browser_handle_dialog
---

# Plan Test — 測試計畫生成

使用方式：`/plan-test <url> [--prd <spec-path>] [--auth <storageState.json>] [--depth <N>]`

---

## Input Parsing

Parse `$ARGUMENTS`:
- First argument starting with `http` → target URL
- `--prd <path>` → PRD/Spec 需求文件路徑
- `--auth <path>` → storageState JSON 路徑（預先登入狀態）
- `--depth <N>` → DFS 探索深度（預設 3）

If no URL provided, ask the user for the target URL.

---

## Phase 1: 輸入解析與準備

1. Parse URL, `--prd`, `--auth`, `--depth` from `$ARGUMENTS`
2. If `--prd` is provided, use `Read` to load and understand the PRD/Spec document
3. Read `references/constraints.md` for constraint rules

## Phase 2: Seed 檔案準備

1. Read the existing `seed.spec.ts` file
2. If `--auth` is provided, create a modified seed that includes:
   ```typescript
   test.use({ storageState: '<auth-path>' });
   ```
3. Call `mcp__playwright-test__planner_setup_page` with the seed file path

## Phase 3: DFS 網頁探索

Perform a Depth-First Search exploration of the website:

### Algorithm

```
function dfs(url, depth, visited, siteMap):
  if depth <= 0 or url in visited: return
  visited.add(url)

  1. browser_navigate(url)
  2. browser_snapshot() → capture accessibility tree
  3. Extract and classify all interactive elements
  4. Extract all same-domain internal links
  5. Record page info in siteMap
  6. For each unvisited internal link:
     dfs(link, depth - 1, visited, siteMap)
```

### Element Classification

For each page, classify elements into:

| Category | Elements |
|----------|----------|
| Forms | input fields, textareas, selects, checkboxes, radio buttons |
| Buttons | submit, action, navigation buttons |
| Links | internal routes, external links |
| Interactive | modals, dropdowns, tabs, accordions |
| Content | headings, tables, lists |

### Site Map Structure

Build a complete site map recording for each page:
- URL and page title
- All classified elements with their roles, labels, and refs
- Form structures (which fields belong to which form)
- Navigation relationships between pages

## Phase 4: 測試計畫生成

### With PRD/Spec (`--prd` provided)
- Use the PRD requirements as the primary axis
- Map each requirement to discovered pages and elements from the Site Map
- Generate test scenarios covering each requirement

### Without PRD/Spec
- Use the exploration results as the primary axis
- Infer main user flows from navigation patterns
- Generate test scenarios based on discovered functionality

### Test Scenario Categories

For each identified flow, generate scenarios in these categories:
1. **Happy Path** — Normal successful flow
2. **Edge Cases** — Boundary conditions, unusual inputs
3. **Error Handling** — Invalid data, missing fields, server errors
4. **Cross-page Flows** — Multi-step workflows across pages

### Each Test Case Must Include
- Name (descriptive test case name)
- Steps (ordered list of user actions)
- Expected Results (what should happen after each step)
- Suite name (logical grouping)
- Target test file path (`tests/<suite-name>/<test-name>.spec.ts`)

## Phase 5: 儲存計畫

1. Call `mcp__playwright-test__planner_save_plan` with the structured plan data:
   - `name`: Plan name derived from the URL/site
   - `fileName`: `specs/<plan-name>.plan.md`
   - `overview`: Brief description of the application
   - `suites`: Array of test suites, each containing test cases with name, file, steps, expectedResults

2. Also save the plan using `Write` tool to `specs/<plan-name>.plan.md`

---

## Constraints (from Notice.md)

1. **storageState for auth**: Provide `storageState` for pre-login; never create login state through UI
2. **Agent must not build state via UI**: The agent must not perform login or other state-building actions through the browser UI
3. **Exploration only**: All browsing during this phase is for analysis only — do not perform actual test operations

## Output

- `specs/<plan-name>.plan.md` — Structured test plan

## Language

All output in 繁體中文 (Traditional Chinese).
