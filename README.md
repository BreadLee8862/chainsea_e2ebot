# AI 自動化測試機器人

基於 Claude Code 和 Playwright Test MCP 的智能自動化測試工具。透過 Claude Code Skills 驅動，以 Planner / Generator / Healer 三大 Agent 為核心，完成從測試規劃、腳本生成到執行修復的完整 E2E 測試流程。

## 目錄

- [AI 自動化測試機器人](#ai-自動化測試機器人)
  - [目錄](#目錄)
  - [環境需求](#環境需求)
  - [快速開始](#快速開始)
    - [安裝](#安裝)
    - [驗證安裝](#驗證安裝)
  - [Skills 總覽](#skills-總覽)
  - [使用方法](#使用方法)
    - [seed.spec.ts](#seedspects)
    - [/plan-test -- 測試計畫生成](#plan-test----測試計畫生成)
    - [/gen-test -- 測試腳本生成](#gen-test----測試腳本生成)
    - [/run-test -- 測試執行與自動修復](#run-test----測試執行與自動修復)
    - [/e2e-pipeline -- 一鍵全流程](#e2e-pipeline----一鍵全流程)
  - [執行流程](#執行流程)
  - [功能特點](#功能特點)
  - [專案結構](#專案結構)
  - [輸出產物](#輸出產物)
  - [約束規範](#約束規範)
    - [Planner 約束](#planner-約束)
    - [Generator 約束](#generator-約束)
    - [Healer 約束](#healer-約束)
    - [Agent 通用約束](#agent-通用約束)
  - [常見問題](#常見問題)
    - [Q: Playwright MCP 無法使用](#q-playwright-mcp-無法使用)
    - [Q: 需要登入才能測試的頁面怎麼辦？](#q-需要登入才能測試的頁面怎麼辦)
    - [Q: 測試生成的 locator 不正確](#q-測試生成的-locator-不正確)
    - [Q: 自動修復為何只嘗試一次？](#q-自動修復為何只嘗試一次)
    - [Q: 如何只執行部分流程？](#q-如何只執行部分流程)
  - [進階文檔](#進階文檔)
  - [授權](#授權)
    - [使用許可證](#使用許可證)

---

## 環境需求

| 項目 | 版本需求 |
|------|----------|
| Node.js | >= 18 |
| Claude Code | 最新版本 |
| Playwright | 透過 `npx playwright install` 安裝 |

專案依賴 Playwright Test MCP 伺服器，配置定義於 `.mcp.json`。

---

## 快速開始

### 安裝

1. 安裝 Node.js 依賴

   ```bash
   npm install
   ```

2. 安裝 Playwright 瀏覽器 / MCP

   ```bash
   npx playwright install
   claude mcp add --transport stdio playwright npx @executeautomation/playwright-mcp-server
   ```

### 驗證安裝

安裝完成後，在 Claude Code 中執行以下指令確認環境正常：

```
/plan-test https://example.com
```

若成功產出 `specs/` 目錄下的測試計畫檔案，表示環境配置完成。

---

## Skills 總覽

本專案提供 4 個 Claude Code Skills，各自對應測試生命週期的不同階段，也可透過 Pipeline 一鍵串接：

```
使用者提供 URL + PRD/Spec
        │
        ▼
  /plan-test  ─── DFS 探索網頁 + 分析需求 ──→ specs/*.plan.md
        │
        ▼
  /gen-test   ─── 讀取計畫 + 生成測試腳本 ──→ tests/**/*.spec.ts
        │
        ▼
  /run-test   ─── 執行測試 + 自動修復     ──→ reports/*.md + traces/
        │
        ▼
  /e2e-pipeline ─── 一鍵串接以上三階段
```

| Skill | 角色 | 輸入 | 輸出 |
|-------|------|------|------|
| `/plan-test` | Planner | URL, PRD/Spec | `specs/*.plan.md` |
| `/gen-test` | Generator | 測試計畫 | `tests/**/*.spec.ts` |
| `/run-test` | Healer | 測試腳本 | `reports/*.md` + traces |
| `/e2e-pipeline` | 全流程 | URL, PRD/Spec | 上述所有產物 |

---

## 使用方法


### seed.spec.ts
請將程式碼新增此行
```bash
// generate code here.
await page.goto('https://myapp.com');
```


### /plan-test -- 測試計畫生成

根據 PRD/Spec 文件與網頁結構分析，使用 DFS 演算法探索網站架構，產出結構化的測試計畫。

```
/plan-test <url> [--prd <spec-path>] [--auth <storageState.json>] [--depth <N>]
```

**參數說明：**

| 參數 | 必填 | 說明 |
|------|------|------|
| `<url>` | 是 | 目標網站 URL |
| `--prd <path>` | 否 | PRD/Spec 需求文件路徑 |
| `--auth <path>` | 否 | Playwright storageState JSON（預先登入狀態） |
| `--depth <N>` | 否 | DFS 探索深度，預設 3 |

**範例：**

```bash
# 基本用法：探索網站並自動產出測試計畫
/plan-test https://myapp.com

# 結合 PRD 需求文件
/plan-test https://myapp.com --prd docs/requirements.md

# 需要登入的網站（提供 storageState）
/plan-test https://myapp.com --auth auth/storageState.json --depth 5
```

**執行流程：**

1. **輸入解析** — 解析 URL 與各參數
2. **Seed 準備** — 根據是否有 `--auth` 動態準備 seed 檔案
3. **DFS 探索** — 從起始 URL 開始深度優先遍歷，擷取每頁的快照與互動元素
4. **計畫生成** — 依據 PRD（若有）或探索結果，產出測試場景（Happy Path / Edge Cases / Error Handling / 跨頁流程）
5. **儲存計畫** — 輸出到 `specs/<plan-name>.plan.md`

**輸出產物：**
- `specs/<plan-name>.plan.md` — 結構化測試計畫

---

### /gen-test -- 測試腳本生成

讀取測試計畫，逐一為每個測試場景生成 Playwright `.spec.ts` 測試檔案。

```
/gen-test <plan-path> [--seed <seed-file>]
```

**參數說明：**

| 參數 | 必填 | 說明 |
|------|------|------|
| `<plan-path>` | 是 | 測試計畫路徑（如 `specs/myapp.plan.md`） |
| `--seed <path>` | 否 | 自訂 seed 檔案路徑，預設 `seed.spec.ts` |

**範例：**

```bash
# 根據計畫生成測試腳本
/gen-test specs/myapp.plan.md

# 使用自訂 seed 檔案
/gen-test specs/myapp.plan.md --seed custom-seed.spec.ts
```

**執行流程：**

1. **讀取計畫** — 解析 `specs/*.plan.md` 中所有 test suites 與 test cases
2. **逐一生成** — 對每個 test case：
   - 呼叫 Generator 設定頁面
   - 依計畫步驟使用瀏覽器工具操作與驗證
   - 擷取執行日誌並寫入測試檔案
3. **約束注入** — 自動注入穩定性程式碼（關閉動畫、凍結時間、Mock 第三方 API）
4. **生成後驗證** — 掃描所有 `.spec.ts`，確認無禁用 selector（`nth-child`），僅使用 `getByRole` / `getByLabel` / `data-testid`

**輸出產物：**
- `tests/<suite-name>/<test-name>.spec.ts` — Playwright 測試檔案

---

### /run-test -- 測試執行與自動修復

執行 Playwright 測試並對失敗的測試進行一次自動修復嘗試，最終產出詳細報告。

```
/run-test [test-path] [--trace] [--project <name>]
```

**參數說明：**

| 參數 | 必填 | 說明 |
|------|------|------|
| `[test-path]` | 否 | 測試檔案或目錄路徑（省略則列出所有測試供選擇） |
| `--trace` | 否 | 啟用 Playwright trace 記錄 |
| `--project <name>` | 否 | Playwright 專案名稱（如 `chromium`） |

**範例：**

```bash
# 執行所有測試
/run-test

# 執行特定目錄的測試
/run-test tests/login/

# 執行單一測試並啟用 trace
/run-test tests/login/happy-path.spec.ts --trace

# 指定專案
/run-test --project chromium
```

**執行流程：**

1. **測試探索** — 列出可用測試，讓使用者選擇（若未指定路徑）
2. **執行測試** — 使用 `npx playwright test` 或 MCP test_run 執行
3. **自動修復（Healing）** — 對每個失敗的測試：
   - 進入除錯模式，檢查頁面狀態
   - 分析失敗原因（selector 過時 / timing / auth / assertion）
   - 嘗試修復並重新執行 **一次**
   - 若仍失敗 → 標記 `test.fixme()` 並快速跳過
4. **Trace 與 Diff** — 收集 trace 檔案、產出修復前後的 diff
5. **生成報告** — 包含測試摘要、每項測試結果、修復紀錄、問題清單、改善建議

**輸出產物：**
- `reports/YYYYMMDD_e2eqa_HHMM.md` — 測試報告
- `test-results/` — Playwright 原生輸出
- Trace 檔案

---

### /e2e-pipeline -- 一鍵全流程

一鍵串接 Plan → Generate → Run 三個階段，從網址到報告一步完成。

```
/e2e-pipeline <url> [--prd <spec-path>] [--auth <storageState.json>] [--depth <N>] [--project <name>]
```

**參數說明：**

| 參數 | 必填 | 說明 |
|------|------|------|
| `<url>` | 是 | 目標網站 URL |
| `--prd <path>` | 否 | PRD/Spec 需求文件路徑 |
| `--auth <path>` | 否 | storageState JSON（預先登入狀態） |
| `--depth <N>` | 否 | DFS 探索深度，預設 3 |
| `--project <name>` | 否 | Playwright 專案名稱 |

**範例：**

```bash
# 最簡用法：一鍵測試
/e2e-pipeline https://myapp.com

# 完整參數
/e2e-pipeline https://myapp.com --prd docs/spec.md --auth auth/state.json --depth 4 --project chromium
```

**執行流程：**

```
Stage 1: Plan    → specs/*.plan.md        ← DFS 探索 + 計畫生成
Stage 2: Generate → tests/**/*.spec.ts     ← 逐一生成測試腳本
Stage 3: Run      → reports/*.md           ← 執行 + 修復 + 報告
```

每個 Stage 完成後會回報進度。各 Stage 的細節邏輯分別同 `/plan-test`、`/gen-test`、`/run-test`。

**輸出產物：**
- `specs/<plan-name>.plan.md` — 測試計畫
- `tests/<suite>/<test>.spec.ts` — 測試腳本
- `reports/YYYYMMDD_e2eqa_HHMM.md` — 測試報告
- `test-results/` — Playwright 原生輸出 + traces

---

## 執行流程

```mermaid
graph TD
    A[使用者提供 URL + PRD/Spec] --> B{選擇 Skill}

    B -->|/plan-test| C[Stage 1: Planner]
    B -->|/gen-test| D[Stage 2: Generator]
    B -->|/run-test| E[Stage 3: Healer]
    B -->|/e2e-pipeline| C

    C --> C1[Seed 準備 + storageState]
    C1 --> C2[DFS 深度優先探索網站]
    C2 --> C3[分類互動元素: Forms / Buttons / Links]
    C3 --> C4[產出測試計畫 specs/*.plan.md]

    C4 -->|/e2e-pipeline| D
    D --> D1[讀取計畫並解析 Test Suites]
    D1 --> D2[逐一生成 .spec.ts 測試檔案]
    D2 --> D3[注入穩定性約束: 動畫關閉 / 時間凍結 / Mock]
    D3 --> D4[驗證 Locator 規範合規性]

    D4 -->|/e2e-pipeline| E
    E --> E1[執行 npx playwright test]
    E1 --> E2{測試結果}
    E2 -->|通過| E5[記錄通過]
    E2 -->|失敗| E3[Healing: 分析原因 + 嘗試修復一次]
    E3 --> E4{修復結果}
    E4 -->|成功| E5
    E4 -->|仍失敗| E6[標記 test.fixme 並跳過]
    E5 --> E7[生成報告 reports/*.md]
    E6 --> E7
```

---

## 功能特點

- **DFS 網站探索** — 深度優先遍歷網站架構，自動建構 Site Map
- **PRD 驅動測試規劃** — 以需求文件為主軸對照網頁結構，確保覆蓋率
- **Playwright Test MCP 整合** — 使用 Planner / Generator / Healer 三大 Agent
- **穩定性約束自動注入** — 關閉動畫、凍結時間、Mock 第三方 API
- **Locator 規範強制** — 僅允許 `getByRole` / `getByLabel` / `data-testid`，禁止 `nth-child`
- **一次性自動修復** — 失敗測試自動分析並修復，限制一次嘗試避免無限迴圈
- **結構化報告** — 包含摘要、明細、修復紀錄、Trace 連結、改善建議
- **繁體中文輸出** — 所有報告與記錄皆以繁體中文撰寫
- **storageState 支援** — 透過預先登入狀態處理需認證的頁面

---

## 專案結構

```
.
├── .claude/
│   └── skills/                 # Claude Code Skills 定義
│       ├── plan-test/          # 測試計畫生成（Planner）
│       │   ├── SKILL.md
│       │   └── references/
│       │       └── constraints.md
│       ├── gen-test/           # 測試腳本生成（Generator）
│       │   ├── SKILL.md
│       │   └── references/
│       │       └── constraints.md
│       ├── run-test/           # 測試執行與修復（Healer）
│       │   ├── SKILL.md
│       │   └── references/
│       │       └── constraints.md
│       └── e2e-pipeline/       # 一鍵全流程
│           └── SKILL.md
├── specs/                      # 測試計畫（/plan-test 輸出）
├── tests/                      # 測試腳本（/gen-test 輸出）
│   └── <suite-name>/
│       └── <test-name>.spec.ts
├── reports/                    # 測試報告（/run-test 輸出）
├── test-results/               # Playwright 原生輸出與 Trace
├── seed.spec.ts                # Seed 檔案（Generator 起點）
├── Notice.md                   # 約束規範來源
├── .mcp.json                   # MCP 伺服器配置
└── package.json
```

---

## 輸出產物

執行測試後會自動生成以下檔案：

| 產物 | 路徑 | 產生來源 |
|------|------|----------|
| 測試計畫 | `specs/<plan-name>.plan.md` | `/plan-test` |
| 測試腳本 | `tests/<suite>/<test>.spec.ts` | `/gen-test` |
| 測試報告 | `reports/YYYYMMDD_e2eqa_HHMM.md` | `/run-test` |
| Trace 檔案 | `test-results/` | `/run-test` |

---

## 約束規範

所有 Skills 遵守以下約束（定義於 `Notice.md`）：

### Planner 約束
- 提供 `storageState` 來做預先登入，不透過 UI 建立狀態
- 所有網頁探索僅供分析，不進行實際測試操作

### Generator 約束
- 一律使用 `getByRole` / `getByLabel` / `data-testid`
- 禁止使用 `nth-child` 等 CSS 位置選擇器
- 關閉動畫（CSS injection）
- Route handlers mock 掉第三方呼叫
- 凍結時間（`page.clock.install()`）避免 flaky spinner

### Healer 約束
- 自動修復限制只嘗試**一次**就快速失敗
- 輸出 trace 和 diff 方便定位問題
- 尋找 timing 與 multi-step-auth 加強方式

### Agent 通用約束
- 不要讓 agent 透過 UI 自己建立狀態

---

## 常見問題

### Q: Playwright MCP 無法使用

1. 確認已執行 `npx playwright install` 安裝瀏覽器
2. 確認 `.mcp.json` 配置正確
3. 重新啟動 Claude Code

### Q: 需要登入才能測試的頁面怎麼辦？

使用 `--auth` 參數提供 Playwright `storageState` JSON 檔案：

```bash
# 先手動產生 storageState
npx playwright codegen --save-storage=auth/storageState.json https://myapp.com

# 再使用 storageState 執行測試
/plan-test https://myapp.com --auth auth/storageState.json
```

### Q: 測試生成的 locator 不正確

Generator 會自動使用 `getByRole` / `getByLabel` / `data-testid`。若仍有問題：
1. 確認目標元素具有適當的 ARIA 屬性或 `data-testid`
2. 使用 `/run-test` 的 Healer 功能自動修復 selector

### Q: 自動修復為何只嘗試一次？

為避免無限迴圈與浪費時間，Healer 限制只嘗試一次修復。若仍失敗會標記 `test.fixme()` 並在報告中記錄問題原因，方便人工介入。

### Q: 如何只執行部分流程？

各 Skill 可獨立使用：
- 只需計畫 → `/plan-test`
- 只需生成 → `/gen-test`（需先有計畫檔案）
- 只需執行 → `/run-test`（需先有測試檔案）
- 全部一起 → `/e2e-pipeline`

---

## 進階文檔

- [Notice.md](Notice.md) — 約束規範定義

---

## 授權

### 使用許可證

本專案採用自定義許可證，主要條款如下：
- **學術使用**：免費使用（教育、研究、非營利組織）
- **修改權限**：允許修改原始碼，但需保留版權聲明
- **免責聲明**：使用本工具所產生的一切後果由使用者自行承擔

完整許可證條款請參閱 [LICENSE](LICENSE) 文件。
