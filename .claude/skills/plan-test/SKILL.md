---
name: plan-test
description: "根據 PRD/Spec 文件與網頁結構分析，生成結構化的 Playwright 測試計畫。採用 L1+L2 分層架構：L1 場景模組化、L2 元素抽取與精煉。觸發關鍵字：'plan test', 'test plan', '測試計畫', '規劃測試', 'analyze'。"
allowed-tools: Read, Write, Glob, Grep, mcp__playwright-test__planner_setup_page, mcp__playwright-test__planner_save_plan, mcp__playwright-test__browser_navigate, mcp__playwright-test__browser_snapshot, mcp__playwright-test__browser_click, mcp__playwright-test__browser_close, mcp__playwright-test__browser_evaluate, mcp__playwright-test__browser_wait_for, mcp__playwright-test__browser_hover, mcp__playwright-test__browser_take_screenshot, mcp__playwright-test__browser_console_messages, mcp__playwright-test__browser_network_requests, mcp__playwright-test__browser_navigate_back, mcp__playwright-test__browser_tabs, mcp__playwright-test__browser_press_key, mcp__playwright-test__browser_type, mcp__playwright-test__browser_select_option, mcp__playwright-test__browser_drag, mcp__playwright-test__browser_file_upload, mcp__playwright-test__browser_handle_dialog, mcp__playwright-test__browser_generate_locator
---

# Plan Test — 分層測試計畫生成 (L1 + L2)

使用方式：`/plan-test <url> [--prd <spec-path>] [--auth <storageState.json>]`

---

## 架構概覽

```
┌─────────────────────────────────────────────────────────────────┐
│                     Plan Test Pipeline                          │
├─────────────────────────────────────────────────────────────────┤
│  Phase 1: 輸入解析                                               │
│     ↓                                                           │
│  Phase 2: Seed 準備                                              │
│     ↓                                                           │
│  Phase 3: L1 場景模組化  ──→  JSON (extracted_data: [])         │
│     ↓                                                           │
│  Phase 4: L2 元素抽取    ──→  JSON (extracted_data: populated)  │
│     ↓                                                           │
│  Phase 5: L2 精煉驗證    ──→  JSON (selectors refined)          │
│     ↓                                                           │
│  Phase 6: 儲存輸出                                               │
└─────────────────────────────────────────────────────────────────┘
```

---

## Input Parsing

Parse `$ARGUMENTS`:
- First argument starting with `http` → target URL
- `--prd <path>` → PRD/Spec 需求文件路徑
- `--auth <path>` → storageState JSON 路徑（預先登入狀態）

If no URL provided, ask the user for the target URL.

---

## Phase 1: 輸入解析與準備

1. Parse URL, `--prd`, `--auth` from `$ARGUMENTS`
2. If `--prd` is provided, use `Read` to load and understand the PRD/Spec document
3. Read `references/constraints.md` for constraint rules
4. Read `references/layers-schema.json` for output format specification

## Phase 2: Seed 檔案準備

1. Read the existing `seed.spec.ts` file
2. If `--auth` is provided, create a modified seed that includes:
   ```typescript
   test.use({ storageState: '<auth-path>' });
   ```
3. Call `mcp__playwright-test__planner_setup_page` with the seed file path

---

## Phase 3: L1 場景模組化

**目標**：將 PRD 轉成結構化 JSON，以 URL 變化為模組切分點

### 3.1 模組切分規則

- **關鍵原則**：當某個動作導致 URL 變化時，該動作為模組邊界 (Module Boundary)
- 前後步驟分配到不同 module
- 每個 module 對應單一頁面 URL

### 3.2 前置操作處理 (Prerequisites)

**重要**：某些頁面可能需要前置操作才能存取（如登入、權限設定等）

#### 處理原則
1. **依照 PRD 內容執行**：所有前置操作必須嚴格依照 PRD 描述的流程進行
2. **使用提供的資訊**：登入帳號、密碼等資訊必須使用 PRD 或用戶提供的資料
3. **記錄前置條件**：在 module 中標記 `prerequisites` 欄位

