# 📚 完整使用指南

## 🚀 快速開始（3 步驟）

### 步驟 1: 安裝依賴

```bash
# 安裝 Node.js 依賴
npm install

# 安裝 Playwright 瀏覽器
npx playwright install
```

### 步驟 2: 配置 Cursor MCP（如果還沒配置）

在 Cursor 設定中找到 MCP Servers 配置，添加：

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp"]
    }
  }
}
```

重啟 Cursor。

### 步驟 3: 執行測試

```bash
npm start https://example.com
```

完成！程序會自動完成所有步驟。

---

## 📖 所有使用方法

### 方法 1: 基本命令行使用（最簡單）

#### 1.1 最簡單的方式
```bash
npm start https://example.com
```

#### 1.2 帶自定義要求
```bash
npm start https://example.com "重點測試表單驗證和安全性"
```

#### 1.3 使用參數格式
```bash
npm start --url https://example.com --requirements "測試登入功能"
```

#### 1.4 簡短參數
```bash
npm start -u https://example.com -r "測試表單提交"
```

### 方法 2: 直接使用 Node.js

```bash
# 基本用法
node src/index.js https://example.com

# 帶要求
node src/index.js https://example.com "重點測試安全性"

# 使用參數
node src/index.js --url https://example.com --requirements "測試登入"
```

### 方法 3: 在代碼中調用（程序化使用）

#### 3.1 基本調用
```javascript
import { AITestRobot } from './src/index.js';

const robot = new AITestRobot();
await robot.run('https://example.com');
```

#### 3.2 帶自定義要求
```javascript
import { AITestRobot } from './src/index.js';

const robot = new AITestRobot();
await robot.run('https://example.com', {
  requirements: '重點測試表單驗證和安全性'
});
```

#### 3.3 自定義配置
```javascript
import { AITestRobot } from './src/index.js';

const robot = new AITestRobot({
  generatorOptions: {
    useRules: true,      // 使用規則生成
    useAI: true,        // 使用 AI 生成
    mergeStrategy: 'combine' // 合併策略
  }
});

const result = await robot.run('https://example.com', {
  requirements: '測試登入功能'
});

console.log('測試報告:', result.reportPath);
console.log('測試案例數:', result.testCases.length);
```

### 方法 4: 在 Cursor 對話中使用

#### 4.1 直接對話
在 Cursor 的對話框中輸入：

```
請使用 AI 測試機器人測試 https://example.com
```

#### 4.2 帶要求
```
請使用 AI 測試機器人測試 https://example.com，重點測試表單驗證和安全性
```

#### 4.3 詳細指令
```
請執行以下操作：
1. 使用 AI 測試機器人測試 https://example.com
2. 重點測試登入功能
3. 包括安全性測試（SQL 注入、XSS）
4. 生成詳細報告
```

---

## 🎯 實際使用範例

### 範例 1: 測試登入頁面

```bash
npm start https://example.com/login "測試登入功能，包括：
- 正確的用戶名和密碼
- 錯誤的用戶名
- 空的密碼欄位
- SQL 注入嘗試
- XSS 攻擊嘗試"
```

### 範例 2: 測試表單頁面

```bash
npm start https://example.com/contact "測試表單功能：
- 必填欄位驗證
- 電子郵件格式驗證
- 電話號碼格式
- 提交功能
- 錯誤訊息清晰度"
```

### 範例 3: 測試電商網站

```bash
npm start https://example.com/products "測試產品頁面：
- 產品列表顯示
- 搜索功能
- 篩選功能
- 購物車功能
- 結帳流程"
```

### 範例 4: 測試 API 文檔頁面

```bash
npm start https://api.example.com/docs "測試 API 文檔：
- 文檔導航
- 代碼範例顯示
- 互動式 API 測試
- 搜索功能"
```

### 範例 5: 本地開發服務器

```bash
npm start http://localhost:3000 "測試本地開發的應用"
```

---

## ⚙️ 配置選項

### 環境變量配置

創建 `.env` 文件（可選）：

```env
# AI 生成超時時間（毫秒，默認 300000 = 5分鐘）
AI_GENERATION_TIMEOUT=300000

