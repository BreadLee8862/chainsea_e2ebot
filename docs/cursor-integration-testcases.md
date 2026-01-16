# Cursor 整合 - 測試案例自動生成

## 🎯 目標

無論您使用哪種方式測試，都能自動生成並保存測試案例。

---

## ✅ 已實現的功能

### 1. 命令行測試（自動）

```bash
npm start https://child-monitor-frontend.vercel.app/alarm
```

**自動執行**：
- ✅ 分析頁面
- ✅ 生成測試案例
- ✅ 保存到 `reports/YYYYMMDD_HHMM_testcases.md`
- ✅ 執行測試
- ✅ 生成報告

### 2. 手動測試後生成（Cursor 對話）

在 Cursor 對話中，完成手動測試後說：

```
請為 https://child-monitor-frontend.vercel.app/alarm 生成測試案例並保存
```

**AI 會自動**：
- ✅ 使用 Playwright MCP 工具分析頁面
- ✅ 生成測試案例
- ✅ 保存到 `reports/YYYYMMDD_HHMM_testcases.md`

---

## 📝 文件命名規則

### 測試案例記錄

- **格式**：`YYYYMMDD_HHMM_testcases.md`
- **示例**：`20250116_1430_testcases.md`
- **位置**：`reports/` 目錄

### 測試報告

- **格式**：`YYYYMMDD_e2eqa_HHMM.md`
- **示例**：`20250116_e2eqa_1430.md`
- **位置**：`reports/` 目錄

---

## 🔧 技術實現

### SmartTestWrapper

創建了 `SmartTestWrapper` 類，提供統一的接口：

```javascript
import { SmartTestWrapper } from './src/modules/smartTestWrapper.js';

const wrapper = new SmartTestWrapper();
const result = await wrapper.smartTest(url, options);
```

### 快速函數

```javascript
import { quickTest } from './src/modules/smartTestWrapper.js';

const result = await quickTest(url, options);
```

---

## 💡 使用建議

### 在 Cursor 對話中

1. **完成手動測試後**，直接說：
   ```
   請為這個頁面生成測試案例
   ```

2. **提供 URL**（如果不在當前頁面）：
   ```
   請為 https://child-monitor-frontend.vercel.app/alarm 生成測試案例
   ```

3. **指定要求**：
   ```
   請為 alarm 頁面生成測試案例，重點測試添加和編輯功能
   ```

---

## ✅ 總結

**現在無論哪種方式，都能生成測試案例！**

- ✅ 命令行 → 自動生成和保存
- ✅ Cursor 對話 → 請求後自動生成和保存
- ✅ 代碼調用 → 直接調用函數生成和保存

**所有測試案例都會保存到**：`reports/YYYYMMDD_HHMM_testcases.md`