#### 前置操作類型
| 類型 | 說明 | 處理方式 |
|-----|------|---------|
| 登入 | 需要登入才能存取的頁面 | 依 PRD 提供的帳密執行登入流程 |
| 權限 | 需要特定角色權限 | 依 PRD 描述切換角色或使用對應帳號 |
| 資料準備 | 需要預先建立的資料 | 依 PRD 步驟建立必要資料 |
| 狀態設定 | 需要特定應用狀態 | 依 PRD 執行狀態設定步驟 |

#### Module 結構（含前置操作）

```json
{
  "url": "http://example.com/dashboard",
  "purpose": "User dashboard (requires login)",
  "prerequisites": {
    "requires_auth": true,
    "auth_steps": [
      {
        "step": "Navigate to login page",
        "action": "navigate",
        "target": "http://example.com/login"
      },
      {
        "step": "Enter email 'user@example.com' (from PRD)",
        "action": "input",
        "field": "email"
      },
      {
        "step": "Enter password (from PRD)",
        "action": "input",
        "field": "password"
      },
      {
        "step": "Click login button",
        "action": "click"
      }
    ],
    "prd_reference": "PRD Section 2.1 - Login Flow"
  },
  "execution_steps": [...]
}
```

### 3.3 步驟分類

為每個 execution_step 標記 action 類型：
- `navigate`: 頁面導航
- `click`: 點擊操作
- `input`: 輸入文字
- `select`: 下拉選擇
- `assert`: 斷言驗證
- `wait`: 等待條件
- `hover`: 懸停操作
- `drag`: 拖曳操作

### 3.3 L1 輸出格式

```json
{
  "testCase": "Login User with incorrect email and password",
  "suite": "authentication",
  "priority": "high",
  "category": "error_handling",
  "modules": [
    {
      "url": "http://example.com",
      "purpose": "Home page of the application",
      "execution_steps": [
        {
          "step": "Launch browser and navigate to url 'http://example.com'",
          "action": "navigate",
          "extracted_data": []
        },
        {
          "step": "Click on 'Signup / Login' button",
          "action": "click",
          "extracted_data": []
        }
      ]
    },
    {
      "url": "http://example.com/login",
      "purpose": "Login page for user credentials",
      "execution_steps": [
        {
          "step": "Enter incorrect email address",
          "action": "input",
          "extracted_data": []
        },
        {
          "step": "Enter incorrect password",
          "action": "input",
          "extracted_data": []
        },
        {
          "step": "Click 'login' button",
          "action": "click",
          "extracted_data": []
        },
        {
          "step": "Verify error 'Your email or password is incorrect!' is visible",
          "action": "assert",
          "extracted_data": []
        }
      ]
    }
  ],
  "metadata": {
    "layer_version": "L1",
    "prd_source": "specs/login.prd.md"
  }
}
```

**注意**：L1 階段 `extracted_data` 保持空陣列，由 L2 階段填充

---

## Phase 4: L2 元素抽取 (UI Elements Extraction)

**目標**：為每個步驟抽取對應的 UI 元素 selector

### 4.1 處理原則

- **一次只處理一頁**：逐 module 處理，避免跨頁面混淆
- 對每個 execution_step，挑出「要自動化這一步所需的 UI 元件」
- 使用 `browser_snapshot` 和 `browser_generate_locator` 獲取精確定位器

### 4.2 元素抽取流程

For each module:

#### 4.2.1 處理前置操作（如有）
If module has `prerequisites`:
1. 依序執行 `prerequisites.auth_steps` 中的每個步驟
2. 使用 PRD 提供的資訊（帳號、密碼等）進行操作
3. 每個前置步驟同樣需要抽取 `extracted_data`
4. 確認前置操作完成後再進入主要頁面

#### 4.2.2 主要元素抽取
1. `browser_navigate` to module URL
2. `browser_snapshot` capture current page state
3. For each step in module.execution_steps:
   - Identify required UI elements
   - Use `browser_generate_locator` to get stable locators
   - Populate `extracted_data` array

### 4.3 ExtractedElement 結構

```json
{
  "type": "button|input|link|select|checkbox|radio|textarea|text|image",
  "request_description": "可讀的描述：敘述這個元素是幹嘛的",
  "identifier_type": "data-testid|role|label",
  "identifier_tracking": "具體的 locator 值（如 getByRole('button', { name: 'Submit' })）"
}
```