# 是否使用 AI 生成（true/false，默認 true）
USE_AI=true

# 是否使用規則生成（true/false，默認 true）
USE_RULES=true

# 報告輸出目錄（默認 reports）
REPORT_OUTPUT_DIR=reports

# 截圖目錄（默認 screenshots）
SCREENSHOT_DIR=screenshots
```

### 配置文件方式

創建 `config.js`：

```javascript
export default {
  generator: {
    useRules: true,
    useAI: true,
    mergeStrategy: 'combine'
  },
  ai: {
    timeout: 300000
  },
  report: {
    outputDir: 'reports',
    includeScreenshots: true
  }
};
```

然後在代碼中使用：

```javascript
import config from './config.js';
const robot = new AITestRobot(config);
```

---

## 📊 輸出結果說明

### 測試報告

位置：`reports/test-report-*.html`

內容包括：
- 📈 測試摘要（總數、通過、失敗、通過率）
- 📋 詳細的測試案例執行結果
- 💡 改善建議（按優先級分類）
- 📸 測試截圖記錄

### 截圖文件

位置：`screenshots/`

每個測試案例的執行截圖，用於：
- 調試失敗的測試
- 視覺回歸測試
- 文檔記錄

### 臨時文件（自動清理）

位置：`temp/`

- `page-structure.json` - 頁面結構數據
- `cursor-ai-trigger.json` - AI 觸發信息
- `ai-generated-test-cases.json` - AI 生成的測試案例
- `cursor-instructions.md` - 指令文件

**注意**：這些文件會在測試完成後自動清理。

---

## 🔍 工作流程詳解

### 完整流程

```
1. 用戶輸入 URL 和要求
   ↓
2. 初始化 MCP 客戶端
   ↓
3. 分析網頁並抓取內容
   ├─ 導航到目標網頁
   ├─ 抓取頁面結構
   ├─ 識別可測試元素
   └─ 分析頁面功能
   ↓
4. 生成測試案例（混合模式）
   ├─ 規則生成（立即完成）
   │  ├─ 正面測試
   │  ├─ 負面測試
   │  ├─ 異常值測試
   │  └─ 必填欄位測試
   │
   └─ AI 生成（1-3分鐘）
      ├─ 寫入觸發文件
      ├─ 等待 Cursor AI 處理
      ├─ 安全性測試
      ├─ 用戶體驗測試
      └─ 進階邊界測試
   ↓
5. 合併和去重測試案例
   ↓
6. 執行所有測試案例
   ├─ 模擬用戶操作
   ├─ 驗證結果
   └─ 記錄截圖
   ↓
7. 生成測試報告
   ↓
8. 清理臨時文件
   ↓
9. 完成！
```

### 時間估算

- 網頁分析：10-30 秒
- 規則生成：1-5 秒
- AI 生成：1-3 分鐘（可選，如果超時會跳過）
- 測試執行：取決於測試案例數量（每個約 2-5 秒）
- 報告生成：1-3 秒

**總時間**：通常 2-5 分鐘（取決於頁面複雜度和測試案例數量）

---

## 🎛️ 高級用法

### 只使用規則生成

```javascript
const robot = new AITestRobot({
  generatorOptions: {
    useRules: true,
    useAI: false  // 禁用 AI 生成
  }
});
```

### 只使用 AI 生成

```javascript
const robot = new AITestRobot({
  generatorOptions: {
    useRules: false,  // 禁用規則生成
    useAI: true
  }
});
```

### 自定義超時時間

```javascript
// 在 cursorAITrigger.js 中修改
const trigger = new CursorAITrigger();
trigger.waitForAIGeneration(600000); // 10 分鐘
```

### 批量測試多個 URL

```javascript
import { AITestRobot } from './src/index.js';

