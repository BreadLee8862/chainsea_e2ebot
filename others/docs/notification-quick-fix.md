# Windows 通知問題 - 快速修復指南

## 🎯 問題

Playwright 無法操作 Windows 通知，因為：
- Windows 通知是系統級功能，不在瀏覽器 DOM 中
- Playwright 只能控制瀏覽器內的操作
- 操作系統安全機制阻止自動化工具控制系統通知

## ⚡ 快速解決方案

### 方法 1: 使用瀏覽器參數（最簡單）

在啟動 Playwright 時添加參數：

```javascript
const browser = await chromium.launch({
  args: ['--disable-notifications']
});
```

### 方法 2: 使用上下文權限（推薦）

```javascript
const context = await browser.newContext({
  permissions: []  // 空數組 = 拒絕所有權限，包括通知
});
```

### 方法 3: 使用通知處理模組（完整解決方案）

```javascript
import { NotificationHandler } from './src/modules/notificationHandler.js';

const context = await browser.newContext();
await NotificationHandler.configureContext(context, {
  blockNotifications: true,
  logNotifications: true,
  mockPermission: 'denied'
});
```

## 📝 在您的項目中使用

### 選項 A: 修改 MCP 客戶端

如果您使用 Playwright MCP，在配置中添加：

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp", "--disable-notifications"]
    }
  }
}
```

### 選項 B: 在測試執行器中

在 `src/modules/testExecutor.js` 中：

```javascript
import { NotificationHandler } from './notificationHandler.js';

// 在執行測試前
const context = await browser.newContext();
await NotificationHandler.configureContext(context);
```

### 選項 C: 使用配置文件

在 `config.js` 中：

```javascript
export default {
  playwright: {
    args: ['--disable-notifications']
  },
  notifications: {
    blockNotifications: true
  }
};
```

## ✅ 驗證修復

測試通知是否被阻止：

```javascript
const page = await context.newPage();
await page.goto('https://example.com');

// 檢查權限
const permission = await page.evaluate(() => Notification.permission);
console.log('Permission:', permission);  // 應該顯示 'denied'
```

## 🔗 完整文檔

- [問題分析](./windows-notifications-solution.md)
- [使用指南](./notification-handler-usage.md)
- [通知處理模組](../src/modules/notificationHandler.js)

---

**提示**: 在測試環境中，建議始終禁用通知以避免干擾測試執行。