### 4.4 定位器規範

**一律使用以下三種定位器**（禁止 XPath、CSS）：

| 定位器 | 用途 | 範例 |
|-------|------|------|
| `data-testid` | 專為測試設計的屬性 | `getByTestId('submit-btn')` |
| `getByRole` | 根據 ARIA 角色定位 | `getByRole('button', { name: 'Submit' })` |
| `getByLabel` | 表單欄位 | `getByLabel('Email')` |

**優先順序**：`data-testid` > `getByRole` > `getByLabel`

### 4.5 L2 輸出範例

```json
{
  "step": "Click on 'Signup / Login' button",
  "action": "click",
  "extracted_data": [
    {
      "type": "link",
      "request_description": "Navigation link to Signup/Login page",
      "identifier_type": "role",
      "identifier_tracking": "getByRole('link', { name: 'Signup / Login' })"
    }
  ]
}
```

```json
{
  "step": "Enter email address",
  "action": "input",
  "extracted_data": [
    {
      "type": "input",
      "request_description": "Email input field",
      "identifier_type": "label",
      "identifier_tracking": "getByLabel('Email')"
    }
  ]
}
```

---

## Phase 5: L2 精煉驗證 (Refinement)

**目標**：精煉並驗證 selector 品質

### 5.1 精煉檢查項目

| 問題類型 | 檢查方式 | 修復策略 |
|---------|---------|---------|
| 使用禁止的定位器 | XPath、CSS、nth-child | 改用 role/label/testid |
| Selector 重複 | 同一步驟多個相同定位器 | 保留最穩定的一個 |
| Selector 不穩定 | 包含動態 ID、index | 改用 role/label/testid |
| 步驟對應不清 | element 與 action 不匹配 | 重新對應正確元素 |

### 5.2 精煉流程

For each module:
1. **驗證定位器類型**：確保只使用 `data-testid`/`getByRole`/`getByLabel`
2. 檢查每個 step 的 extracted_data
3. 移除重複的 locator
4. 驗證 locator 是否真的能定位到元素
5. 優先保留 `data-testid` > `role` > `label`
6. 更新 metadata.layer_version 為 "L2-refined"

### 5.3 精煉後輸出

```json
{
  "step": "Click on 'Signup / Login' button",
  "action": "click",
  "extracted_data": [
    {
      "type": "link",
      "request_description": "Navigation link to Signup/Login page",
      "identifier_type": "role",
      "identifier_tracking": "getByRole('link', { name: 'Signup / Login' })"
    }
  ]
}
```

---

## Phase 6: 儲存輸出

### 6.1 JSON 計畫檔

Save structured JSON to `specs/<plan-name>.layers.json`:
```javascript
{
  testCases: [...],  // Array of L2-refined test case objects
  metadata: {
    generated_at: "ISO timestamp",
    source_url: "target URL",
    prd_source: "PRD path if provided",
    layer_version: "L2-refined"
  }
}
```

### 6.2 Markdown 計畫檔

Also generate human-readable `specs/<plan-name>.plan.md` using `mcp__playwright-test__planner_save_plan`

### 6.3 輸出檔案

| 檔案 | 用途 |
|-----|------|
| `specs/<name>.layers.json` | L2 結構化計畫 (供 gen-test 使用) |
| `specs/<name>.plan.md` | 人類可讀計畫文件 |

---

## Constraints (from constraints.md)

1. **storageState for auth**: Provide `storageState` for pre-login; never create login state through UI
2. **Agent must not build state via UI**: The agent must not perform login or other state-building actions through the browser UI
3. **Exploration only**: All browsing during this phase is for analysis only — do not perform actual test operations
4. **One page at a time**: L2 extraction processes one module (page) at a time
5. **Locator 規範**: 一律使用 `getByRole`/`getByLabel`/`data-testid`，禁止 XPath、CSS、nth-child

---

## Output Summary

```
specs/
├── <plan-name>.layers.json   # L2 結構化資料 (JSON)
└── <plan-name>.plan.md       # 人類可讀文件 (Markdown)
```

## Language

All output in 繁體中文 (Traditional Chinese).
