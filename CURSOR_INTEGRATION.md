# 🔗 Cursor 整合指南

## 如何在 Cursor 中使用 AI 測試機器人

### 核心概念

這個 AI 測試機器人設計為在 **Cursor IDE** 中運行，利用 Cursor 的以下特性：

1. **MCP (Model Context Protocol)** - 用於調用 Playwright 工具
2. **AI 對話能力** - 用於智能生成測試案例和分析
3. **代碼執行環境** - 運行測試腳本

## 🚀 使用方式

### 方式 1: 通過 Cursor AI 對話

在 Cursor 的對話框中，直接告訴 AI：

```
請使用 AI 測試機器人測試 https://example.com

步驟：
1. 使用 Playwright MCP 工具瀏覽該網頁
2. 抓取所有頁面元素和結構
3. 分析並決定需要測試哪些功能
4. 生成測試案例（包括正面、負面、異常值）
5. 執行所有測試案例
6. 生成測試報告
```

Cursor 會自動：
- 調用 Playwright MCP 工具來瀏覽網頁
- 使用 AI 分析頁面結構
- 生成測試案例
- 執行測試
- 生成報告

### 方式 2: 使用代碼執行

1. **打開終端**
   ```bash
   npm start https://example.com
   ```

2. **或在 Cursor 中創建測試腳本**

   創建 `test-runner.js`:
   ```javascript
   import { AITestRobot } from './src/index.js';
   
   const url = process.argv[2] || 'https://example.com';
   const robot = new AITestRobot();
   await robot.run(url);
   ```

## 🔧 MCP 工具整合

### Playwright MCP 工具列表

在 Cursor 中，以下 Playwright MCP 工具會自動可用：

| 工具名稱 | 功能 | 使用場景 |
|---------|------|---------|
| `playwright_navigate` | 導航到 URL | 打開測試網頁 |
| `playwright_click` | 點擊元素 | 模擬用戶點擊 |
| `playwright_fill` | 填寫輸入框 | 填寫表單 |
| `playwright_get_visible_text` | 獲取可見文本 | 分析頁面內容 |
| `playwright_screenshot` | 截圖 | 記錄測試狀態 |
| `playwright_get_links` | 獲取所有連結 | 分析導航結構 |
| `playwright_get_buttons` | 獲取所有按鈕 | 識別互動元素 |
| `playwright_get_inputs` | 獲取所有輸入框 | 識別表單元素 |

### 在代碼中使用 MCP 工具

由於 MCP 工具是通過 Cursor 的協議提供的，在實際使用中，您需要：

1. **確認 MCP 連接**
   - 檢查 Cursor 設定中的 MCP 狀態
   - 確認 Playwright MCP 服務器運行中

2. **通過 Cursor AI 調用**
   - 在對話中直接請求使用這些工具
   - Cursor 會自動調用相應的 MCP 工具

3. **在代碼中適配**
   - `MCPClient` 類提供了統一的接口
   - 實際的 MCP 調用會由 Cursor 處理

## 📋 完整工作流程示例

### 步驟 1: 初始化項目

```bash
# 安裝依賴
npm install

# 安裝 Playwright 瀏覽器
npx playwright install
```

### 步驟 2: 配置 Cursor MCP

在 Cursor 設定中確認 Playwright MCP 已配置。

### 步驟 3: 在 Cursor 中執行測試

**選項 A: 通過對話**

```
請執行以下操作來測試 https://example.com：

1. 使用 playwright_navigate 工具導航到該 URL
2. 使用 playwright_get_visible_text 獲取頁面內容
3. 使用 playwright_get_buttons、playwright_get_inputs、playwright_get_links 獲取所有可測試元素
4. 分析這些元素，決定需要測試的功能
5. 為每個功能生成測試案例（正面、負面、異常值）
6. 使用 Playwright 工具執行每個測試案例
7. 生成測試報告
```

**選項 B: 運行主程序**

```bash
npm start https://example.com
```

### 步驟 4: 查看結果

- 測試報告會在 `reports/` 目錄中
- 截圖會在 `screenshots/` 目錄中

## 🎯 實際使用場景

### 場景 1: 測試新開發的網頁

```
我剛開發了一個新的登入頁面，請幫我測試：
URL: http://localhost:3000/login

請特別關注：
- 表單驗證
- 錯誤處理
- 安全性（SQL 注入、XSS）
```

### 場景 2: 回歸測試

```
請對這個網頁執行完整的回歸測試：
https://example.com/dashboard

請測試所有主要功能，包括：
- 導航
- 表單提交
- 數據顯示
- 用戶互動
```

### 場景 3: 持續測試

```
請為這個網頁建立自動化測試套件：
https://example.com

要求：
- 生成完整的測試案例
- 執行所有測試
- 生成報告
- 如果發現問題，提供修復建議
```

## 💡 進階技巧

### 1. 自定義測試範圍

在對話中指定：

```
請只測試表單相關的功能，忽略導航和連結測試
```

### 2. 指定測試類型

```
請為這個頁面生成測試案例，重點關注：
- 負面測試（錯誤處理）
- 異常值測試（邊界情況）
```

### 3. 比較測試

```
請測試這兩個版本的網頁，比較它們的功能差異：
- 舊版本: https://example.com/v1
- 新版本: https://example.com/v2
```

## 🔍 調試和問題排查

### 檢查 MCP 連接

在 Cursor 中詢問：

```
請檢查 Playwright MCP 工具是否可用
```

### 查看測試日誌

測試執行過程中會輸出詳細日誌，包括：
- 每個步驟的執行狀態
- 錯誤信息
- 測試結果統計

### 手動執行單個測試

```
請只執行表單提交的測試案例
```

## 📚 相關資源

- [Playwright 文檔](https://playwright.dev/)
- [MCP 協議文檔](https://modelcontextprotocol.io/)
- [Cursor 文檔](https://cursor.sh/docs)

## ⚠️ 注意事項

1. **MCP 工具可用性**
   - 確保 Playwright MCP 已在 Cursor 中正確配置
   - 如果工具不可用，檢查 MCP 服務器狀態

2. **網絡連接**
   - 確保可以訪問目標網頁
   - 檢查防火牆設置

3. **選擇器穩定性**
   - 使用穩定的選擇器（ID、data-testid）
   - 避免依賴可能變化的類名

4. **測試環境**
   - 建議在測試環境中運行
   - 避免在生產環境執行大量測試

---

**提示**: 這個系統充分利用了 Cursor 的 AI 能力和 MCP 協議，讓測試自動化變得更加智能和高效。

