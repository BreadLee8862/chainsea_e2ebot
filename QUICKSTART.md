# ⚡ 快速開始指南

## 5 分鐘快速上手

### 步驟 1: 安裝依賴 (1 分鐘)

```bash
# 安裝 Node.js 依賴
npm install

# 安裝 Playwright 瀏覽器
npx playwright install
```

### 步驟 2: 配置 Cursor MCP (2 分鐘)

1. 打開 Cursor IDE
2. 進入設定 (Settings)
3. 找到 MCP Servers 設定
4. 添加以下配置：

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

5. 重啟 Cursor

### 步驟 3: 執行第一個測試 (2 分鐘)

#### 方法 A: 在 Cursor 對話中使用

在 Cursor 的對話框中輸入：

```
請使用 AI 測試機器人測試 https://example.com
```

#### 方法 B: 使用命令行

```bash
npm start https://example.com
```

### 步驟 4: 查看結果

測試完成後：
- 📊 報告位置: `reports/test-report-*.html`
- 📸 截圖位置: `screenshots/`

## 🎯 測試範例

### 範例 1: 測試登入頁面

```
請測試這個登入頁面：
https://example.com/login

請生成包括以下測試：
- 正確的用戶名和密碼
- 錯誤的用戶名
- 空的密碼欄位
```

### 範例 2: 完整測試

```
請對 https://example.com 執行完整的 AI 自動化測試：
1. 分析網頁結構
2. 生成測試案例
3. 執行測試
4. 生成報告
```

## ✅ 檢查清單

- [ ] Node.js 已安裝 (v18+)
- [ ] 已執行 `npm install`
- [ ] 已執行 `npx playwright install`
- [ ] Cursor MCP 已配置
- [ ] Cursor 已重啟
- [ ] 可以訪問目標網頁

## 🆘 遇到問題？

### 問題: MCP 工具無法使用

**解決方案:**
1. 確認 Playwright MCP 已安裝: `npm list -g @playwright/mcp`
2. 檢查 Cursor MCP 設定
3. 重啟 Cursor

### 問題: 測試執行失敗

**解決方案:**
1. 檢查目標 URL 是否可訪問
2. 查看錯誤日誌
3. 確認網絡連接正常

### 問題: 報告未生成

**解決方案:**
1. 檢查 `reports/` 目錄權限
2. 確認有足夠的磁盤空間
3. 查看控制台錯誤訊息

## 📚 下一步

- 閱讀 [README.md](README.md) 了解詳細功能
- 查看 [USAGE.md](USAGE.md) 學習進階用法
- 閱讀 [CURSOR_INTEGRATION.md](CURSOR_INTEGRATION.md) 了解 Cursor 整合

---

**準備好了嗎？開始您的第一個測試吧！** 🚀

