# Playwright 無法操作 Windows 通知 - 問題分析與解決方案

## 🔍 問題分析

### 根本原因

Playwright **無法直接操作 Windows 系統通知**，這是因為：

1. **功能範圍限制**
   - Playwright 設計用於自動化**瀏覽器內**的操作
   - Windows 通知是**操作系統級別**的功能，不在瀏覽器 DOM 中
   - Playwright 無法訪問或控制系統級別的 UI 元素

2. **安全機制**
   - 操作系統的安全機制會阻止自動化工具控制系統通知
   - 這是 Windows 的安全設計，防止惡意軟件操作用戶界面

3. **架構限制**
   - 瀏覽器通知 API（Notification API）可以觸發通知
   - 但一旦通知顯示在系統層級，Playwright 就無法與其交互

---

## 💡 解決方案

### 方案 1: 禁用瀏覽器通知（推薦用於測試）

在 Playwright 啟動瀏覽器時禁用通知權限：

```javascript
// 在 Playwright 配置中
const browser = await chromium.launch({
  args: [
    '--disable-notifications',  // 禁用通知
    '--disable-permissions-api'  // 禁用權限 API
  ]
});

// 或者使用 context 配置
const context = await browser.newContext({
  permissions: ['notifications'],  // 明確設置權限
});

// 拒絕通知權限
await context.grantPermissions([], { origin: 'https://example.com' });
```

### 方案 2: 使用 Playwright 的權限 API 控制通知請求

```javascript
// 在頁面加載前設置權限
const context = await browser.newContext({
  permissions: []  // 空數組表示拒絕所有權限
});

// 或者明確拒絕通知
await context.clearPermissions();
```

### 方案 3: 攔截通知請求（模擬通知）

```javascript
// 攔截 Notification API 調用
await page.addInitScript(() => {
  // 覆蓋 Notification API
  window.Notification = class MockNotification {
    constructor(title, options) {
      this.title = title;
      this.options = options;
      console.log('Mock notification:', title, options);
      // 記錄通知但不實際顯示
    }
    static requestPermission() {
      return Promise.resolve('denied');
    }
  };
  window.Notification.permission = 'denied';
});
```

### 方案 4: 結合其他工具（進階）

如果需要測試真實的通知交互，可以結合：

- **AutoIt** (Windows): 用於操作系統級 UI
- **PyAutoGUI**: Python 的自動化工具
- **Windows UI Automation**: 使用 Windows API

```javascript
// 示例：使用 Node.js 調用外部工具
const { exec } = require('child_process');

// 使用 PowerShell 關閉通知
exec('powershell -Command "Get-Process | Where-Object {$_.ProcessName -eq \'SystemSettings\'}"', (error, stdout) => {
  // 處理通知
});
```

---

## 🛠️ 實作建議

### 針對您的項目

根據您的 AI 測試機器人項目，建議：

1. **在測試配置中禁用通知**
2. **添加通知處理模組**
3. **在測試報告中記錄通知相關行為**

### 配置示例

創建 `src/modules/notificationHandler.js`:

```javascript
export class NotificationHandler {
  /**
   * 配置瀏覽器上下文以處理通知
   */
  static async configureContext(context) {
    // 方法 1: 拒絕所有通知權限
    await context.clearPermissions();
    
    // 方法 2: 攔截通知 API
    await context.addInitScript(() => {
      // 覆蓋 Notification API
      const OriginalNotification = window.Notification;
      window.Notification = class MockNotification extends OriginalNotification {
        constructor(title, options) {
          super(title, options);
          // 記錄通知但不顯示
          console.log('[TEST] Notification blocked:', title);
        }
        static requestPermission() {
          return Promise.resolve('denied');
        }
      };
      window.Notification.permission = 'denied';
    });
  }
  
  /**
   * 監聽通知請求
   */
  static async monitorNotifications(page) {
    // 監聽 console 中的通知相關日誌
    page.on('console', msg => {
      if (msg.text().includes('Notification')) {
        console.log('[Notification Event]', msg.text());
      }
    });
  }
}
```

---

## 📋 測試策略

### 1. 測試通知權限請求

```javascript
// 測試網站是否請求通知權限
const permission = await page.evaluate(() => {
  return Notification.permission;
});
console.log('Notification permission:', permission);
```

### 2. 測試通知觸發邏輯

```javascript
// 即使無法看到實際通知，也可以測試觸發邏輯
await page.evaluate(() => {
  if (Notification.permission === 'granted') {
    new Notification('Test', { body: 'This is a test' });
  }
});
```

### 3. 模擬通知響應

```javascript
// 在測試中模擬用戶點擊通知的行為
// 通過測試應用程序的邏輯，而不是實際的通知
```

---

## ⚠️ 注意事項

1. **測試環境 vs 生產環境**
   - 在測試中禁用通知是合理的
   - 但需要確保生產環境的通知功能正常

2. **權限測試**
   - 可以測試權限請求的 UI
   - 可以測試不同權限狀態下的應用行為

3. **替代測試方法**
   - 測試通知的觸發邏輯
   - 測試通知內容的生成
   - 測試通知相關的應用狀態變化

---

## 🔧 快速修復

### 立即解決方案

在您的 `src/modules/mcpClient.js` 或測試執行器中添加：

```javascript
// 在初始化瀏覽器時
const context = await browser.newContext({
  permissions: []  // 拒絕所有權限，包括通知
});
```

或者在 Playwright MCP 配置中：

```javascript
// 如果使用 Playwright MCP，在啟動時添加參數
args: ['--disable-notifications']
```

---

## 📚 相關資源

- [Playwright Permissions API](https://playwright.dev/docs/api/class-browsercontext#browser-context-grant-permissions)
- [Notification API MDN](https://developer.mozilla.org/en-US/docs/Web/API/Notification)
- [Playwright Browser Context Options](https://playwright.dev/docs/api/class-browser#browser-new-context)

---

**總結**: Playwright 無法操作 Windows 通知是預期行為。最佳實踐是在測試中禁用或模擬通知，專注於測試應用程序的邏輯而非系統級功能。

