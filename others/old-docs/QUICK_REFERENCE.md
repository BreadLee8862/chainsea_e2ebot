# ⚡ 快速參考卡片

## 🚀 最常用的 3 種方法

### 1️⃣ 最簡單（推薦）
```bash
npm start https://example.com
```

### 2️⃣ 帶要求
```bash
npm start https://example.com "重點測試表單驗證和安全性"
```

### 3️⃣ 使用參數
```bash
npm start --url https://example.com --requirements "測試登入功能"
```

---

## 📋 所有命令格式

### 基本格式
```bash
npm start <URL> [要求]
```

### 參數格式
```bash
npm start --url <URL> --requirements "要求"
npm start -u <URL> -r "要求"
```

### Node.js 直接執行
```bash
node src/index.js <URL> [要求]
node src/index.js --url <URL> --requirements "要求"
```

---

## 🎯 常見使用場景

### 測試登入頁面
```bash
npm start https://example.com/login "測試登入功能"
```

### 測試表單
```bash
npm start https://example.com/contact "測試表單驗證"
```

### 測試本地服務器
```bash
npm start http://localhost:3000 "測試本地應用"
```

### 測試安全性
```bash
npm start https://example.com "重點測試安全性，包括 SQL 注入、XSS"
```

---

## 📊 輸出位置

- **測試報告**: `reports/test-report-*.html`
- **截圖**: `screenshots/`
- **臨時文件**: `temp/` (自動清理)

---

## ⚙️ 配置選項

### 環境變量
```bash
export AI_GENERATION_TIMEOUT=300000  # AI 超時時間（毫秒）
export USE_AI=true                    # 使用 AI 生成
export USE_RULES=true                 # 使用規則生成
```

### 程序化使用
```javascript
import { AITestRobot } from './src/index.js';

const robot = new AITestRobot({
  generatorOptions: {
    useRules: true,
    useAI: true
  }
});

await robot.run('https://example.com', {
  requirements: '測試要求'
});
```

---

## 🐛 快速故障排除

| 問題 | 解決方案 |
|------|---------|
| MCP 工具無法使用 | 檢查 Cursor MCP 設定，重啟 Cursor |
| AI 生成超時 | 確認 Cursor 運行中，或等待程序自動繼續 |
| 測試執行失敗 | 檢查網頁可訪問性，查看截圖 |
| 報告未生成 | 檢查 `reports/` 目錄權限 |

---

## 📚 完整文檔

- **完整使用指南**: `COMPLETE_USAGE_GUIDE.md`
- **詳細使用說明**: `USAGE_GUIDE.md`
- **專案說明**: `README.md`
- **Cursor 整合**: `CURSOR_INTEGRATION.md`

---

**開始使用**: `npm start https://example.com` 🚀

