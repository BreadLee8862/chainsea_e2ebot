# 📖 使用指南

## 在 Cursor 中使用 AI 測試機器人

### 方法 1: 直接對話使用

在 Cursor 的對話框中，您可以這樣使用：

```
請使用 AI 測試機器人測試這個網頁: https://example.com
```

或者更詳細的指令：

```
請執行以下操作：
1. 使用 Playwright MCP 瀏覽 https://example.com
2. 分析網頁結構並生成測試案例
3. 執行所有測試案例
4. 生成測試報告
```

### 方法 2: 使用命令行

```bash
# 安裝依賴
npm install

# 執行測試
npm start https://example.com
```

### 方法 3: 在代碼中調用

```javascript
import { AITestRobot } from './src/index.js';

const robot = new AITestRobot();
await robot.run('https://example.com');
```

## 🔧 Cursor MCP 配置

### 步驟 1: 確認 Playwright MCP 已安裝

```bash
npm install -g @playwright/mcp
npx playwright install
```

### 步驟 2: 配置 Cursor

在 Cursor 的設定中找到 MCP 配置（通常在 `Settings > MCP Servers`），添加：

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

### 步驟 3: 重啟 Cursor

重啟後，在 Cursor 中您應該能看到 Playwright MCP 工具可用。

## 📝 實際使用範例

### 範例 1: 測試登入頁面

```
請測試這個登入頁面：
URL: https://example.com/login

請生成包括以下測試：
- 正確的用戶名和密碼
- 錯誤的用戶名
- 空的密碼欄位
- SQL 注入嘗試
```

### 範例 2: 測試表單

```
請分析並測試這個表單頁面：
https://example.com/contact

請特別關注：
- 必填欄位驗證
- 電子郵件格式驗證
- 電話號碼格式
- 提交功能
```

### 範例 3: 完整測試流程

```
請執行完整的 AI 測試流程：
1. 瀏覽 https://example.com
2. 分析所有可測試元素
3. 生成完整的測試案例（正面、負面、異常值）
4. 執行所有測試
5. 生成詳細報告
```

## 🎯 測試案例類型說明

### 正面測試 (Positive Tests)
- 驗證正常功能是否按預期工作
- 例如：正確的輸入應該被接受

### 負面測試 (Negative Tests)
- 驗證錯誤處理是否正確
- 例如：無效輸入應該顯示錯誤訊息

### 異常值測試 (Edge Case Tests)
- 驗證邊界情況和極端值
- 例如：超長文本、特殊字符、空值等

## 💡 最佳實踐

1. **選擇穩定的選擇器**
   - 優先使用 ID 或 data-testid
   - 避免使用可能變化的類名

2. **測試覆蓋率**
   - 確保覆蓋主要功能
   - 包括關鍵路徑和錯誤處理

3. **定期執行**
   - 在開發過程中定期執行測試
   - 在部署前執行完整測試套件

4. **查看報告**
   - 仔細閱讀改善建議
   - 根據報告優化頁面

## 🐛 常見問題

### Q: MCP 工具無法使用？
A: 確認 Playwright MCP 已正確安裝並在 Cursor 中配置。

### Q: 測試執行很慢？
A: 可以調整超時時間，或減少測試案例數量。

### Q: 選擇器找不到元素？
A: 檢查頁面是否已完全加載，或使用更穩定的選擇器。

### Q: 如何自定義測試案例？
A: 編輯 `src/modules/testCaseGenerator.js` 來修改生成邏輯。

## 📚 進階使用

### 自定義測試案例生成

修改 `testCaseGenerator.js` 來添加自定義的測試案例生成邏輯。

### 添加新的驗證條件

在 `testExecutor.js` 中添加新的驗證邏輯。

### 自定義報告格式

修改 `reportGenerator.js` 來自定義報告的樣式和內容。

