# 📖 完整使用指南

## 🚀 快速開始

### 最簡單的使用方式

```bash
npm start https://example.com
```

就這麼簡單！程序會自動：
1. 分析網頁
2. 生成測試案例（規則 + AI）
3. 執行所有測試
4. 生成報告

### 帶自定義要求

```bash
npm start https://example.com "重點測試表單驗證和安全性"
```

## 📋 工作流程詳解

### 步驟 1: 網頁分析
- 自動瀏覽目標網頁
- 抓取所有可測試元素（按鈕、輸入框、表單、連結等）
- 識別頁面功能

### 步驟 2: 測試案例生成（混合模式）

#### 規則生成（自動、快速）
- 為每個元素生成基礎測試案例
- 包括：正面測試、負面測試、異常值測試
- 立即完成，無需等待

#### AI 生成（智能、全面）
- 分析頁面結構和用戶要求
- 生成進階測試案例：
  - 安全性測試（SQL 注入、XSS 等）
  - 用戶體驗測試
  - 邊界情況測試
  - 特殊場景測試
- 通過文件通信方式觸發 Cursor AI
- 自動等待 AI 生成完成（最多 5 分鐘）

#### 自動合併去重
- 合併規則生成和 AI 生成的測試案例
- 自動去除重複的測試案例
- 確保測試覆蓋全面且不重複

### 步驟 3: 執行測試
- 模擬真實用戶行為
- 執行每個測試案例
- 記錄執行結果和截圖

### 步驟 4: 生成報告
- 生成詳細的 HTML 報告
- 包含測試摘要、詳細結果、改善建議

## 🎯 使用場景

### 場景 1: 快速測試新頁面

```bash
npm start https://example.com
```

**適用於**：快速了解頁面基本功能是否正常

### 場景 2: 重點測試特定功能

```bash
npm start https://example.com/login "測試登入功能，包括錯誤處理和安全性"
```

**適用於**：需要深入測試特定功能

### 場景 3: 安全性測試

```bash
npm start https://example.com "重點測試安全性，包括 SQL 注入、XSS 攻擊防護"
```

**適用於**：需要驗證頁面安全性

### 場景 4: 表單驗證測試

```bash
npm start https://example.com/contact "測試表單驗證，包括必填欄位、格式驗證、錯誤訊息"
```

**適用於**：需要驗證表單功能

## ⚙️ 配置選項

### 環境變量

可以通過環境變量配置：

```bash
# 設置 AI 生成超時時間（毫秒，默認 300000 = 5分鐘）
export AI_GENERATION_TIMEOUT=300000

# 禁用 AI 生成（僅使用規則生成）
export USE_AI=false

# 禁用規則生成（僅使用 AI 生成）
export USE_RULES=false
```

### 程序化使用

```javascript
import { AITestRobot } from './src/index.js';

const robot = new AITestRobot({
  generatorOptions: {
    useRules: true,      // 使用規則生成
    useAI: true,        // 使用 AI 生成
    mergeStrategy: 'combine' // 合併策略
  }
});

await robot.run('https://example.com', {
  requirements: '重點測試表單驗證'
});
```

## 🔍 AI 生成流程說明

### 自動觸發機制

1. **程序寫入觸發文件**
   - `temp/page-structure.json` - 頁面結構數據
   - `temp/cursor-ai-trigger.json` - 觸發元數據
   - `temp/cursor-instructions.md` - 指令文件（供參考）

2. **Cursor AI 自動處理**
   - 如果 Cursor 正在運行，AI 會自動檢測並處理
   - 生成測試案例並保存到 `temp/ai-generated-test-cases.json`

3. **程序自動檢測**
   - 程序每 3 秒檢查一次結果文件
   - 檢測到文件後自動讀取並繼續執行
   - 如果超時（5分鐘），會使用規則生成的測試案例繼續

### 手動觸發（如果需要）

如果自動觸發沒有工作，可以在 Cursor 對話中手動執行：

```
請讀取 temp/page-structure.json 文件，分析頁面結構並生成完整的測試案例。

要求：
- 生成正面、負面、異常值測試
- 考慮安全性和用戶體驗
- 將結果保存到 temp/ai-generated-test-cases.json

測試案例格式請參考 temp/cursor-ai-trigger.json 中的 prompt。
```

## 📊 測試案例類型

### 規則生成的測試案例

- **正面測試**：驗證正常功能
- **負面測試**：驗證錯誤處理
- **異常值測試**：驗證邊界情況
- **必填欄位測試**：驗證必填欄位驗證

### AI 生成的測試案例

- **安全性測試**：SQL 注入、XSS、CSRF 等
- **用戶體驗測試**：錯誤訊息清晰度、載入狀態等
- **進階邊界測試**：特殊字符、超長輸入等
- **場景測試**：實際用戶使用場景

## 🐛 疑難排解

### AI 生成超時

**問題**：程序顯示 "等待 AI 生成超時"

**解決方案**：
1. 確認 Cursor 正在運行
2. 檢查 `temp/cursor-ai-trigger.json` 文件是否存在
3. 手動在 Cursor 中觸發 AI 生成
4. 程序會自動使用規則生成的測試案例繼續執行

### 沒有生成 AI 測試案例

**問題**：只有規則生成的測試案例

**解決方案**：
1. 確認 Cursor 正在運行
2. 檢查 `temp/` 目錄權限
3. 查看 `temp/cursor-instructions.md` 獲取手動觸發指令
4. 程序會繼續執行，使用規則生成的測試案例

### 測試案例重複

**問題**：規則和 AI 生成的測試案例有重複

**解決方案**：
- 程序已自動去重，但如果有遺漏，可以：
  1. 檢查測試案例 ID 是否唯一
  2. 檢查測試案例描述是否相似
  3. 手動編輯生成的測試案例文件

## 💡 最佳實踐

1. **明確的要求**：提供清晰的要求可以讓 AI 生成更準確的測試案例
2. **耐心等待**：AI 生成需要時間（通常 1-3 分鐘），請耐心等待
3. **查看報告**：生成的報告包含詳細的測試結果和改善建議
4. **迭代改進**：根據報告結果調整測試要求，再次執行

## 📝 輸出文件說明

### 測試報告
- 位置：`reports/test-report-*.html`
- 內容：測試摘要、詳細結果、改善建議

### 截圖
- 位置：`screenshots/`
- 內容：每個測試案例的執行截圖

### 臨時文件
- `temp/page-structure.json` - 頁面結構
- `temp/cursor-ai-trigger.json` - AI 觸發信息
- `temp/ai-generated-test-cases.json` - AI 生成的測試案例
- `temp/cursor-instructions.md` - 指令文件

**注意**：臨時文件會在測試完成後自動清理

---

**準備好了嗎？開始您的第一個測試吧！** 🚀

