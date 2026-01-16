# 📋 命令使用手冊

## 🖥️ 命令行使用方法

### 基本用法

```bash
# 最簡單的方式
npm start https://example.com

# 使用 node 直接執行
node src/index.js https://example.com
```

### 帶自定義要求

```bash
# 方式 1: 直接傳遞要求（作為第二個參數）
npm start https://example.com "重點測試表單驗證和安全性"

# 方式 2: 使用參數格式
npm start --url https://example.com --requirements "測試登入功能"

# 方式 3: 使用簡短參數
npm start -u https://example.com -r "測試表單提交"
```

### 參數說明

| 參數 | 簡寫 | 說明 | 範例 |
|------|------|------|------|
| `--url` | `-u` | 指定要測試的 URL | `--url https://example.com` |
| `--requirements` | `-r` | 指定測試要求 | `--requirements "測試登入功能"` |

### 使用範例

```bash
# 測試登入頁面
npm start https://example.com/login "測試登入功能，包括錯誤處理和安全性"

# 測試表單頁面
npm start https://example.com/contact "測試表單驗證，包括必填欄位和格式驗證"

# 測試本地服務器
npm start http://localhost:3000 "測試本地開發的應用"

# 使用完整參數格式
npm start --url https://example.com --requirements "重點測試安全性和用戶體驗"
```

---

## 💬 Cursor Chat 使用方法

### 方法 1: 直接對話（推薦）

在 Cursor 的對話框中輸入：

```
請使用 AI 測試機器人測試 https://example.com
```

### 方法 2: 帶要求測試

```
請使用 AI 測試機器人測試 https://example.com，重點測試表單驗證和安全性
```

### 方法 3: 詳細指令

```
請執行以下操作：
1. 使用 AI 測試機器人測試 https://example.com
2. 重點測試登入功能
3. 包括安全性測試（SQL 注入、XSS）
4. 生成詳細報告
```

### 方法 4: 使用 quickTest 函數

在 Cursor 對話中，可以讓 AI 執行：

```javascript
import { quickTest } from './src/index.js';

await quickTest('https://example.com', {
  userRequirements: {
    requirements: '重點測試表單驗證和安全性'
  }
});
```

### 方法 5: 手動測試後生成測試案例

完成手動測試後，在 Cursor 對話中：

```
請為剛才測試的頁面生成測試案例：
URL: https://example.com/alarm
要求: 測試 alarm 頁面的所有功能
```

或使用代碼：

```javascript
import { generateTestCasesForPage } from './src/utils/manualTestHelper.js';

await generateTestCasesForPage('https://example.com/alarm', {
  requirements: '測試 alarm 頁面的所有功能'
});
```

### 方法 6: 使用 SmartTestWrapper

```javascript
import { SmartTestWrapper } from './src/index.js';

const wrapper = new SmartTestWrapper();
await wrapper.smartTest('https://example.com', {
  userRequirements: {
    requirements: '完整測試'
  }
});
```

---

## 📝 Cursor Chat 常用指令範例

### 基本測試

```
請測試 https://example.com
```

### 指定測試重點

```
請測試 https://example.com/login，重點測試：
- 登入功能
- 錯誤處理
- 安全性（SQL 注入、XSS）
```

### 測試特定功能

```
請測試 https://example.com/contact 的表單功能，包括：
- 必填欄位驗證
- 電子郵件格式驗證
- 提交功能
```

### 完整測試流程

```
請執行完整的 AI 測試流程：
1. 瀏覽 https://example.com
2. 分析所有可測試元素
3. 生成完整的測試案例（正面、負面、異常值）
4. 執行所有測試
5. 生成詳細報告
```

### 生成測試案例（不執行）

```
請為 https://example.com 生成測試案例，但不要執行測試
```

---

## 🎯 輸出文件

執行測試後會自動生成：

1. **測試報告**: `reports/yyyymmdd_e2eqa_hhmm.md`
   - 格式：`20250114_e2eqa_1430.md`
   - 包含測試摘要、詳細結果、改善建議

2. **測試案例記錄**: `reports/yyyymmdd_hhmm_testcases.md`
   - 格式：`20250114_1430_testcases.md`
   - 包含所有測試案例的詳細信息

---

## ⚡ 快速參考

### 命令行
```bash
npm start <URL> [要求]
npm start --url <URL> --requirements "要求"
```

### Cursor Chat
```
請使用 AI 測試機器人測試 <URL>
請使用 AI 測試機器人測試 <URL>，<要求>
```

---

**提示**: 在 Cursor Chat 中，您可以用自然語言描述需求，AI 會自動理解並執行相應的命令。

