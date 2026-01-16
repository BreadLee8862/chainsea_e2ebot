# 路徑追蹤功能說明

## 📋 功能概述

現在測試機器人會在執行每個測試案例時，自動記錄：
- ✅ 每個步驟點擊的按鈕和元素信息
- ✅ 頁面導航路徑順序
- ✅ URL 變化歷史
- ✅ 按鈕點擊記錄
- ✅ 導航序列

---

## 🎯 新增功能

### 1. 按鈕點擊記錄

每個點擊操作都會記錄：
- 按鈕/連結的文字內容
- 元素類型（button, link, input 等）
- 元素選擇器
- 點擊前的 URL
- 點擊後的 URL（如果有導航）
- 時間戳

### 2. 路徑序列記錄

記錄所有導致 URL 變化的操作：
- 導航操作（navigate）
- 點擊導航連結
- 表單提交導航

### 3. 導航序列

記錄頁面間的跳轉：
- 從哪個 URL 跳轉到哪個 URL
- 觸發跳轉的操作
- 觸發跳轉的元素

### 4. URL 歷史記錄

記錄整個測試案例執行過程中的所有 URL：
- 初始 URL
- 每個步驟後的 URL
- URL 變化時間戳

---

## 📊 報告展示

### 在測試報告中會顯示：

#### 1. 增強的執行步驟

```
1. ✅ 點擊: 點擊按鈕 "Add" (`button._addBtn_1om02_179`)
   - 📍 當前頁面: https://example.com/alarm

2. ✅ 點擊: 點擊連結 "Alarm" (`a[href="/alarm"]`)
   - 📍 路徑: https://example.com/user → https://example.com/alarm
```

#### 2. 執行路徑分析

```
#### 執行路徑分析

**路徑序列**:

1. https://example.com/user → https://example.com/alarm
   - 操作: 點擊 "Alarm"

**按鈕點擊記錄**:

1. 步驟 2: 點擊按鈕 "Add"
   - 位置: https://example.com/alarm
   - 頁面無變化
   - 選擇器: `button._addBtn_1om02_179`

2. 步驟 3: 點擊連結 "Alarm"
   - 位置: https://example.com/user
   - 導航至: https://example.com/alarm
   - 選擇器: `a[href="/alarm"]`

**導航序列**:

1. 步驟 3: https://example.com/user → https://example.com/alarm
   - 觸發操作: 點擊 "Alarm"

**URL 歷史記錄**:

1. [初始] https://example.com/user
2. [步驟 3] https://example.com/alarm
```

---

## 🔧 技術實現

### 修改的文件

1. **`src/modules/mcpClient.js`**
   - 新增 `getElementInfo()` 方法
   - 獲取元素的文本、類型、屬性等信息

2. **`src/modules/testExecutor.js`**
   - 增強 `executeStep()` 方法
   - 記錄每個步驟的 URL 變化
   - 記錄按鈕點擊信息
   - 在 `executeTestCase()` 中維護路徑記錄

3. **`src/modules/reportGenerator.js`**
   - 新增 `generatePathAnalysis()` 方法
   - 在報告中展示路徑分析
   - 增強步驟顯示，包含按鈕信息和路徑

---

## 📝 數據結構

### stepResult 新增字段

```javascript
{
  // 原有字段
  action: 'click',
  success: true,
  error: null,
  timestamp: '2026-01-14T17:26:00.000Z',
  
  // 新增字段
  stepIndex: 2,
  currentUrl: 'https://example.com/user',
  nextUrl: 'https://example.com/alarm',
  elementText: 'Alarm',
  elementType: 'link',
  elementSelector: 'a[href="/alarm"]',
  pathSequence: [{
    from: 'https://example.com/user',
    to: 'https://example.com/alarm',
    action: 'click',
    element: { text: 'Alarm', selector: 'a[href="/alarm"]', type: 'link' }
  }],
  buttonClicked: {
    text: 'Alarm',
    selector: 'a[href="/alarm"]',
    type: 'link',
    tagName: 'a',
    attributes: { href: '/alarm' }
  }
}
```

### testCase result 新增字段

```javascript
{
  // 原有字段
  testCase: {...},
  passed: true,
  steps: [...],
  
  // 新增字段
  executionPath: [...],        // 所有路徑變化
  buttonClicks: [...],         // 所有按鈕點擊
  navigationSequence: [...],   // 導航序列
  urlHistory: [...]            // URL 歷史
}
```

---

## ✅ 使用效果

### 測試報告會包含：

1. **詳細的步驟記錄**
   - 每個步驟點擊的按鈕文字
   - 每個步驟的 URL 變化

2. **完整的路徑分析**
   - 路徑序列（所有 URL 變化）
   - 按鈕點擊記錄（所有點擊的按鈕）
   - 導航序列（頁面間跳轉）
   - URL 歷史記錄（完整的 URL 時間線）

3. **易於追蹤**
   - 可以清楚看到測試執行的完整路徑
   - 可以追蹤每個按鈕點擊的效果
   - 可以分析頁面導航流程

---

## 🎉 總結

現在每個測試案例執行時都會自動記錄：
- ✅ 點擊的按鈕和元素信息
- ✅ 完整的操作路徑順序
- ✅ URL 變化歷史
- ✅ 導航序列

所有這些信息都會在測試報告中展示，讓您可以清楚地看到測試的完整執行路徑！

