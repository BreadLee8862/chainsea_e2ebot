# 通知處理模組使用指南

## 📋 概述

`NotificationHandler` 模組解決了 Playwright 無法操作 Windows 通知的問題。它提供了多種方法來處理和模擬通知行為。

---

## 🚀 快速開始

### 基本使用

```javascript
import { NotificationHandler } from './src/modules/notificationHandler.js';

// 在創建瀏覽器上下文後
const context = await browser.newContext();

// 配置通知處理
await NotificationHandler.configureContext(context, {
  blockNotifications: true,    // 阻止通知顯示
  logNotifications: true,     // 記錄通知事件
  mockPermission: 'denied'    // 模擬權限為拒絕
});
```

---

## ⚙️ 配置選項

### configureContext 選項

| 選項 | 類型 | 默認值 | 說明 |
|------|------|--------|------|
| `blockNotifications` | boolean | `true` | 是否阻止通知顯示 |
| `logNotifications` | boolean | `true` | 是否在 console 記錄通知 |
| `mockPermission` | string | `'denied'` | 模擬的權限狀態：`'granted'`, `'denied'`, `'default'` |

---

## 📝 使用場景

### 場景 1: 完全禁用通知（推薦用於測試）

```javascript
const context = await browser.newContext();
await NotificationHandler.configureContext(context, {
  blockNotifications: true,
  mockPermission: 'denied'
});

const page = await context.newPage();
await page.goto('https://example.com');

// 網站嘗試顯示通知時會被阻止
// 但不會影響測試執行
```

### 場景 2: 記錄通知但不顯示

```javascript
const context = await browser.newContext();
await NotificationHandler.configureContext(context, {
  blockNotifications: true,
  logNotifications: true,
  mockPermission: 'denied'
});

// 監聽通知事件
const notifications = await NotificationHandler.monitorNotifications(page);

// 通知會被記錄但不會顯示
```

### 場景 3: 測試通知權限請求

```javascript
const context = await browser.newContext();
await NotificationHandler.configureContext(context, {
  blockNotifications: false,  // 不阻止，但可以控制權限
  mockPermission: 'default'   // 模擬未決定的狀態
});

const page = await context.newPage();
await page.goto('https://example.com');

// 檢查權限狀態
const permission = await NotificationHandler.getNotificationPermission(page);
console.log('Current permission:', permission);

// 模擬請求權限
const newPermission = await NotificationHandler.requestNotificationPermission(page);
console.log('New permission:', newPermission);
```

---

## 🔧 進階用法

### 在測試執行器中集成

```javascript
// src/modules/testExecutor.js
import { NotificationHandler } from './notificationHandler.js';

export class TestExecutor {
  constructor(mcpClient) {
    this.mcpClient = mcpClient;
    this.notificationHandler = NotificationHandler;
  }

  async setupBrowserContext(browser) {
    const context = await browser.newContext({
      // 使用瀏覽器參數禁用通知
      args: NotificationHandler.getBrowserArgs()
    });

    // 配置通知處理
    await this.notificationHandler.configureContext(context, {
      blockNotifications: true,
      logNotifications: true,
      mockPermission: 'denied'
    });

    return context;
  }

  async executeTestCase(testCase, baseUrl) {
    // ... 測試執行邏輯
    
    // 獲取通知信息用於報告
    const notificationInfo = await this.notificationHandler.getNotificationInfo(page);
    
    return {
      // ... 測試結果
      notificationInfo
    };
  }
}
```

### 在配置文件中使用

```javascript
// config.js
import { NotificationHandler } from './src/modules/notificationHandler.js';

export default {
  playwright: {
    browser: 'chromium',
    args: NotificationHandler.getBrowserArgs()  // 使用預定義的參數
  },
  notifications: {
    blockNotifications: true,
    logNotifications: true,
    mockPermission: 'denied'
  }
};
```

---

## 📊 監聽和記錄

### 監聽通知事件

```javascript
// 設置監聽
const notifications = await NotificationHandler.monitorNotifications(page);

// 在頁面中，通知會被記錄
// 可以通過 console 日誌查看
page.on('console', msg => {
  if (msg.text().includes('[NotificationHandler]')) {
    console.log('Notification event:', msg.text());
  }
});
```

### 獲取通知信息

```javascript
// 獲取當前通知狀態
const info = await NotificationHandler.getNotificationInfo(page);
console.log('Notification info:', info);
// 輸出: {
//   permission: 'denied',
//   hasUsage: true,
//   blocked: true,
//   timestamp: '2025-01-16T...'
// }
```

---

## 🐛 疑難排解

### 問題 1: 通知仍然顯示

**解決方案**:
1. 確保在創建 context 後立即調用 `configureContext`
2. 檢查瀏覽器啟動參數是否包含 `--disable-notifications`
3. 確認 `blockNotifications` 設置為 `true`

```javascript
// 確保順序正確
const context = await browser.newContext();
await NotificationHandler.configureContext(context, {
  blockNotifications: true  // 必須為 true
});
```

### 問題 2: 無法檢測通知使用

**解決方案**:
1. 使用 `monitorNotifications` 監聽 console 日誌
2. 檢查頁面是否在 Service Worker 中使用通知

```javascript
// 監聽所有通知相關事件
await NotificationHandler.monitorNotifications(page);

// 檢查 Service Worker
const hasSW = await page.evaluate(() => 'serviceWorker' in navigator);
```

### 問題 3: 權限狀態不正確

**解決方案**:
1. 確保 `mockPermission` 設置正確
2. 在頁面加載前設置權限

```javascript
await NotificationHandler.configureContext(context, {
  mockPermission: 'denied'  // 或 'granted', 'default'
});
```

---

## 📚 API 參考

### 靜態方法

#### `configureContext(context, options)`
配置瀏覽器上下文以處理通知。

#### `monitorNotifications(page)`
監聽頁面中的通知事件。

#### `getNotificationPermission(page)`
獲取當前通知權限狀態。

#### `requestNotificationPermission(page)`
模擬請求通知權限。

#### `hasNotificationUsage(page)`
檢查頁面是否使用通知。

#### `getBrowserArgs()`
獲取瀏覽器啟動參數。

#### `getNotificationInfo(page)`
獲取通知相關信息用於報告。

---

## ✅ 最佳實踐

1. **在測試中始終禁用通知**
   ```javascript
   blockNotifications: true
   ```

2. **記錄通知事件以便調試**
   ```javascript
   logNotifications: true
   ```

3. **在測試報告中包含通知信息**
   ```javascript
   includeInReport: true
   ```

4. **使用統一的配置**
   ```javascript
   // 在配置文件中統一設置
   notifications: {
     blockNotifications: true,
     logNotifications: true,
     mockPermission: 'denied'
   }
   ```

---

## 🔗 相關文檔

- [問題分析文檔](./windows-notifications-solution.md)
- [Playwright 權限 API](https://playwright.dev/docs/api/class-browsercontext#browser-context-grant-permissions)
- [Notification API MDN](https://developer.mozilla.org/en-US/docs/Web/API/Notification)

---

**提示**: 這個模組專為解決 Playwright 無法操作 Windows 通知的問題而設計。在測試環境中，建議始終啟用通知阻止功能。

