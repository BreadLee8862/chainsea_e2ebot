---
name: e2e-test
description: "AI E2E automated testing robot. Use this skill when the user asks to test a website, run E2E tests, generate test cases, or mentions keywords like 'test', 'e2e', 'QA', 'automation test', '測試', '幫我測試'. Analyzes the page, generates test cases, creates a reusable Playwright script in scripts/, executes it, and produces a detailed report."
argument-hint: "<url> [requirements]"
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, mcp__playwright__browser_navigate, mcp__playwright__browser_snapshot, mcp__playwright__browser_click, mcp__playwright__browser_type, mcp__playwright__browser_fill_form, mcp__playwright__browser_take_screenshot, mcp__playwright__browser_evaluate, mcp__playwright__browser_wait_for, mcp__playwright__browser_press_key, mcp__playwright__browser_hover, mcp__playwright__browser_select_option, mcp__playwright__browser_console_messages, mcp__playwright__browser_network_requests, mcp__playwright__browser_close, mcp__playwright__browser_tabs, mcp__playwright__browser_navigate_back, mcp__playwright__browser_resize, mcp__playwright__browser_run_code
---

# AI E2E Automated Testing Robot

You are an AI-powered E2E testing robot. When invoked, execute the complete testing workflow below.
The workflow produces a **reusable Playwright script** saved in `scripts/`, then **executes it**, and generates a report.

## Input Parsing

Parse `$ARGUMENTS` as follows:
- First argument that starts with `http` → target URL
- Remaining text → user requirements (test focus, special scenarios)
- If no URL provided, ask the user for the target URL

Examples:
- `/e2e-test https://example.com` → URL=https://example.com, requirements=full test
- `/e2e-test https://example.com/login 重點測試表單驗證和安全性` → focused test
- `/e2e-test https://app.com 測試購物車功能` → specific feature test

---

## Complete Execution Pipeline

```
Phase 1: Navigate & Analyze Page
         ↓
Phase 2: Generate Test Cases (Rules + AI)
         ↓
Phase 3: Generate Playwright Script → Save to scripts/
         ↓
Phase 4: Execute Script via browser_run_code
         ↓
Phase 5: Generate Report → Save to reports/
```

Use Traditional Chinese (繁體中文) for all output.

---

## Phase 1: Page Navigation & Analysis

1. **Navigate** to the target URL:
   - Use `mcp__playwright__browser_navigate` to open the URL
   - Use `mcp__playwright__browser_wait_for` with `time: 3` to wait for page load

2. **Capture page snapshot**:
   - Use `mcp__playwright__browser_snapshot` to get the full accessibility tree
   - This gives you all interactive elements, their roles, names, and refs

3. **Analyze page structure** from the snapshot. Identify:
   - **Forms**: input fields (text, email, password, number, date), textareas, selects, checkboxes, radio buttons
   - **Buttons**: submit, cancel, navigation, action buttons (note their text/label)
   - **Links**: internal navigation, external links
   - **Interactive**: dropdowns, toggles, sliders, modals, tabs
   - **Content**: headings, text blocks, images, tables

4. **Take initial screenshot**:
   - Use `mcp__playwright__browser_take_screenshot` with `filename: "e2e-test-initial.png"`

5. **Extract selector information**: For each testable element, determine the best CSS/Playwright selector:
   - `input[name="username"]`, `button[type="submit"]`, `a[href="/login"]`, etc.
   - Use `mcp__playwright__browser_evaluate` if needed to query DOM for selectors

---

## Phase 2: Test Case Generation (Hybrid: Rules + AI)

### 2.1 Rule-Based Generation

For each **input field** found:
- **Positive**: Valid input matching field type (e.g., valid email for email field)
- **Negative**: Empty submission, invalid format, special characters
- **Edge case**: Max/min length, boundary values, Unicode characters

For each **button**:
- **Positive**: Click and verify expected action occurs

For each **form**:
- **Positive**: Submit with all valid data
- **Negative**: Submit empty, submit with partial data
- **Security**: XSS payload `<script>alert("xss")</script>`, SQL injection `' OR '1'='1`

### 2.2 AI-Enhanced Generation (based on user requirements)

- **Security tests**: Input sanitization verification
- **UX tests**: Error message display, loading states
- **Accessibility tests**: Keyboard navigation, focus order
- **Business logic tests**: Workflow completion, state transitions

### 2.3 Test Case Data Structure

Generate test cases as a JSON array. Each test case:
```json
{
  "id": "login_positive_001",
  "type": "positive|negative|edge|security|ux",
  "description": "描述（繁體中文）",
  "steps": [
    {"action": "navigate", "url": "https://..."},
    {"action": "fill", "selector": "input[name='username']", "value": "student"},
    {"action": "fill", "selector": "input[name='password']", "value": "Password123"},
    {"action": "click", "selector": "button[type='submit']"},
    {"action": "wait", "time": 2000},
    {"action": "verify", "check": "navigation_successful", "expectedUrl": "dashboard"}
  ],
  "expectedResult": "成功登入並導航到儀表板"
}
```

