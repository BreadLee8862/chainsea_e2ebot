/**
 * 配置文件範例
 * 複製此文件為 config.js 並根據需要修改
 */

export default {
  // 測試配置
  test: {
    // 默認超時時間（毫秒）
    timeout: 30000,
    // 等待頁面加載的時間（毫秒）
    waitForLoadTimeout: 5000,
    // 截圖配置
    screenshot: {
      enabled: true,
      directory: 'screenshots',
      format: 'png'
    }
  },
  
  // 報告配置
  report: {
    // 報告輸出目錄
    outputDir: 'reports',
    // 報告格式
    format: 'html',
    // 是否包含截圖
    includeScreenshots: true
  },
  
  // AI 配置（如果使用外部 AI 服務）
  ai: {
    // OpenAI API 配置（可選）
    // openai: {
    //   apiKey: process.env.OPENAI_API_KEY,
    //   model: 'gpt-4'
    // }
  },
  
  // Playwright 配置
  playwright: {
    // 瀏覽器類型
    browser: 'chromium',
    // 視窗大小
    viewport: {
      width: 1920,
      height: 1080
    },
    // 是否使用無頭模式
    headless: true,
    // 瀏覽器啟動參數
    args: [
      '--disable-notifications',      // 禁用系統通知
      '--disable-web-notifications'   // 禁用 Web 通知
    ]
  },
  
  // 通知處理配置
  notifications: {
    // 是否阻止通知（推薦在測試中啟用）
    blockNotifications: true,
    // 是否記錄通知事件
    logNotifications: true,
    // 模擬的權限狀態: 'granted', 'denied', 'default'
    mockPermission: 'denied',
    // 是否在測試報告中包含通知信息
    includeInReport: true
  }
};

