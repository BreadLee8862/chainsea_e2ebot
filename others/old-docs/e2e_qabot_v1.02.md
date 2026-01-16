# E2E QA Bot v1.02 交接白皮書
## Owner : 陳嘉暐 bradley8862@gmail.com
## Date : 2026.01.15

## 📋 目錄

1. [專案概述](#專案概述)
2. [安裝方式](#安裝方式)
3. [移植方式](#移植方式)
4. [試用情境](#試用情境)
5. [工具功能](#工具功能)
6. [使用方式及指令](#使用方式及指令)
7. [修改方式](#修改方式)
8. [其他重要資訊](#其他重要資訊)

---

## 專案概述

**E2E QA Bot v1.02** 是一個基於 **Cursor IDE** 和 **Playwright MCP** 的智能自動化測試機器人。該工具能夠自動分析網頁結構、生成測試案例、執行測試並生成詳細報告，實現完全自動化的端到端測試流程。

### 核心特性

- 🤖 **完全自動化**：只需提供 URL 和要求，一鍵完成所有測試
- 🧠 **智能測試案例生成**：混合模式（規則生成 + AI 生成）
- 📊 **詳細測試報告**：生成繁體中文 Markdown 格式報告
- 🎯 **真實用戶行為模擬**：模擬真實用戶操作執行測試
- 🔄 **與 Cursor IDE 深度整合**：充分利用 Cursor 的 AI 能力和 MCP 協議

### 技術棧

- **運行環境**：Node.js v18+
- **瀏覽器自動化**：Playwright
- **協議**：MCP (Model Context Protocol)
- **開發環境**：Cursor IDE
- **報告格式**：Markdown (.md)

---

## 安裝方式

### 前置需求

在開始安裝之前，請確認以下環境已準備就緒：

1. **Node.js** (v18 或更高版本)
   - 下載地址：https://nodejs.org/
   - 驗證安裝：`node --version`

2. **Cursor IDE**
   - 下載地址：https://cursor.sh/
   - 確保已安裝並可以正常運行

3. **網絡連接**
   - 需要能夠訪問目標測試網頁
   - 需要能夠下載 Playwright 瀏覽器驅動

### 安裝步驟

#### 步驟 1: 下載專案

將專案文件夾複製到本地目錄，或使用 Git 克隆：

```bash
# 如果使用 Git
git clone <repository-url>
cd pr_new
```

#### 步驟 2: 安裝 Node.js 依賴

在專案根目錄執行：

```bash
npm install
```

此命令會安裝以下主要依賴：
- `@playwright/test` (^1.40.0)
- `playwright` (^1.40.0)
- `openai` (^4.20.0)
- `fs-extra` (^11.2.0)
- `path` (^0.12.7)

#### 步驟 3: 安裝 Playwright 瀏覽器

```bash
npx playwright install
```

此命令會下載並安裝 Playwright 所需的瀏覽器驅動（Chromium、Firefox、WebKit）。

#### 步驟 4: 配置 Cursor MCP

這是關鍵步驟，需要配置 Cursor IDE 以使用 Playwright MCP 工具。

**方法 A: 通過 Cursor 設定界面**

1. 打開 Cursor IDE
2. 進入設定 (Settings)
3. 找到 **MCP Servers** 設定
4. 添加以下配置：

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp"]
    }
  }
}
```

**方法 B: 直接編輯配置文件**

找到 Cursor 的 MCP 配置文件（通常在 `~/.cursor/mcp.json` 或 Cursor 設定目錄），添加上述配置。

#### 步驟 5: 重啟 Cursor IDE

配置完成後，**必須重啟 Cursor IDE** 才能使 MCP 配置生效。

#### 步驟 6: 驗證安裝

執行以下命令驗證安裝是否成功：

```bash
npm start https://example.com
```

如果看到以下輸出，表示安裝成功：

```
🤖 AI 自動化測試機器人啟動
==================================================
📋 步驟 1: 分析網頁並抓取內容
✅ 發現 X 個可測試元素
...
```

### 安裝疑難排解

#### 問題 1: npm install 失敗

**可能原因**：
- Node.js 版本過低
- 網絡連接問題
- 權限問題

**解決方案**：
```bash
# 檢查 Node.js 版本
node --version  # 應為 v18 或更高

# 清除緩存後重試
npm cache clean --force
npm install
```

#### 問題 2: Playwright 瀏覽器安裝失敗

**解決方案**：
```bash
# 手動安裝特定瀏覽器
npx playwright install chromium

# 或設置代理（如果需要）
export PLAYWRIGHT_DOWNLOAD_HOST=https://playwright.azureedge.net
npx playwright install
```

#### 問題 3: MCP 工具無法使用

**解決方案**：
1. 確認 Playwright MCP 已安裝：`npm list -g @playwright/mcp`
2. 檢查 Cursor MCP 設定是否正確
3. 確認 Cursor 已重啟
4. 在 Cursor 中檢查 MCP 服務器狀態

---

## 移植方式

### 移植到新環境

#### 方法 1: 完整移植（推薦）

1. **複製整個專案目錄**
   ```bash
   # 將整個 pr_new 目錄複製到新位置
   cp -r pr_new /path/to/new/location
   ```

2. **在新環境中安裝依賴**
   ```bash
   cd /path/to/new/location
   npm install
   npx playwright install
   ```

3. **配置 Cursor MCP**
   - 在新環境的 Cursor IDE 中配置 MCP（見安裝步驟 4）

4. **驗證移植**
   ```bash
   npm start https://example.com
   ```

#### 方法 2: 僅移植必要文件

如果只需要移植核心功能，可以只複製以下目錄和文件：

```
pr_new/
├── src/                    # 核心源代碼（必須）
├── package.json            # 依賴配置（必須）
├── package-lock.json        # 鎖定版本（建議）
├── config.example.js        # 配置範例（可選）
└── README.md               # 文檔（建議）
```

**注意**：不建議複製以下目錄：
- `node_modules/` - 在新環境重新安裝
- `reports/` - 測試報告，可重新生成
- `screenshots/` - 測試截圖，可重新生成
- `temp/` - 臨時文件，會自動生成

### 移植到不同操作系統

#### Windows 環境

1. 確保已安裝 Node.js（從官網下載安裝程序）
2. 使用 PowerShell 或 CMD 執行安裝命令
3. Cursor MCP 配置路徑可能在：`%APPDATA%\Cursor\mcp.json`

#### macOS 環境

1. 使用 Homebrew 安裝 Node.js（可選）：
   ```bash
   brew install node
   ```
2. Cursor MCP 配置路徑可能在：`~/Library/Application Support/Cursor/mcp.json`

#### Linux 環境

1. 使用包管理器安裝 Node.js：
   ```bash
   # Ubuntu/Debian
   sudo apt-get install nodejs npm
   
   # CentOS/RHEL
   sudo yum install nodejs npm
   ```
2. Cursor MCP 配置路徑可能在：`~/.config/Cursor/mcp.json`

### 移植檢查清單

- [ ] Node.js v18+ 已安裝
- [ ] 專案文件已複製
- [ ] `npm install` 執行成功
- [ ] `npx playwright install` 執行成功
- [ ] Cursor IDE 已安裝
- [ ] Cursor MCP 已配置
- [ ] Cursor IDE 已重啟
- [ ] 驗證測試執行成功

---

## 試用情境

**💡 使用方式說明**：
- 以下情境可以使用**命令行方式**（`npm start`）或**Cursor chat 方式**執行
- **Cursor chat 方式**：直接在 Cursor 對話中輸入測試要求，例如：
  ```
  請使用 AI 測試機器人測試 https://example.com，重點測試登入功能
  ```
- **⚠️ 重要**：使用 Cursor chat 時，請勿要求建立額外文件，AI 會直接使用 Playwright MCP 工具執行測試，報告會自動生成到 `reports/` 目錄

### 情境 1: 快速測試新開發的網頁

**場景描述**：開發者剛完成一個新頁面的開發，需要快速驗證基本功能是否正常。

**使用方式**：
```bash
npm start http://localhost:3000/new-page
```

**適用情況**：
- 本地開發環境測試
- 快速驗證頁面基本功能
- 不需要深入的安全性或性能測試

### 情境 2: 重點測試特定功能

**場景描述**：需要針對特定功能進行深入測試，例如登入功能、表單驗證等。

**使用方式（命令行）**：
```bash
npm start https://example.com/login "測試登入功能，包括：
- 正確的用戶名和密碼
- 錯誤的用戶名
- 空的密碼欄位
- SQL 注入嘗試
- XSS 攻擊嘗試"
```

**使用方式（Cursor chat）**：
```
請使用這組 AI 測試機器人測試 https://practicetestautomation.com/practice-test-login/?utm_source=chatgpt.com ，重點測試表單登入 不要幫我建立其他檔案
```

**適用情況**：
- 功能上線前的深度測試
- 安全性測試
- 錯誤處理驗證

### 情境 3: 表單驗證測試

**場景描述**：需要驗證表單的所有驗證規則和錯誤處理。

**使用方式**：
```bash
npm start https://example.com/contact "測試表單功能：
- 必填欄位驗證
- 電子郵件格式驗證
- 電話號碼格式
- 提交功能
- 錯誤訊息清晰度"
```

**適用情況**：
- 表單密集的頁面
- 用戶輸入驗證測試
- 錯誤訊息測試

### 情境 4: 回歸測試

**場景描述**：在代碼更新後，需要確保現有功能未被破壞。

**使用方式**：
```bash
npm start https://example.com/dashboard "執行完整的回歸測試：
- 測試所有主要功能
- 驗證導航功能
- 檢查數據顯示
- 測試用戶互動"
```

**適用情況**：
- 代碼更新後的驗證
- 定期回歸測試
- 確保功能穩定性

### 情境 5: 安全性測試

**場景描述**：需要驗證頁面對常見安全攻擊的防護能力。

**使用方式**：
```bash
npm start https://example.com "重點測試安全性：
- SQL 注入防護
- XSS 攻擊防護
- CSRF 防護
- 輸入驗證"
```

**適用情況**：
- 上線前的安全審計
- 定期安全檢查
- 合規性測試

### 情境 6: 電商網站測試

**場景描述**：測試電商網站的完整購物流程。

**使用方式**：
```bash
npm start https://example.com/products "測試產品頁面：
- 產品列表顯示
- 搜索功能
- 篩選功能
- 購物車功能
- 結帳流程"
```

**適用情況**：
- 電商平台測試
- 複雜交互流程測試
- 用戶體驗測試

### 情境 7: API 文檔頁面測試

**場景描述**：測試 API 文檔頁面的導航和互動功能。

**使用方式**：
```bash
npm start https://api.example.com/docs "測試 API 文檔：
- 文檔導航
- 代碼範例顯示
- 互動式 API 測試
- 搜索功能"
```

**適用情況**：
- 文檔網站測試
- 技術文檔驗證
- 開發者工具測試

### 情境 8: 本地開發服務器測試

**場景描述**：在本地開發環境中測試應用。

**使用方式**：
```bash
npm start http://localhost:3000 "測試本地開發的應用"
```

**適用情況**：
- 開發階段測試
- 本地調試
- 功能驗證

---

## 工具功能

### 核心功能模組

#### 1. 網頁分析器 (PageAnalyzer)

**功能描述**：
- 自動導航到目標網頁
- 抓取頁面結構（標題、連結、按鈕、表單、輸入框等）
- 識別可測試的元素
- 分析頁面功能

**輸出內容**：
- 頁面 URL 和標題
- 所有可測試元素列表
- 頁面功能識別結果
- 頁面結構 JSON 數據

#### 2. 測試案例生成器 (TestCaseGenerator)

**功能描述**：
- **混合模式生成**：規則生成 + AI 生成
- 自動生成多種類型的測試案例
- 自動合併和去重測試案例

**生成類型**：

**規則生成（快速、自動）**：
- ✅ **正面測試**：驗證正常功能
- ❌ **負面測試**：驗證錯誤處理
- ⚠️ **異常值測試**：驗證邊界情況
- 📝 **必填欄位測試**：驗證必填欄位驗證

**AI 生成（智能、全面）**：
- 🔒 **安全性測試**：SQL 注入、XSS、CSRF 等
- 🎨 **用戶體驗測試**：錯誤訊息清晰度、載入狀態等
- 🔍 **進階邊界測試**：特殊字符、超長輸入等
- 🎯 **場景測試**：實際用戶使用場景

#### 3. 測試執行器 (TestExecutor)

**功能描述**：
- 模擬真實用戶行為執行測試
- 執行每個測試步驟並驗證結果
- 自動截圖記錄
- 記錄執行結果和錯誤信息

**支持的操作**：
- `navigate` - 導航到 URL
- `click` - 點擊元素
- `fill` - 填寫輸入框
- `clear` - 清空輸入
- `submit` - 提交表單
- `verify` - 驗證條件

**驗證條件**：
- `input_has_value` - 輸入框有值
- `validation_error_shown` - 顯示驗證錯誤
- `button_is_visible` - 按鈕可見
- `form_submitted_successfully` - 表單提交成功
- 等等...

#### 4. 報告生成器 (ReportGenerator)

**功能描述**：
- 生成繁體中文 Markdown 格式測試報告
- 統計測試結果（總數、通過、失敗、通過率）
- 提供改善建議（按優先級分類）
- 包含測試截圖記錄

**報告內容**：
- 📈 測試摘要
- 📋 詳細的測試案例執行結果
- 💡 改善建議（高、中、低優先級）
- 📸 測試截圖記錄

#### 5. 測試案例記錄器 (TestCaseRecorder)

**功能描述**：
- 記錄所有生成的測試案例
- 保存頁面結構信息
- 記錄用戶要求

**記錄內容**：
- 測試案例統計（按類型分類）
- 所有測試案例的詳細信息
- 頁面結構分析結果

#### 6. Cursor AI 觸發器 (CursorAITrigger)

**功能描述**：
- 通過文件通信方式觸發 Cursor AI 生成測試案例
- 自動等待和檢測 AI 生成結果
- 處理超時情況

**工作流程**：
1. 寫入觸發文件到 `temp/` 目錄
2. Cursor AI 自動檢測並處理
3. AI 生成測試案例並保存
4. 程序自動檢測結果並繼續執行

### 完整工作流程

```
1. 用戶輸入 URL 和要求
   ↓
2. 初始化 MCP 客戶端
   ↓
3. 分析網頁並抓取內容
   ├─ 導航到目標網頁
   ├─ 抓取頁面結構
   ├─ 識別可測試元素
   └─ 分析頁面功能
   ↓
4. 生成測試案例（混合模式）
   ├─ 規則生成（立即完成）
   │  ├─ 正面測試
   │  ├─ 負面測試
   │  ├─ 異常值測試
   │  └─ 必填欄位測試
   │
   └─ AI 生成（1-3分鐘）
      ├─ 寫入觸發文件
      ├─ 等待 Cursor AI 處理
      ├─ 安全性測試
      ├─ 用戶體驗測試
      └─ 進階邊界測試
   ↓
5. 合併和去重測試案例
   ↓
6. 記錄測試案例到文件
   ↓
7. 執行所有測試案例
   ├─ 模擬用戶操作
   ├─ 驗證結果
   └─ 記錄截圖
   ↓
8. 生成測試報告
   ↓
9. 清理臨時文件
   ↓
10. 完成！
```

### 輸出文件

#### 測試報告

- **位置**：`reports/` 目錄
- **格式**：Markdown (.md)
- **命名規則**：`yyyymmdd_e2eqa_hhmm.md`
- **範例**：`20250114_e2eqa_1430.md`

**內容包括**：
- 測試時間和目標 URL
- 測試摘要（總數、通過、失敗、通過率）
- 詳細的測試案例執行結果
- 改善建議（按優先級分類）

#### 測試案例記錄

- **位置**：`reports/` 目錄
- **格式**：Markdown (.md)
- **命名規則**：`yyyymmdd_hhmm_testcases.md`
- **範例**：`20250114_1430_testcases.md`

**內容包括**：
- 測試案例統計（按類型分類）
- 所有測試案例的詳細信息
- 頁面結構信息

#### 測試截圖

- **位置**：`screenshots/` 目錄
- **格式**：PNG
- **用途**：記錄每個測試案例的執行狀態

#### 臨時文件

- **位置**：`temp/` 目錄
- **說明**：測試完成後會自動清理
- **包含**：
  - `page-structure.json` - 頁面結構數據
  - `cursor-ai-trigger.json` - AI 觸發信息
  - `ai-generated-test-cases.json` - AI 生成的測試案例
  - `cursor-instructions.md` - 指令文件

---

## 使用方式及指令

### 基本使用方式

#### 方式 1: 命令行執行（最簡單）

**基本用法**：
```bash
npm start https://example.com
```

**帶自定義要求**：
```bash
npm start https://example.com "重點測試表單驗證和安全性"
```

**使用參數格式**：
```bash
npm start --url https://example.com --requirements "測試登入功能"
```

**簡短參數**：
```bash
npm start -u https://example.com -r "測試表單提交"
```

#### 方式 2: 直接使用 Node.js

```bash
# 基本用法
node src/index.js https://example.com

# 帶要求
node src/index.js https://example.com "重點測試安全性"

# 使用參數
node src/index.js --url https://example.com --requirements "測試登入"
```

#### 方式 3: 在 Cursor 對話中使用（推薦）

**⚠️ 重要提示**：
- ✅ **只使用現有文件**：測試報告和測試案例記錄會自動生成到 `reports/` 目錄
- ❌ **不要建立額外文件**：請勿要求 AI 建立新的腳本文件或臨時文件
- 🎯 **直接使用 Playwright MCP 工具**：AI 會直接使用 Cursor 內建的 Playwright MCP 工具執行測試

**基本用法**：
```
請使用 AI 測試機器人測試 https://example.com
```

**帶要求**：
```
請使用 AI 測試機器人測試 https://example.com，重點測試表單驗證和安全性
```

**詳細指令**：
```
請執行以下操作：
1. 使用 AI 測試機器人測試 https://example.com
2. 重點測試登入功能
3. 包括安全性測試（SQL 注入、XSS）
4. 生成詳細報告
```

**完整測試流程範例**：
```
請使用這組 AI 測試機器人測試 https://practicetestautomation.com/practice-test-login/?utm_source=chatgpt.com ，重點測試表單登入 不要幫我建立其他檔案
```

**範例說明**：
- 這個範例展示了如何在 Cursor chat 中測試登入表單
- 明確指定了測試重點（表單登入）
- 強調了不要建立額外文件的要求
- 測試完成後，報告會自動生成到 `reports/` 目錄

**使用注意事項**：

1. **自動生成文件**：
   - 測試報告會自動生成到 `reports/` 目錄（格式：`yyyymmdd_e2eqa_hhmm.md`）
   - 測試案例記錄會自動生成到 `reports/` 目錄（格式：`yyyymmdd_hhmm_testcases.md`）
   - 這些文件是必要的輸出，無需手動建立

2. **不要建立額外文件**：
   - ❌ 不要建立新的測試腳本文件（如 `test_*.js`）
   - ❌ 不要建立臨時執行文件（如 `execute_*.js`）
   - ❌ 不要建立手動測試輔助文件
   - ✅ AI 會直接使用 Playwright MCP 工具執行測試，無需額外文件

3. **測試執行方式**：
   - AI 會直接使用 Cursor 內建的 Playwright MCP 工具
   - 使用 `mcp_playwright_*` 系列工具進行瀏覽器操作
   - 所有測試都在 Cursor 對話環境中直接執行

4. **報告查看**：
   - 測試完成後，查看 `reports/` 目錄中的報告文件
   - 報告包含完整的測試結果、路徑追蹤和改善建議

#### 方式 4: 程序化使用（在代碼中調用）

**基本調用**：
```javascript
import { AITestRobot } from './src/index.js';

const robot = new AITestRobot();
await robot.run('https://example.com');
```

**帶自定義要求**：
```javascript
import { AITestRobot } from './src/index.js';

const robot = new AITestRobot();
await robot.run('https://example.com', {
  requirements: '重點測試表單驗證和安全性'
});
```

**自定義配置**：
```javascript
import { AITestRobot } from './src/index.js';

const robot = new AITestRobot({
  generatorOptions: {
    useRules: true,      // 使用規則生成
    useAI: true,        // 使用 AI 生成
    mergeStrategy: 'combine' // 合併策略
  }
});

const result = await robot.run('https://example.com', {
  requirements: '測試登入功能'
});

console.log('測試報告:', result.reportPath);
console.log('測試案例數:', result.testCases.length);
```

### 命令行參數說明

| 參數 | 簡寫 | 說明 | 範例 |
|------|------|------|------|
| `--url` | `-u` | 指定要測試的 URL | `--url https://example.com` |
| `--requirements` | `-r` | 指定測試要求 | `--requirements "測試登入功能"` |

### 實際使用範例

#### 範例 1: 測試登入頁面

```bash
npm start https://example.com/login "測試登入功能，包括：
- 正確的用戶名和密碼
- 錯誤的用戶名
- 空的密碼欄位
- SQL 注入嘗試
- XSS 攻擊嘗試"
```

#### 範例 2: 測試表單頁面

```bash
npm start https://example.com/contact "測試表單功能：
- 必填欄位驗證
- 電子郵件格式驗證
- 電話號碼格式
- 提交功能
- 錯誤訊息清晰度"
```

#### 範例 3: 測試本地服務器

```bash
npm start http://localhost:3000 "測試本地開發的應用"
```

#### 範例 4: 測試安全性

```bash
npm start https://example.com "重點測試安全性，包括 SQL 注入、XSS"
```

### 環境變量配置

可以通過環境變量配置工具行為：

```bash
# 設置 AI 生成超時時間（毫秒，默認 300000 = 5分鐘）
export AI_GENERATION_TIMEOUT=300000

# 禁用 AI 生成（僅使用規則生成）
export USE_AI=false

# 禁用規則生成（僅使用 AI 生成）
export USE_RULES=false

# 報告輸出目錄（默認 reports）
export REPORT_OUTPUT_DIR=reports

# 截圖目錄（默認 screenshots）
export SCREENSHOT_DIR=screenshots
```

### 配置文件方式

創建 `config.js` 文件（基於 `config.example.js`）：

```javascript
export default {
  generator: {
    useRules: true,
    useAI: true,
    mergeStrategy: 'combine'
  },
  ai: {
    timeout: 300000
  },
  report: {
    outputDir: 'reports',
    includeScreenshots: true
  },
  test: {
    timeout: 30000,
    waitForLoadTimeout: 5000
  },
  playwright: {
    browser: 'chromium',
    headless: true
  }
};
```

然後在代碼中使用：

```javascript
import config from './config.js';
const robot = new AITestRobot(config);
```

### 高級用法

#### 只使用規則生成

```javascript
const robot = new AITestRobot({
  generatorOptions: {
    useRules: true,
    useAI: false  // 禁用 AI 生成
  }
});
```

#### 只使用 AI 生成

```javascript
const robot = new AITestRobot({
  generatorOptions: {
    useRules: false,  // 禁用規則生成
    useAI: true
  }
});
```

#### 批量測試多個 URL

```javascript
import { AITestRobot } from './src/index.js';

const urls = [
  'https://example.com',
  'https://example.com/login',
  'https://example.com/contact'
];

const robot = new AITestRobot();

for (const url of urls) {
  console.log(`\n測試 ${url}...`);
  await robot.run(url, {
    requirements: '完整測試'
  });
}
```

---

## 修改方式

本節說明如何修改工具來改變或擴展功能。

### 專案結構

```
pr_new/
├── src/
│   ├── index.js                    # 主程序入口
│   ├── modules/
│   │   ├── mcpClient.js           # MCP 客戶端適配器
│   │   ├── pageAnalyzer.js        # 網頁分析器
│   │   ├── testCaseGenerator.js   # 測試案例生成器
│   │   ├── testExecutor.js        # 測試執行器
│   │   ├── reportGenerator.js     # 報告生成器
│   │   ├── testCaseRecorder.js    # 測試案例記錄器
│   │   ├── cursorAITrigger.js     # Cursor AI 觸發器
│   │   ├── smartTestWrapper.js    # 智能測試包裝器
│   │   └── notificationHandler.js # 通知處理器
│   └── utils/
│       ├── generateTestCasesFromCurrentPage.js
│       └── manualTestHelper.js
├── config.example.js               # 配置範例
├── package.json                    # 依賴配置
└── ...
```

### 修改測試案例生成邏輯

#### 位置：`src/modules/testCaseGenerator.js`

**添加新的規則生成邏輯**：

```javascript
// 在 generateWithRules 方法中添加
generateCustomTestCases(element) {
  const testCases = [];
  
  // 自定義測試案例生成邏輯
  if (element.type === 'button') {
    testCases.push({
      id: `custom-${element.id}`,
      type: 'custom',
      element: element,
      description: '自定義測試案例',
      steps: [
        { action: 'click', selector: element.selector }
      ],
      expectedResult: '預期結果描述'
    });
  }
  
  return testCases;
}
```

**修改 AI 生成提示詞**：

```javascript
// 在 generateWithAI 方法中修改
buildAIPrompt(pageStructure, userRequirements) {
  return `
    請為以下頁面生成測試案例：
    
    頁面 URL: ${pageStructure.url}
    頁面標題: ${pageStructure.structure.title}
    
    用戶要求: ${userRequirements.requirements || '生成完整測試案例'}
    
    // 在這裡添加自定義的提示詞內容
    請特別關注：
    - 自定義測試點 1
    - 自定義測試點 2
    
    頁面結構：
    ${JSON.stringify(pageStructure, null, 2)}
  `;
}
```

### 修改測試執行邏輯

#### 位置：`src/modules/testExecutor.js`

**添加新的操作類型**：

```javascript
// 在 executeStep 方法中添加
async executeStep(step, page) {
  switch (step.action) {
    case 'navigate':
      // 現有邏輯
      break;
      
    case 'custom_action':
      // 添加自定義操作
      await this.performCustomAction(step, page);
      break;
      
    default:
      throw new Error(`未知的操作類型: ${step.action}`);
  }
}

async performCustomAction(step, page) {
  // 實現自定義操作邏輯
  // 例如：拖拽、懸停、鍵盤輸入等
}
```

**添加新的驗證條件**：

```javascript
// 在 verifyCondition 方法中添加
async verifyCondition(condition, page) {
  switch (condition.type) {
    case 'input_has_value':
      // 現有邏輯
      break;
      
    case 'custom_verification':
      // 添加自定義驗證邏輯
      return await this.performCustomVerification(condition, page);
      
    default:
      throw new Error(`未知的驗證類型: ${condition.type}`);
  }
}

async performCustomVerification(condition, page) {
  // 實現自定義驗證邏輯
  // 例如：檢查元素樣式、驗證 API 響應等
}
```

### 修改報告格式

#### 位置：`src/modules/reportGenerator.js`

**自定義報告模板**：

```javascript
// 在 generateReport 方法中修改
buildReportHTML(summary, pageStructure) {
  return `
# 🤖 AI 自動化測試報告

**測試時間**: ${new Date().toLocaleString('zh-TW')}  
**測試目標**: ${pageStructure.url}  
**頁面標題**: ${pageStructure.structure.title}

---

## 📈 測試摘要

| 項目 | 數量 |
|------|------|
| 總測試數 | ${summary.summary.total} |
| 通過 | ${summary.summary.passed} |
| 失敗 | ${summary.summary.failed} |
| 通過率 | ${summary.summary.passRate} |

---

## 📋 測試案例詳情

${this.buildTestCasesSection(summary.testCases)}

---

## 💡 改善建議

${this.buildSuggestionsSection(summary.suggestions)}

---

## 🎯 自定義區塊

${this.buildCustomSection(summary, pageStructure)}
  `;
}

buildCustomSection(summary, pageStructure) {
  // 添加自定義報告區塊
  return `
### 自定義分析

這裡可以添加任何自定義的分析內容。
  `;
}
```

### 修改網頁分析邏輯

#### 位置：`src/modules/pageAnalyzer.js`

**添加新的元素識別**：

```javascript
// 在 analyzePage 方法中添加
async identifyCustomElements(page) {
  const customElements = [];
  
  // 使用 MCP 工具獲取自定義元素
  // 例如：視頻播放器、地圖、圖表等
  
  return customElements;
}
```

**修改元素提取邏輯**：

```javascript
// 在 extractPageStructure 方法中修改
async extractPageStructure(page) {
  const structure = {
    // 現有結構
    title: await this.getTitle(page),
    links: await this.getAllLinks(page),
    buttons: await this.getAllButtons(page),
    inputs: await this.getAllInputs(page),
    
    // 添加自定義元素
    customElements: await this.identifyCustomElements(page)
  };
  
  return structure;
}
```

### 修改配置選項

#### 位置：`src/index.js` 或創建 `config.js`

**添加新的配置選項**：

```javascript
// 在 AITestRobot 構造函數中
constructor(options = {}) {
  this.options = {
    // 現有選項
    generatorOptions: {
      useRules: true,
      useAI: true,
      mergeStrategy: 'combine',
      ...options.generatorOptions
    },
    
    // 添加新選項
    customOptions: {
      enableCustomFeature: true,
      customTimeout: 60000,
      ...options.customOptions
    }
  };
}
```

### 添加新的模組

#### 創建新模組文件

1. **在 `src/modules/` 目錄創建新文件**，例如 `customModule.js`：

```javascript
export class CustomModule {
  constructor(options = {}) {
    this.options = options;
  }
  
  async performCustomTask(data) {
    // 實現自定義功能
  }
}
```

2. **在主程序中引入和使用**：

```javascript
// 在 src/index.js 中
import { CustomModule } from './modules/customModule.js';

class AITestRobot {
  constructor(options = {}) {
    // 現有初始化
    this.customModule = new CustomModule(options.customOptions);
  }
  
  async run(url, userRequirements = {}) {
    // 在適當的位置調用
    await this.customModule.performCustomTask(data);
  }
}
```

### 修改文件輸出位置和格式

#### 修改報告輸出位置

```javascript
// 在 src/modules/reportGenerator.js 中
async generateReport(summary, pageStructure) {
  // 修改輸出目錄
  const outputDir = process.env.REPORT_OUTPUT_DIR || 'custom_reports';
  
  // 修改文件命名
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `custom-report-${timestamp}.md`;
  
  const filePath = path.join(outputDir, filename);
  // ...
}
```

#### 修改報告格式

```javascript
// 支持多種輸出格式
async generateReport(summary, pageStructure, format = 'markdown') {
  switch (format) {
    case 'markdown':
      return await this.generateMarkdownReport(summary, pageStructure);
    case 'html':
      return await this.generateHTMLReport(summary, pageStructure);
    case 'json':
      return await this.generateJSONReport(summary, pageStructure);
    default:
      throw new Error(`不支持的格式: ${format}`);
  }
}
```

### 擴展 MCP 客戶端功能

#### 位置：`src/modules/mcpClient.js`

**添加新的 MCP 工具調用**：

```javascript
// 添加新方法
async performCustomMCPAction(params) {
  try {
    // 調用自定義 MCP 工具
    const result = await this._callMCPTool('custom_mcp_tool', params);
    return result;
  } catch (error) {
    console.error('自定義 MCP 操作失敗:', error);
    throw error;
  }
}
```

### 修改 AI 觸發機制

#### 位置：`src/modules/cursorAITrigger.js`

**修改觸發文件格式**：

```javascript
// 在 triggerAIGeneration 方法中
async triggerAIGeneration(pageStructure, userRequirements) {
  const triggerData = {
    // 現有數據
    pageStructure: pageStructure,
    userRequirements: userRequirements,
    
    // 添加自定義數據
    customInstructions: '自定義指令內容',
    customContext: {
      // 自定義上下文
    }
  };
  
  // 寫入觸發文件
  await fs.writeJSON('temp/cursor-ai-trigger.json', triggerData);
}
```

**修改等待邏輯**：

```javascript
// 在 waitForAIGeneration 方法中
async waitForAIGeneration(timeout = 300000) {
  const startTime = Date.now();
  const checkInterval = 3000; // 檢查間隔（毫秒）
  
  while (Date.now() - startTime < timeout) {
    // 檢查結果文件
    if (await fs.pathExists('temp/ai-generated-test-cases.json')) {
      // 讀取結果
      const result = await fs.readJSON('temp/ai-generated-test-cases.json');
      
      // 添加自定義驗證
      if (this.validateAIResult(result)) {
        return result.testCases;
      }
    }
    
    await new Promise(resolve => setTimeout(resolve, checkInterval));
  }
  
  throw new Error('AI 生成超時');
}

validateAIResult(result) {
  // 添加自定義驗證邏輯
  return result && result.testCases && Array.isArray(result.testCases);
}
```

### 修改建議

1. **保持模組化**：每個功能應該在獨立的模組中實現
2. **遵循現有模式**：新功能應該遵循現有代碼的結構和命名慣例
3. **添加文檔**：修改代碼時，記得更新相關文檔
4. **測試修改**：修改後應該進行充分測試
5. **版本控制**：使用 Git 等版本控制工具管理修改

---

## 其他重要資訊

### 文件命名規則

#### 測試報告文件

- **格式**：`yyyymmdd_e2eqa_hhmm.md`
- **範例**：`20250114_e2eqa_1430.md`
- **說明**：
  - `yyyy` = 年份（4位數）
  - `mm` = 月份（2位數，01-12）
  - `dd` = 日期（2位數，01-31）
  - `hh` = 小時（2位數，00-23）
  - `mm` = 分鐘（2位數，00-59）

#### 測試案例記錄文件

- **格式**：`yyyymmdd_hhmm_testcases.md`
- **範例**：`20250114_1430_testcases.md`
- **說明**：同上

### 目錄結構說明

```
pr_new/
├── src/                    # 源代碼目錄
│   ├── index.js           # 主程序入口
│   ├── modules/            # 功能模組
│   └── utils/             # 工具函數
├── reports/               # 測試報告輸出目錄
├── screenshots/           # 測試截圖目錄
├── temp/                  # 臨時文件目錄（自動清理）
├── docs/                  # 文檔目錄
├── node_modules/          # Node.js 依賴（自動生成）
├── package.json           # 專案配置
├── package-lock.json       # 依賴鎖定文件
└── config.example.js      # 配置範例
```

### 常見問題與解決方案

#### 問題 1: MCP 工具無法使用

**症狀**：程序報錯 "MCP 工具調用失敗"

**解決方案**：
1. 確認 Playwright MCP 已安裝：`npm list -g @playwright/mcp`
2. 檢查 Cursor MCP 設定是否正確
3. 重啟 Cursor IDE
4. 確認 Playwright 瀏覽器已安裝：`npx playwright install`

#### 問題 2: AI 生成超時

**症狀**：程序顯示 "等待 AI 生成超時"

**解決方案**：
1. 確認 Cursor 正在運行
2. 檢查 `temp/cursor-ai-trigger.json` 是否存在
3. 手動在 Cursor 中觸發（見下方，僅適用於命令行模式）
4. 程序會自動使用規則生成的測試案例繼續

**⚠️ 注意**：
- **在 Cursor chat 中使用時**：AI 會直接使用 Playwright MCP 工具執行測試，不需要手動觸發 AI 生成
- **命令行模式**：如果使用命令行執行，可能需要手動觸發 AI 生成

**手動觸發 AI 生成（僅適用於命令行模式）**：
在 Cursor 對話中輸入：
```
請讀取 temp/page-structure.json 並生成測試案例，保存到 temp/ai-generated-test-cases.json
```

#### 問題 3: 測試執行失敗

**症狀**：某些測試案例執行失敗

**解決方案**：
1. 檢查目標網頁是否可訪問
2. 確認選擇器是否正確（查看截圖）
3. 檢查網絡連接
4. 查看詳細錯誤日誌

#### 問題 4: 報告未生成

**症狀**：程序完成但沒有報告文件

**解決方案**：
1. 檢查 `reports/` 目錄權限
2. 確認有足夠的磁盤空間
3. 查看控制台錯誤訊息
4. 檢查文件系統權限

#### 問題 5: 選擇器找不到元素

**症狀**：測試失敗，錯誤顯示 "元素未找到"

**解決方案**：
1. 頁面可能使用了動態加載，增加等待時間
2. 選擇器可能不穩定，建議使用 ID 或 data-testid
3. 查看截圖確認頁面狀態
4. 檢查頁面是否已完全加載

### 最佳實踐

#### 1. 明確的要求

提供清晰的要求可以讓 AI 生成更準確的測試案例：

✅ **好**：`"重點測試表單驗證，包括必填欄位、格式驗證和錯誤訊息"`  
❌ **差**：`"測試表單"`

#### 2. 測試環境

- 在測試環境中運行，避免影響生產環境
- 確保測試數據可用
- 檢查網絡連接穩定

#### 3. 定期執行

- 在開發過程中定期執行測試
- 在部署前執行完整測試套件
- 建立 CI/CD 流程自動執行

#### 4. 查看報告

- 仔細閱讀改善建議
- 根據報告優化頁面
- 修復失敗的測試案例

#### 5. 選擇器穩定性

- 優先使用 ID 或 data-testid
- 避免使用可能變化的類名
- 使用語義化的選擇器

### 性能考量

#### 時間估算

- **網頁分析**：10-30 秒
- **規則生成**：1-5 秒
- **AI 生成**：1-3 分鐘（可選，如果超時會跳過）
- **測試執行**：取決於測試案例數量（每個約 2-5 秒）
- **報告生成**：1-3 秒

**總時間**：通常 2-5 分鐘（取決於頁面複雜度和測試案例數量）

#### 優化建議

1. **並行執行**：未來可以實現並行執行多個測試案例
2. **緩存機制**：緩存 AI 生成的測試案例，避免重複生成
3. **增量生成**：只為新元素生成測試案例
4. **選擇性執行**：只執行高優先級的測試案例

### 安全考量

1. **測試環境隔離**：確保測試不會影響生產環境
2. **敏感數據處理**：不要在測試中暴露敏感信息
3. **網絡安全**：確保測試網絡連接安全
4. **權限控制**：限制測試工具的執行權限

### 版本資訊

- **當前版本**：v1.02
- **Node.js 要求**：v18+
- **Playwright 版本**：^1.40.0
- **主要依賴**：見 `package.json`

### 相關文檔

- `README.md` - 專案說明
- `USAGE_GUIDE.md` - 詳細使用指南
- `COMPLETE_USAGE_GUIDE.md` - 完整使用指南
- `CURSOR_INTEGRATION.md` - Cursor 整合說明
- `ARCHITECTURE.md` - 系統架構說明
- `command.md` - 命令使用手冊
- `QUICKSTART.md` - 快速開始指南
- `QUICK_REFERENCE.md` - 快速參考卡片

### 聯絡與支援

如有問題或建議，請：

1. 查看相關文檔
2. 檢查常見問題與解決方案
3. 查看錯誤日誌
4. 聯繫專案維護者

### 更新日誌

#### v1.02

- ✅ 繁體中文 Markdown 報告
- ✅ 測試案例記錄功能
- ✅ 混合模式測試案例生成（規則 + AI）
- ✅ Cursor AI 自動觸發機制
- ✅ 完整的錯誤處理和超時機制

---

## 附錄

### A. 完整命令參考

```bash
# 基本用法
npm start <URL>

# 帶要求
npm start <URL> "要求描述"

# 使用參數
npm start --url <URL> --requirements "要求描述"

# 簡短參數
npm start -u <URL> -r "要求描述"

# Node.js 直接執行
node src/index.js <URL> [要求]
```

### B. 環境變量參考

```bash
# AI 生成超時時間（毫秒）
AI_GENERATION_TIMEOUT=300000

# 是否使用 AI 生成
USE_AI=true

# 是否使用規則生成
USE_RULES=true

# 報告輸出目錄
REPORT_OUTPUT_DIR=reports

# 截圖目錄
SCREENSHOT_DIR=screenshots
```

### C. 配置文件範例

見 `config.example.js` 文件。

### D. 專案依賴清單

見 `package.json` 文件中的 `dependencies` 和 `devDependencies` 部分。

---

**文檔版本**：v1.02  
**最後更新**：2025年1月  
**維護者**：開發團隊

---

**祝使用愉快！** 🎉