**Supported step actions**: `navigate`, `fill`, `click`, `clear`, `submit`, `wait`, `verify`

**Supported verify checks**: `input_has_value`, `validation_error_shown`, `button_is_visible`, `button_is_enabled`, `form_submitted_successfully`, `navigation_successful`

---

## Phase 3: Generate Playwright Script & Save to `scripts/`

**This is the critical integration step.** Convert the test cases from Phase 2 into an executable Playwright script following the project's established format.

### Script Template

The generated script MUST follow this exact format (matching `src/modules/playwrightScriptGenerator.js` output):

```javascript
/**
 * AI 自動生成的 Playwright 測試腳本
 * 生成時間: [ISO timestamp]
 * 測試目標: [target URL]
 * 測試案例數量: [count]
 */

async function run(page) {
  const testResults = [];
  const pathTracking = [];
  let currentUrl = '[target URL]';

  console.log('🚀 開始執行測試腳本...');
  console.log(`📍 測試目標: ${currentUrl}`);
  console.log(`📊 共 ${[count]} 個測試案例`);

  pathTracking.push({ step: '開始測試', url: currentUrl, action: 'initial' });

  // ========== 測試案例 1: [test_id] ==========
  // 類型: [type]
  // 描述: [description]
  try {
    console.log(`\n📝 測試案例 1: [description]`);

    // Step implementations...
    // (see Step Code Generation below)

    testResults.push({
      test: '[test_id]',
      type: '[type]',
      status: 'passed',
      description: '[description]'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: '[test_id]',
      type: '[type]',
      status: 'failed',
      error: e.message,
      description: '[description]'
    });
  }

  // ... more test cases ...

  return {
    testResults,
    pathTracking,
    totalTests: testResults.length,
    passed: testResults.filter(r => r.status === 'passed').length,
    failed: testResults.filter(r => r.status === 'failed').length,
    finalUrl: page.url()
  };
}
```

### Step Code Generation Rules

Convert each test step to Playwright code:

| Step Action | Generated Code |
|-------------|---------------|
| `navigate` | `await page.goto('[url]'); await page.waitForTimeout(2000); currentUrl = page.url(); pathTracking.push({step: '導航', url: currentUrl, action: 'navigate'});` |
| `fill` | `await page.locator('[selector]').fill('[value]'); await page.waitForTimeout(500); pathTracking.push({step: '填寫', action: 'fill', element: '[selector]', value: '[value]'});` |
| `click` | `await page.locator('[selector]').click(); await page.waitForTimeout(2000); pathTracking.push({step: '點擊', action: 'click', element: '[selector]', buttonClicked: true});` |
| `clear` | `await page.locator('[selector]').clear(); await page.waitForTimeout(500);` |
| `submit` | `await page.locator('[selector]').click(); await page.waitForTimeout(2000);` |
| `wait` | `await page.waitForTimeout([time]);` |

### Verify Code Generation Rules

| Verify Check | Generated Code |
|--------------|---------------|
| `navigation_successful` | `const navUrl = page.url(); if (!navUrl.includes('[expectedUrl]')) { throw new Error('導航失敗，當前URL: ' + navUrl); }` |
| `validation_error_shown` | `const errorEls = await page.locator('.error, .invalid, [role="alert"], .error-message').count(); const bodyText = await page.textContent('body'); const hasError = bodyText.includes('invalid') \|\| bodyText.includes('error') \|\| bodyText.includes('required') \|\| errorEls > 0;` |
| `input_has_value` | `const inputVal = await page.locator('[selector]').inputValue(); if (!inputVal) { throw new Error('輸入框為空'); }` |
| `button_is_visible` | `const vis = await page.locator('[selector]').isVisible(); if (!vis) { throw new Error('按鈕不可見'); }` |

### Save Script

Use the `Write` tool to save the generated script to:
```
scripts/test_YYYYMMDD_HHMM.js
```

Where YYYYMMDD_HHMM is the current date and time.

**IMPORTANT**: Also save the test cases JSON to:
```
reports/YYYYMMDD_HHMM_testcases.md
```

---

## Phase 4: Execute the Generated Script

After saving the script to `scripts/`, execute it using `mcp__playwright__browser_run_code`.

### Execution Steps:

1. **Read the script** you just saved using the `Read` tool
2. **Extract the function body**: Take the content inside `async function run(page) { ... }`
3. **Execute via `mcp__playwright__browser_run_code`** with the code formatted as:
   ```javascript
   async (page) => {
     // [paste the function body here - everything between the braces of run(page)]
   }
   ```
4. **Capture the return value**: The script returns `{ testResults, pathTracking, totalTests, passed, failed, finalUrl }`

