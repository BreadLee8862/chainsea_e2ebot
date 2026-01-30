# AI 自動化測試機器人

基於 Claude Code 和 Playwright MCP 的智能自動化測試工具。透過 Claude Code Skills 驅動，自動分析網頁結構、生成測試案例、執行測試並產出詳細報告。

## 目錄

- [環境需求](#環境需求)
- [快速開始](#快速開始)
- [使用方法](#使用方法)
- [執行流程](#執行流程)
- [功能特點](#功能特點)
- [專案結構](#專案結構)
- [輸出產物](#輸出產物)
- [常見問題](#常見問題)
- [進階文檔](#進階文檔)
- [授權](#授權)

---

## 環境需求

| 項目 | 版本需求 |
|------|----------|
| Node.js | >= 18 |
| Claude Code | 最新版本 |
| Playwright | 透過 `npx playwright install` 安裝 |

專案依賴 Playwright MCP 伺服器，配置定義於 `.mcp.json`。

---

## 快速開始

### 安裝

1. 安裝 Node.js 依賴

   ```bash
   npm install
   ```

2. 安裝 Playwright 瀏覽器

   ```bash
   npx playwright install
   ```

### 驗證安裝

安裝完成後，在 Claude Code 中執行以下指令確認環境正常：

```
/quick-test https://example.com
```

若成功產出 `reports/` 目錄下的測試案例記錄，表示環境配置完成。

---

## 使用方法

本專案提供三個 Claude Code Skills，涵蓋測試的完整生命週期。

### /e2e-test -- 完整 E2E 測試

執行完整的端對端測試流程：分析頁面、生成測試案例、產出 Playwright 腳本、執行測試、生成報告。

```
/e2e-test <URL> [測試需求描述]
```

範例：

```
/e2e-test https://example.com/login 重點測試登入功能與安全性
```

輸出產物：
- `scripts/*.js` -- Playwright 測試腳本
- `reports/YYYYMMDD_e2eqa_HHMM.md` -- 測試報告

### /quick-test -- 快速測試案例生成

快速分析頁面並生成測試案例，不執行測試。適用於測試規劃階段。

```
/quick-test <URL> [測試需求描述]
```

範例：

```
/quick-test https://example.com/contact 分析表單驗證項目
```

輸出產物：
- `reports/YYYYMMDD_HHMM_testcases.md` -- 測試案例記錄

### /run-script -- 重新執行測試腳本

執行 `scripts/` 目錄中既有的 Playwright 測試腳本。

```
/run-script [腳本檔名]
```

範例：

```
/run-script                          # 列出可用腳本
/run-script latest                   # 執行最新腳本
/run-script test_login_20250116.js   # 執行指定腳本
```

輸出產物：
- `reports/*.md` -- 執行結果報告

---

## 執行流程

```mermaid
graph TD
    A[使用者執行 Skill 並提供 URL] --> B[導航至目標頁面]
    B --> C[擷取頁面快照與分析結構]
    C --> D[識別可測試元素]
    D --> E[生成測試案例]
    E --> F[規則生成]
    E --> G[AI 生成]
    F --> H[合併與去重]
    G --> H
    H --> I{執行模式}
    I -->|/quick-test| J[儲存測試案例記錄]
    I -->|/e2e-test| K[生成 Playwright 腳本]
    K --> L[執行測試腳本]
    L --> M[收集測試結果]
    M --> N[生成測試報告]
    J --> O[完成]
    N --> O
```

流程說明：

1. **輸入階段** -- 使用者透過 Skill 指令提供目標 URL 與測試需求
2. **分析階段** -- 透過 Playwright MCP 導航並分析頁面結構
3. **生成階段** -- 以規則與 AI 混合模式生成測試案例
4. **執行階段** -- `/e2e-test` 會產出 Playwright 腳本並執行；`/quick-test` 僅儲存測試案例
5. **報告階段** -- 產出測試報告與改善建議

---

## 功能特點

- **智能網頁分析** -- 自動瀏覽目標頁面並識別所有可測試元素
- **混合模式測試案例生成** -- 結合規則生成與 AI 生成，確保測試覆蓋率
- **Playwright 腳本產出** -- 自動生成可重複使用的測試腳本
- **使用者行為模擬** -- 模擬真實使用者操作執行測試
- **結構化測試報告** -- 產出 Markdown 格式報告，包含統計與改善建議
- **繁體中文輸出** -- 所有報告與記錄皆以繁體中文撰寫

---

## 專案結構

```
.
├── .claude/
│   ├── skills/              # Claude Code Skills 定義
│   │   ├── e2e-test/        # 完整 E2E 測試
│   │   ├── quick-test/      # 快速測試案例生成
│   │   └── run-script/      # 重新執行測試腳本
│   └── agents/              # 內部 Agent 定義
├── src/                     # 核心模組原始碼
│   ├── index.js
│   └── modules/
├── scripts/                 # 自動生成的 Playwright 測試腳本
├── reports/                 # 測試報告與測試案例記錄
├── screenshots/             # 測試截圖
├── .mcp.json                # MCP 伺服器配置
└── package.json
```

---

## 輸出產物

執行測試後會自動生成以下檔案：

1. **測試報告** -- `reports/YYYYMMDD_e2eqa_HHMM.md`
   - 測試摘要（總數、通過、失敗、通過率）
   - 各測試案例的執行結果
   - 改善建議

2. **測試案例記錄** -- `reports/YYYYMMDD_HHMM_testcases.md`
   - 所有生成的測試案例詳細資訊
   - 執行狀態

3. **測試腳本** -- `scripts/*.js`
   - 由 `/e2e-test` 自動產出的 Playwright 腳本
   - 可透過 `/run-script` 重新執行

4. **測試截圖** -- `screenshots/`
   - 測試執行過程中的頁面截圖

---

## 常見問題

### Q: Playwright MCP 無法使用

1. 確認已執行 `npx playwright install` 安裝瀏覽器
2. 確認 `.mcp.json` 配置正確
3. 重新啟動 Claude Code

### Q: 測試執行失敗

1. 確認目標網頁可正常存取
2. 確認網路連線狀態正常
3. 檢查 `scripts/` 目錄中的腳本是否完整

### Q: 報告未生成

1. 確認 `reports/` 目錄存在且具有寫入權限
2. 確認磁碟空間充足

### Q: /run-script 找不到腳本

1. 確認 `scripts/` 目錄中存在 `.js` 檔案
2. 使用 `/run-script` 不帶參數以列出所有可用腳本

---

## 進階文檔

- [完整使用指南](USAGE_GUIDE.md) -- 三個 Skills 的詳細說明與使用情境
- [快速生成測試案例](QUICK_GENERATE_TESTCASES.md) -- `/quick-test` 專用指南

---

## 授權

### 使用許可證

本專案採用自定義許可證，主要條款如下：
- **學術使用**：免費使用（教育、研究、非營利組織）
- **修改權限**：允許修改原始碼，但需保留版權聲明
- **免責聲明**：使用本工具所產生的一切後果由使用者自行承擔

完整許可證條款請參閱 [LICENSE](LICENSE) 文件。