const urls = [
  'https://example.com',
  'https://example.com/login',
  'https://example.com/contact'
];

const robot = new AITestRobot();

for (const url of urls) {
  console.log(`\n測試 ${url}...`);
  await robot.run(url, {
    requirements: '完整測試'
  });
}
```

---

## 🐛 疑難排解

### 問題 1: MCP 工具無法使用

**症狀**：程序報錯 "MCP 工具調用失敗"

**解決方案**：
1. 確認 Playwright MCP 已安裝：`npm list -g @playwright/mcp`
2. 檢查 Cursor MCP 設定
3. 重啟 Cursor IDE
4. 確認 Playwright 瀏覽器已安裝：`npx playwright install`

### 問題 2: AI 生成超時

**症狀**：程序顯示 "等待 AI 生成超時"

**解決方案**：
1. 確認 Cursor 正在運行
2. 檢查 `temp/cursor-ai-trigger.json` 是否存在
3. 手動在 Cursor 中觸發（見下方）
4. 程序會自動使用規則生成的測試案例繼續

**手動觸發 AI 生成**：
在 Cursor 對話中輸入：
```
請讀取 temp/page-structure.json 並生成測試案例，保存到 temp/ai-generated-test-cases.json
```

### 問題 3: 測試執行失敗

**症狀**：某些測試案例執行失敗

**解決方案**：
1. 檢查目標網頁是否可訪問
2. 確認選擇器是否正確（查看截圖）
3. 檢查網絡連接
4. 查看詳細錯誤日誌

### 問題 4: 報告未生成

**症狀**：程序完成但沒有報告文件

**解決方案**：
1. 檢查 `reports/` 目錄權限
2. 確認有足夠的磁盤空間
3. 查看控制台錯誤訊息
4. 檢查文件系統權限

### 問題 5: 選擇器找不到元素

**症狀**：測試失敗，錯誤顯示 "元素未找到"

**解決方案**：
1. 頁面可能使用了動態加載，增加等待時間
2. 選擇器可能不穩定，建議使用 ID 或 data-testid
3. 查看截圖確認頁面狀態
4. 檢查頁面是否已完全加載

---

## 💡 最佳實踐

### 1. 明確的要求
提供清晰的要求可以讓 AI 生成更準確的測試案例：

✅ 好：`"重點測試表單驗證，包括必填欄位、格式驗證和錯誤訊息"`
❌ 差：`"測試表單"`

### 2. 測試環境
- 在測試環境中運行，避免影響生產環境
- 確保測試數據可用
- 檢查網絡連接穩定

### 3. 定期執行
- 在開發過程中定期執行測試
- 在部署前執行完整測試套件
- 建立 CI/CD 流程自動執行

### 4. 查看報告
- 仔細閱讀改善建議
- 根據報告優化頁面
- 修復失敗的測試案例

### 5. 選擇器穩定性
- 優先使用 ID 或 data-testid
- 避免使用可能變化的類名
- 使用語義化的選擇器

---

## 📝 使用檢查清單

執行測試前確認：

- [ ] Node.js 已安裝（v18+）
- [ ] 已執行 `npm install`
- [ ] 已執行 `npx playwright install`
- [ ] Cursor IDE 已安裝並運行
- [ ] Cursor MCP 已配置
- [ ] 目標網頁可訪問
- [ ] 網絡連接正常
- [ ] 有足夠的磁盤空間

---

## 🎓 學習資源

### 相關文檔
- `README.md` - 專案說明
- `USAGE_GUIDE.md` - 詳細使用指南
- `CURSOR_INTEGRATION.md` - Cursor 整合說明
- `ARCHITECTURE.md` - 系統架構說明

### 範例代碼
查看 `src/` 目錄中的代碼了解實現細節。

---

## 🚀 開始使用

現在您已經了解所有使用方法，開始您的第一個測試吧！

```bash
npm start https://example.com
```

**祝測試順利！** 🎉

