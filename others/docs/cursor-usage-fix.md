# 🔧 Cursor 環境使用修復說明

## 問題說明

之前的 `MCPClient` 類無法在 Cursor 環境中調用 MCP 工具，導致 `AITestRobot` 無法正常工作。

## 修復內容

1. **修改了 `MCPClient` 類**：
   - 添加了 `setMCPToolAdapter()` 方法，允許設置 MCP 工具適配器
   - 修改了 `_callMCPTool()` 方法，支持通過適配器調用 MCP 工具
   - 更新了 `navigate()` 和 `waitForLoadState()` 方法

2. **創建了 `cursorMCPAdapter.js`**：
   - 提供了 MCP 工具名稱映射
   - 提供了代碼生成函數，將 MCPClient 的方法調用轉換為 Playwright MCP 工具調用

## 使用方式

### 方式 1: 在 Cursor AI 對話中使用（推薦）

直接在 Cursor 的對話框中告訴 AI：

```
請使用 AI 測試機器人測試 https://demoqa.com/automation-practice-form

請執行完整的測試流程：
1. 使用 Playwright MCP 工具瀏覽該網頁
2. 分析網頁結構並生成測試案例
3. 執行所有測試案例
4. 生成測試報告和測試用例記錄
```

Cursor AI 會自動調用 Playwright MCP 工具來執行測試。

### 方式 2: 使用命令行（需要額外配置）

如果您想在命令行中使用，需要：

1. **配置 MCP 工具適配器**：
   ```javascript
   import { AITestRobot } from './src/index.js';
   import { createCursorMCPAdapter } from './src/modules/cursorMCPAdapter.js';
   
   // 創建適配器（需要提供實際的 MCP 工具調用函數）
   const adapter = createCursorMCPAdapter(async (toolName, params) => {
     // 這裡需要實際調用 Cursor 的 MCP 工具
     // 在 Node.js 環境中，這需要通過 MCP 協議實現
     throw new Error('需要在 Cursor 環境中使用');
   });
   
   const robot = new AITestRobot();
   robot.mcpClient.setMCPToolAdapter(adapter);
   await robot.run('https://example.com');
   ```

2. **或者使用 Playwright 直接實現**：
   修改 `MCPClient` 使用 Playwright 庫直接操作瀏覽器（不通過 MCP）。

## 注意事項

1. **MCP 工具調用**：
   - 在 Cursor 環境中，MCP 工具是通過 Cursor 的 MCP 協議提供的
   - 無法在 Node.js 代碼中直接調用這些工具
   - 必須通過 Cursor AI 對話來調用

2. **命名規則**：
   - 測試報告：`YYYYMMDD_e2eqa_HHMM.md`
   - 測試用例記錄：`YYYYMMDD_HHMM_testcases.md`

3. **完整流程**：
   - 使用 `AITestRobot.run()` 會自動執行完整流程
   - 包括：頁面分析 → 測試用例生成 → 測試用例記錄 → 測試執行 → 報告生成

## 修復後的改進

1. ✅ `MCPClient` 現在支持適配器模式
2. ✅ 提供了 Cursor MCP 適配器
3. ✅ 錯誤訊息更加清晰，提供解決方案
4. ✅ 支持通過 Cursor AI 對話使用

## 下一步

如果您想在命令行中使用，可以考慮：
1. 使用 Playwright 庫直接實現（不通過 MCP）
2. 或者創建一個 MCP 客戶端來連接 Cursor 的 MCP 服務器

但目前最簡單的方式是：**在 Cursor AI 對話中直接使用**。


