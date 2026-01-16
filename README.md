# 🤖 AI 自動化測試機器人

基於 Cursor 和 Playwright MCP 的智能自動化測試工具，能夠自動分析網頁、生成測試案例、執行測試並生成詳細報告。

## 📑 目錄

- [快速開始](#快速開始)
  - [安裝步驟](#安裝步驟)
  - [配置 Cursor MCP](#配置-cursor-mcp)
- [使用方法](#使用方法)
  - [✨ 推薦：Cursor Chat 使用](#推薦cursor-chat-使用)
  - [命令行使用](#命令行使用)
- [功能特點](#功能特點)
- [專案結構](#專案結構)
- [輸出結果](#輸出結果)
- [常見問題](#常見問題)
- [進階文檔](#進階文檔)

---

## 🚀 快速開始

### 安裝步驟

1. **安裝 Node.js 依賴**
   ```bash
   npm install
   ```

2. **安裝 Playwright 瀏覽器**
   ```bash
   npx playwright install
   ```

### 配置 Cursor MCP

在 Cursor 的 MCP 設定中（通常在 `Settings > MCP Servers`），添加以下配置：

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

**重要**：配置完成後請**重啟 Cursor**，讓 Playwright MCP 工具生效。

---

## 📖 使用方法

### ✨ 推薦：Cursor Chat 使用

**這是最簡單、最推薦的使用方式！**

在 Cursor 的對話框中，直接告訴 AI：

```
請使用 AI 測試機器人測試 https://example.com
```

或者更詳細的要求：

```
請使用 AI 測試機器人測試 https://example.com/login

重點測試：
- 登入功能
- 表單驗證
- 錯誤處理
- 安全性（SQL 注入、XSS）
```

**AI 會自動：**
- ✅ 使用 Playwright MCP 工具瀏覽網頁
- ✅ 分析頁面結構並生成測試案例
- ✅ 執行所有測試案例
- ✅ 生成測試報告和測試案例記錄

**更多 Cursor Chat 使用範例：**

```
# 基本測試
請測試 https://example.com

# 指定測試重點
請測試 https://example.com/contact，重點測試表單驗證和必填欄位

# 完整測試流程
請執行完整的 AI 測試流程來測試 https://example.com：
1. 分析網頁結構
2. 生成測試案例（正面、負面、異常值）
3. 執行所有測試
4. 生成詳細報告
```

### 命令行使用

如果您想使用命令行執行：

```bash
# 基本用法
npm start https://example.com

# 帶測試要求
npm start https://example.com "重點測試表單驗證和安全性"

# 使用參數格式
npm start --url https://example.com --requirements "測試登入功能"
```

---

## ✨ 功能特點

1. **智能網頁分析** - 自動瀏覽網頁並抓取所有可測試元素
2. **混合模式測試案例生成** - 規則生成 + AI 生成，確保全面覆蓋
3. **用戶行為模擬** - 真實模擬用戶操作執行測試
4. **詳細測試報告** - 生成 Markdown 報告並提供改善建議
5. **完全自動化** - 只需提供 URL 和要求，一鍵完成所有測試

---

## 📁 專案結構

```
.
├── src/                    # 源代碼
│   ├── index.js           # 主程序入口
│   └── modules/           # 功能模組
├── reports/                # 測試報告輸出目錄
├── screenshots/            # 測試截圖目錄
├── docs/                   # 詳細文檔
└── others/                # 歷史文件（不影響功能）
```

---

## 📊 輸出結果

執行測試後會自動生成：

1. **測試報告** - `reports/YYYYMMDD_e2eqa_HHMM.md`
   - 測試摘要（總數、通過、失敗、通過率）
   - 詳細的測試案例執行結果
   - 改善建議

2. **測試案例記錄** - `reports/YYYYMMDD_HHMM_testcases.md`
   - 所有生成的測試案例詳細信息
   - 執行狀態

3. **測試截圖** - `screenshots/`
   - 每個測試案例的執行截圖

---

## ❓ 常見問題

### Q: MCP 工具無法使用？

**A:** 
1. 確認 Playwright MCP 已在 Cursor 中配置
2. 檢查 Cursor 設定中的 MCP Servers 狀態
3. 重啟 Cursor IDE

### Q: 測試執行失敗？

**A:**
1. 檢查目標網頁是否可訪問
2. 確認網絡連接正常
3. 查看錯誤日誌獲取詳細信息

### Q: 報告未生成？

**A:**
1. 確認 `reports/` 目錄有寫入權限
2. 檢查是否有足夠的磁盤空間

---

## 📚 進階文檔

如需了解更多詳細資訊，請參考：

- 📖 [完整使用指南](USAGE_GUIDE.md) - 詳細的使用說明和範例
- ⚡ [快速開始指南](QUICKSTART.md) - 5 分鐘快速上手
- 🎯 [快速生成測試案例](QUICK_GENERATE_TESTCASES.md) - 測試案例生成指南
- 🔗 [Cursor 整合指南](CURSOR_INTEGRATION.md) - Cursor 整合詳細說明
- 🏗️ [系統架構說明](ARCHITECTURE.md) - 技術架構和模組說明

---

## 📄 授權

MIT License

---

**💡 提示**：這個工具專為 Cursor IDE 設計，充分利用 Cursor 的 AI 能力和 MCP 系統來實現智能自動化測試。建議優先使用 Cursor Chat 方式來執行測試！