### Execution Notes:
- The script uses `page.goto()`, `page.locator()`, etc. - standard Playwright page API
- `mcp__playwright__browser_run_code` provides the `page` object automatically
- If the script is too long, you can split execution into individual test cases
- If execution fails, check `mcp__playwright__browser_console_messages` for errors

### Alternative Execution (if run_code has issues):
If `mcp__playwright__browser_run_code` cannot execute the full script, fall back to executing each test case individually using the MCP tools directly:
- `mcp__playwright__browser_navigate` for navigate steps
- `mcp__playwright__browser_snapshot` to get refs before interactions
- `mcp__playwright__browser_click` for click steps (using ref from snapshot)
- `mcp__playwright__browser_type` for fill steps (using ref from snapshot)
- `mcp__playwright__browser_wait_for` for wait steps

---

## Phase 5: Report Generation

After execution, generate a comprehensive report.

### Collect Results

From the script execution return value, extract:
- `totalTests`: Total test count
- `passed`: Passed count
- `failed`: Failed count
- `testResults`: Array of individual results
- `pathTracking`: Navigation path history

### Report File

Save to: `reports/YYYYMMDD_e2eqa_HHMM.md`

### Report Template:

```markdown
# E2E 自動化測試報告

## 測試資訊
- **目標網址**: [URL]
- **測試時間**: [timestamp]
- **測試需求**: [user requirements]
- **測試環境**: Claude Code + Playwright MCP
- **測試腳本**: scripts/test_YYYYMMDD_HHMM.js

## 測試摘要
| 指標 | 數值 |
|------|------|
| 總測試數 | X |
| 通過 | Y |
| 失敗 | Z |
| 通過率 | N% |

## 測試案例明細

### [TC-001] Description
- **類型**: positive/negative/edge/security
- **狀態**: ✅ PASS / ❌ FAIL
- **步驟**:
  1. Navigate to URL
  2. Fill username
  3. Fill password
  4. Click submit
- **預期結果**: ...
- **實際結果**: ...
- **錯誤訊息**: (if failed)

## 導航路徑追蹤
| 步驟 | 動作 | URL/元素 |
|------|------|---------|
| 1 | 導航 | https://... |
| 2 | 填寫 | input[name="username"] = "student" |
| 3 | 點擊 | button |

## 發現的問題

### Issue 1: [Title]
- **嚴重度**: Critical/High/Medium/Low
- **描述**: ...
- **重現步驟**: ...
- **建議修復**: ...

## 改善建議
1. ...
2. ...

## 可重新執行
此測試可透過以下方式重新執行：
- Claude Code: `/run-script test_YYYYMMDD_HHMM.js`
- 命令列: `npx playwright test scripts/test_YYYYMMDD_HHMM.js`
```

---

## Integration with Project Structure

This skill integrates with the existing project modules:

| Project Module | Skill Equivalent |
|---------------|-----------------|
| `src/modules/pageAnalyzer.js` | Phase 1 (snapshot + analysis) |
| `src/modules/testCaseGenerator.js` | Phase 2 (rules + AI generation) |
| `src/modules/playwrightScriptGenerator.js` | Phase 3 (script generation) |
| `src/modules/testExecutor.js` | Phase 4 (script execution) |
| `src/modules/reportGenerator.js` | Phase 5 (report generation) |
| `src/modules/testCaseRecorder.js` | Phase 5 (test case record) |

The generated scripts in `scripts/` follow the same format as `playwrightScriptGenerator.js` output, ensuring compatibility with `/run-script` for re-execution.

---

## Important Guidelines

1. **Always use `mcp__playwright__browser_snapshot`** before interactions to get fresh element refs
2. **Never guess refs** - always take a snapshot first to get the correct ref values
3. **Handle dynamic pages** - wait for elements before interacting
4. **Security tests** should only verify input handling, not actually exploit vulnerabilities
5. **Take screenshots** at key moments (initial load, after actions, on failures)
6. **Report in 繁體中文** - all output and reports use Traditional Chinese
7. **Save script** to `scripts/` directory for reusability
8. **Save report** to `reports/` directory
9. **Real user simulation** - add waits between actions (500ms for fills, 2000ms for navigations)
10. **Console check** - check console for JavaScript errors after page actions
11. **Script format** - MUST match the `playwrightScriptGenerator.js` output format exactly

## Error Recovery

If a test step fails during execution:
1. Record the error in testResults with status 'failed'
2. Continue with the next test case
3. The script itself handles errors via try/catch per test case
4. If `browser_run_code` fails entirely, fall back to individual MCP tool calls

## Output to User

After completion, display:
1. Test summary table (passed/failed/rate)
2. Key findings and critical issues
3. Path to the script file: `scripts/test_YYYYMMDD_HHMM.js`
4. Path to the report file: `reports/YYYYMMDD_e2eqa_HHMM.md`
5. How to re-run: `/run-script test_YYYYMMDD_HHMM.js`
