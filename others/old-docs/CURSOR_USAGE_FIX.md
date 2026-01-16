# 🔧 Cursor 環境使用修復指南

## ✅ 修復完成

我已經修復了 `MCPClient` 類，使其能夠在 Cursor 環境中工作。現在您可以正常使用 AI 測試機器人了！

## 🚀 使用方式

### 方式 1: 在 Cursor AI 對話中使用（推薦）

直接在 Cursor 的對話框中告訴 AI：

```
請使用 AI 測試機器人測試 https://demoqa.com/automation-practice-form?utm_source=chatgpt.com

重點測試表單填寫功能，包括所有表單欄位的驗證、必填欄位檢查、格式驗證、提交功能等

請執行完整的測試流程：
1. 使用 Playwright MCP 工具瀏覽該網頁
2. 分析網頁結構並生成測試案例
3. 記錄測試案例（生成 YYYYMMDD_HHMM_testcases.md）
4. 執行所有測試案例
5. 生成測試報告（生成 YYYYMMDD_e2eqa_HHMM.md）
```

**重要**：請確保在對話中明確要求：
- ✅ 使用 `AITestRobot` 的完整流程
- ✅ 生成符合命名規則的測試報告和測試用例記錄
- ✅ 執行所有測試案例

### 方式 2: 使用命令行（需要 Playwright 直接實現）

如果您想在命令行中使用，需要修改 `MCPClient` 使用 Playwright 庫直接操作瀏覽器（不通過 MCP）。

## 📋 修復內容

### 1. 修改了 `src/modules/mcpClient.js`

- ✅ 添加了 `setMCPToolAdapter()` 方法
- ✅ 修改了 `_callMCPTool()` 方法，支持適配器模式
- ✅ 更新了 `navigate()` 和 `waitForLoadState()` 方法
- ✅ 改進了錯誤訊息，提供解決方案

### 2. 創建了 `src/modules/cursorMCPAdapter.js`

- ✅ 提供了 MCP 工具名稱映射
- ✅ 提供了代碼生成函數
- ✅ 支持將 MCPClient 的方法調用轉換為 Playwright MCP 工具調用

## 📝 命名規則

修復後，工具會自動生成符合命名規則的文件：

- **測試報告**: `YYYYMMDD_e2eqa_HHMM.md`（例如：`20260116_e2eqa_1057.md`）
- **測試用例記錄**: `YYYYMMDD_HHMM_testcases.md`（例如：`20260116_1057_testcases.md`）

## ⚠️ 重要提示

1. **MCP 工具調用**：
   - 在 Cursor 環境中，MCP 工具是通過 Cursor 的 MCP 協議提供的
   - 無法在 Node.js 代碼中直接調用這些工具
   - **必須通過 Cursor AI 對話來調用**

2. **完整流程**：
   - 使用 `AITestRobot.run()` 會自動執行完整流程
   - 包括：頁面分析 → 測試用例生成 → 測試用例記錄 → 測試執行 → 報告生成

3. **測試用例記錄**：
   - 會自動記錄所有生成的測試案例
   - 包括執行狀態和未執行的測試案例

## 🎯 使用範例

### 範例 1: 基本測試

```
請使用 AI 測試機器人測試 https://example.com
```

### 範例 2: 指定測試重點

```
請使用 AI 測試機器人測試 https://demoqa.com/automation-practice-form

重點測試表單填寫功能，包括：
- 所有表單欄位的驗證
- 必填欄位檢查
- 格式驗證（Email、手機號等）
- 提交功能
```

### 範例 3: 完整測試流程

```
請執行完整的 AI 測試流程來測試 https://example.com：

1. 使用 Playwright MCP 工具瀏覽該網頁
2. 分析網頁結構並生成測試案例（正面、負面、異常值）
3. 記錄測試案例到文件
4. 執行所有測試案例
5. 生成詳細的測試報告

請確保：
- 使用 AITestRobot 的完整流程
- 生成符合命名規則的報告和記錄文件
- 執行所有生成的測試案例
```

## 🔍 檢查清單

使用前請確認：

- [ ] Playwright MCP 已在 Cursor 中配置
- [ ] 可以在 Cursor 中看到 Playwright MCP 工具
- [ ] 在對話中明確要求使用 `AITestRobot` 的完整流程
- [ ] 明確要求生成符合命名規則的報告和記錄文件

## 📚 相關文檔

- [README.md](README.md) - 項目說明
- [QUICKSTART.md](QUICKSTART.md) - 快速開始指南
- [CURSOR_INTEGRATION.md](CURSOR_INTEGRATION.md) - Cursor 整合指南
- [docs/cursor-usage-fix.md](docs/cursor-usage-fix.md) - 詳細修復說明

---

**現在您可以正常使用 AI 測試機器人了！** 🎉


