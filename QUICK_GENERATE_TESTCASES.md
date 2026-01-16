# 快速生成測試案例指南

## 🎯 無論哪種方式，都能生成測試案例

現在您可以使用以下任何一種方式來生成和保存測試案例：

---

## 方式 1: 命令行（自動生成）✅

```bash
npm start https://child-monitor-frontend.vercel.app/alarm
```

**會自動**：
- ✅ 分析頁面結構
- ✅ 生成測試案例
- ✅ 保存測試案例到 `reports/YYYYMMDD_HHMM_testcases.md`
- ✅ 執行測試
- ✅ 生成測試報告

---

## 方式 2: 在 Cursor 對話中請求（推薦）✅

完成手動測試後，直接在 Cursor 對話中說：

```
請為 https://child-monitor-frontend.vercel.app/alarm 生成測試案例並保存
```

或者：

```
請使用 AI 測試機器人為當前測試的頁面生成測試案例
```

**AI 會自動**：
- ✅ 分析頁面結構
- ✅ 生成測試案例
- ✅ 保存測試案例到 `reports/YYYYMMDD_HHMM_testcases.md`

---

## 方式 3: 使用代碼調用 ✅

```javascript
import { quickTest } from './src/modules/smartTestWrapper.js';

// 生成測試案例
const result = await quickTest('https://child-monitor-frontend.vercel.app/alarm', {
  userRequirements: {
    requirements: '測試 alarm 頁面的所有功能'
  }
});

console.log('測試案例已保存:', result.recordPath);
```

---

## 📝 文件命名規則

### 測試案例記錄文件

- **格式**：`YYYYMMDD_HHMM_testcases.md`
- **示例**：`20250116_1430_testcases.md`
  - `20250116` = 2025年1月16日
  - `1430` = 14:30（時分）
  - `testcases` = 固定標識

### 保存位置

- **目錄**：`reports/`
- **完整路徑**：`reports/YYYYMMDD_HHMM_testcases.md`

---

## ✅ 總結

**無論使用哪種方式，測試案例都會被保存！**

- ✅ 命令行測試 → 自動保存
- ✅ 手動測試後請求 → 自動保存
- ✅ 代碼調用 → 自動保存

**文件格式統一**：`YYYYMMDD_HHMM_testcases.md`

---

*提示：在 Cursor 對話中，只需說"請生成測試案例"，AI 就會自動為您生成並保存！*

