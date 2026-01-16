# 🏗️ 系統架構說明

## 整體架構

```
┌─────────────────────────────────────────────────────────┐
│                    Cursor IDE                            │
│  ┌──────────────────────────────────────────────────┐   │
│  │           AI 對話界面                            │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────┐   │
│  │        Playwright MCP 工具                       │   │
│  │  (playwright_navigate, playwright_click, etc.)   │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│              AI 測試機器人系統                           │
│                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │ PageAnalyzer │→ │TestCaseGen   │→ │ TestExecutor │ │
│  │  網頁分析    │  │ 測試案例生成 │  │  測試執行    │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
│                          │                              │
│                          ▼                              │
│                  ┌──────────────┐                       │
│                  │ReportGenerator│                      │
│                  │  報告生成    │                       │
│                  └──────────────┘                       │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
                  ┌──────────────┐
                  │  測試報告    │
                  │  (HTML)      │
                  └──────────────┘
```

## 模組說明

### 1. MCPClient (MCP 客戶端適配器)

**職責**: 提供統一的接口來調用 Playwright MCP 工具

**關鍵方法**:
- `navigate(url)` - 導航到指定 URL
- `click(selector)` - 點擊元素
- `fill(selector, value)` - 填寫輸入框
- `getAllButtons()` - 獲取所有按鈕
- `getAllInputs()` - 獲取所有輸入框
- `screenshot()` - 截圖

**與 Cursor 的整合**:
- 通過 Cursor 的 MCP 協議調用 Playwright 工具
- 在 Cursor 環境中，這些工具會自動可用

### 2. PageAnalyzer (網頁分析器)

**職責**: 分析網頁結構並識別可測試元素

**工作流程**:
1. 導航到目標網頁
2. 等待頁面加載完成
3. 提取頁面結構（標題、連結、按鈕、表單等）
4. 識別可測試元素
5. 分析頁面功能

**輸出**:
```javascript
{
  url: string,
  structure: {
    title, url, visibleText,
    links, buttons, inputs, forms, images, headings
  },
  testableElements: Array,
  functions: Array
}
```

### 3. TestCaseGenerator (測試案例生成器)

**職責**: 基於頁面結構生成測試案例

**生成策略**:
- **正面測試**: 驗證正常功能
- **負面測試**: 驗證錯誤處理
- **異常值測試**: 驗證邊界情況

**測試案例結構**:
```javascript
{
  id: string,
  type: 'positive' | 'negative' | 'edge',
  element: Object,
  description: string,
  steps: Array,
  expectedResult: string
}
```

### 4. TestExecutor (測試執行器)

**職責**: 模擬用戶行為執行測試案例

**執行流程**:
1. 遍歷所有測試案例
2. 執行每個測試步驟
3. 驗證每個步驟的結果
4. 記錄執行結果和截圖

**支持的操作**:
- `navigate` - 導航
- `click` - 點擊
- `fill` - 填寫
- `clear` - 清空
- `submit` - 提交
- `verify` - 驗證

**驗證條件**:
- `input_has_value` - 輸入框有值
- `validation_error_shown` - 顯示驗證錯誤
- `button_is_visible` - 按鈕可見
- `form_submitted_successfully` - 表單提交成功
- 等等...

### 5. ReportGenerator (報告生成器)

**職責**: 生成詳細的測試報告

**報告內容**:
- 測試摘要（總數、通過、失敗、通過率）
- 詳細的測試案例執行結果
- 每個步驟的執行狀態
- 錯誤信息和截圖
- 改善建議

**改善建議分類**:
- 測試失敗修復（高優先級）
- 表單驗證改進（中優先級）
- 可訪問性改善（中優先級）
- 性能優化（低優先級）
- 測試覆蓋率（中優先級）

## 數據流

```
1. 用戶輸入 URL
   │
   ▼
2. PageAnalyzer 分析網頁
   │
   ▼
3. TestCaseGenerator 生成測試案例
   │
   ▼
4. TestExecutor 執行測試
   │
   ▼
5. ReportGenerator 生成報告
   │
   ▼
6. 輸出 HTML 報告和截圖
```

## 與 Cursor 的整合點

### 1. MCP 工具調用

在 Cursor 中，Playwright MCP 工具通過以下方式使用：

```javascript
// 在 Cursor 對話中
"請使用 playwright_navigate 工具導航到 https://example.com"
```

### 2. AI 能力利用

Cursor 的 AI 用於：
- 分析頁面結構
- 決定測試策略
- 生成測試案例
- 提供改善建議

### 3. 代碼執行

測試腳本在 Cursor 的執行環境中運行：
- Node.js 環境
- 訪問文件系統
- 調用 MCP 工具

## 擴展點

### 1. 添加新的測試類型

在 `TestCaseGenerator` 中添加新的生成邏輯：

```javascript
generateCustomTestCases(element) {
  // 自定義測試案例生成邏輯
}
```

### 2. 添加新的驗證條件

在 `TestExecutor` 的 `verifyCondition` 方法中添加：

```javascript
case 'custom_verification':
  // 自定義驗證邏輯
  break;
```

### 3. 自定義報告格式

修改 `ReportGenerator` 的 `buildReportHTML` 方法來自定義報告樣式。

### 4. 集成外部 AI 服務

在 `TestCaseGenerator` 中集成 OpenAI 或其他 AI 服務：

```javascript
async generateWithAI(pageStructure) {
  const prompt = this.buildPrompt(pageStructure);
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }]
  });
  return this.parseAIResponse(response);
}
```

## 技術棧

- **Node.js** - 運行環境
- **Playwright** - 瀏覽器自動化
- **MCP Protocol** - 工具調用協議
- **Cursor IDE** - 開發和執行環境

## 設計原則

1. **模組化**: 每個模組職責單一，易於維護
2. **可擴展**: 提供清晰的擴展點
3. **可測試**: 每個模組都可以獨立測試
4. **文檔完整**: 提供詳細的使用文檔

## 未來改進方向

1. **AI 增強**: 集成更強大的 AI 來生成測試案例
2. **並行執行**: 支持並行執行多個測試案例
3. **視覺回歸**: 添加視覺回歸測試功能
4. **性能測試**: 添加性能指標收集
5. **CI/CD 整合**: 支持在 CI/CD 流程中運行

