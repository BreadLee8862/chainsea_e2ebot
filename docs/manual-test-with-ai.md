# 手動測試時自動生成測試案例指南

## 📋 概述

無論您使用哪種方式進行測試（命令行或手動測試），現在都可以自動生成並保存測試案例。

---

## 🎯 使用場景

### 場景 1: 命令行測試（自動生成）

使用命令行運行測試時，會自動生成測試案例：

```bash
npm start https://child-monitor-frontend.vercel.app/alarm
```

**結果**：
- ✅ 自動生成測試案例
- ✅ 自動保存到 `reports/YYYYMMDD_HHMM_testcases.md`
- ✅ 自動執行測試
- ✅ 自動生成測試報告

---

### 場景 2: 手動測試後生成測試案例

當您在 Cursor 中手動使用 Playwright MCP 工具進行測試後，可以調用函數生成測試案例。

#### 方法 A: 在 Cursor 對話中直接請求

完成手動測試後，在 Cursor 對話中說：

```
請為當前測試的頁面 https://child-monitor-frontend.vercel.app/alarm 生成測試案例並保存
```

或者：

```
請使用 AI 測試機器人為 https://child-monitor-frontend.vercel.app/alarm 生成測試案例
```

#### 方法 B: 使用代碼調用

在測試完成後，執行以下代碼：

```javascript
import { generateTestCasesFromCurrentPage } from './src/utils/generateTestCasesFromCurrentPage.js';

// 生成測試案例
const result = await generateTestCasesFromCurrentPage(
  'https://child-monitor-frontend.vercel.app/alarm',
  {
    requirements: '測試 alarm 頁面的所有功能，包括添加、編輯、刪除警報'
  }
);

console.log('測試案例已保存:', result.recordPath);
```

---

## 🔧 實現原理

### 智能測試包裝器 (`SmartTestWrapper`)

創建了 `SmartTestWrapper` 類，它會：

1. **自動分析頁面結構**
   - 使用 `PageAnalyzer` 分析當前頁面
   - 識別所有可測試元素
   - 分析頁面功能

2. **自動生成測試案例**
   - 使用規則生成基礎測試案例
   - 使用 AI 生成進階測試案例
   - 自動合併和去重

3. **自動保存測試案例**
   - 文件名格式：`YYYYMMDD_HHMM_testcases.md`
   - 保存位置：`reports/` 目錄
   - 包含完整的測試案例詳情

---

## 📝 文件命名規則

### 測試案例記錄文件

- **格式**：`YYYYMMDD_HHMM_testcases.md`
- **示例**：`20250116_1430_testcases.md`
  - `20250116` = 年月日
  - `1430` = 時分（14:30）
  - `testcases` = 固定標識

### 測試報告文件

- **格式**：`YYYYMMDD_e2eqa_HHMM.md`
- **示例**：`20250116_e2eqa_1430.md`

---

## 🚀 完整工作流程

### 自動流程（命令行）

```
npm start <URL>
    ↓
AITestRobot.run()
    ↓
1. 分析頁面結構
2. 生成測試案例 ← 自動保存
3. 執行測試
4. 生成報告
```

### 手動流程（Cursor 對話）

```
手動使用 Playwright MCP 工具測試
    ↓
完成測試後，請求生成測試案例
    ↓
SmartTestWrapper.smartTest()
    ↓
1. 分析頁面結構
2. 生成測試案例 ← 自動保存
3. 返回測試案例和記錄路徑
```

---

## 💡 使用建議

### 最佳實踐

1. **完成測試後立即生成**
   - 在完成手動測試後，立即請求生成測試案例
   - 這樣可以確保測試案例與實際測試一致

2. **提供明確的要求**
   - 在生成測試案例時，提供具體的測試要求
   - 例如："重點測試 alarm 頁面的添加和編輯功能"

3. **檢查生成的測試案例**
   - 生成後，檢查 `reports/` 目錄中的測試案例文件
   - 確認所有重要的功能都被覆蓋

---

## 📚 相關文件

- **智能測試包裝器**：`src/modules/smartTestWrapper.js`
- **手動測試輔助工具**：`src/utils/manualTestHelper.js`
- **測試案例記錄器**：`src/modules/testCaseRecorder.js`
- **主程序**：`src/index.js`

---

## ✅ 總結

現在無論您使用哪種方式測試：

- ✅ **命令行測試**：自動生成和保存測試案例
- ✅ **手動測試**：完成後可以請求生成測試案例
- ✅ **所有測試案例**：都會保存到 `reports/YYYYMMDD_HHMM_testcases.md`

**提示**：在 Cursor 對話中，只需說"請為這個頁面生成測試案例"，AI 就會自動調用相關功能為您生成並保存測試案例。

