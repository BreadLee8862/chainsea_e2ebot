# 在 Cursor 中生成測試案例 - 使用指南

## 🎯 目標

無論您使用哪種方式測試，都能自動生成並保存測試案例。

---

## ✅ 已實現的功能

### 1. 命令行測試（自動生成）✅

```bash
npm start https://child-monitor-frontend.vercel.app/alarm
```

**自動執行**：
- ✅ 分析頁面結構
- ✅ 生成測試案例（規則 + AI）
- ✅ **自動保存**到 `reports/YYYYMMDD_HHMM_testcases.md`
- ✅ 執行測試
- ✅ 生成測試報告

---

### 2. 手動測試後生成（Cursor 對話）✅

當您在 Cursor 中手動使用 Playwright MCP 工具完成測試後，可以請求 AI 生成測試案例。

#### 使用方式

**方式 A: 直接請求（推薦）**

在 Cursor 對話中說：

```
請為 https://child-monitor-frontend.vercel.app/alarm 生成測試案例並保存
```

或者：

```
請使用 AI 測試機器人為當前測試的頁面生成測試案例
```

**方式 B: 指定要求**

```
請為 alarm 頁面生成測試案例，重點測試：
- 添加警報功能
- 編輯警報功能
- 刪除警報功能
- 時間過濾器功能
```

**AI 會自動**：
1. 使用 Playwright MCP 工具分析頁面
2. 生成測試案例（規則 + AI）
3. **自動保存**到 `reports/YYYYMMDD_HHMM_testcases.md`
4. 告訴您文件保存位置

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

## 🔧 技術實現

### 核心模組

1. **SmartTestWrapper** (`src/modules/smartTestWrapper.js`)
   - 智能測試包裝器
   - 自動分析頁面、生成測試案例、保存記錄

2. **TestCaseRecorder** (`src/modules/testCaseRecorder.js`)
   - 測試案例記錄器
   - 負責保存測試案例到文件

3. **AITestRobot** (`src/index.js`)
   - 主測試機器人
   - 完整測試流程（包含測試案例記錄）

---

## 💡 使用範例

### 範例 1: 完成手動測試後

```
我剛剛手動測試了 alarm 頁面，請為這個頁面生成測試案例並保存
```

### 範例 2: 指定 URL

```
請為 https://child-monitor-frontend.vercel.app/alarm 生成測試案例
```

### 範例 3: 指定測試重點

```
請為 alarm 頁面生成測試案例，重點測試添加、編輯、刪除警報的功能
```

---

## ✅ 總結

**現在無論哪種方式，都能生成測試案例！**

| 測試方式 | 測試案例生成 | 自動保存 |
|---------|------------|---------|
| 命令行 (`npm start`) | ✅ 自動 | ✅ 自動 |
| Cursor 對話請求 | ✅ 自動 | ✅ 自動 |
| 代碼調用 | ✅ 自動 | ✅ 自動 |

**所有測試案例都會保存到**：`reports/YYYYMMDD_HHMM_testcases.md`

---

*提示：在 Cursor 對話中，只需說"請生成測試案例"，AI 就會自動為您生成並保存！*

