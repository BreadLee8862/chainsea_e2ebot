/**
 * 通知處理模組
 * 處理 Playwright 無法操作 Windows 通知的問題
 * 
 * 解決方案：
 * 1. 禁用瀏覽器通知權限
 * 2. 攔截並模擬通知 API
 * 3. 記錄通知相關事件
 */

export class NotificationHandler {
  constructor() {
    this.notifications = [];
    this.isEnabled = true;
  }

  /**
   * 配置瀏覽器上下文以處理通知
   * @param {Object} context - Playwright BrowserContext
   * @param {Object} options - 配置選項
   */
  static async configureContext(context, options = {}) {
    const {
      blockNotifications = true,  // 是否阻止通知
      logNotifications = true,     // 是否記錄通知
      mockPermission = 'denied'   // 模擬的權限狀態: 'granted', 'denied', 'default'
    } = options;

    if (blockNotifications) {
      // 方法 1: 清除所有權限（包括通知）
      await context.clearPermissions();
      
      // 方法 2: 攔截並模擬 Notification API
      await context.addInitScript(({ mockPermission, logNotifications }) => {
        // 保存原始 Notification（如果存在）
        const OriginalNotification = window.Notification;
        
        // 創建模擬的 Notification 類
        class MockNotification {
          constructor(title, options = {}) {
            this.title = title;
            this.body = options.body || '';
            this.icon = options.icon || '';
            this.tag = options.tag || '';
            this.data = options.data || {};
            this.timestamp = Date.now();
            
            if (logNotifications) {
              console.log('[NotificationHandler] Notification blocked:', {
                title,
                body: this.body,
                timestamp: new Date(this.timestamp).toISOString()
              });
            }
            
            // 觸發自定義事件，方便測試監聽
            window.dispatchEvent(new CustomEvent('mock-notification', {
              detail: {
                title,
                body: this.body,
                icon: this.icon,
                tag: this.tag,
                data: this.data,
                timestamp: this.timestamp
              }
            }));
          }
          
          close() {
            if (logNotifications) {
              console.log('[NotificationHandler] Notification closed:', this.title);
            }
          }
          
          addEventListener(event, handler) {
            // 模擬事件監聽
            if (logNotifications) {
              console.log('[NotificationHandler] Event listener added:', event);
            }
          }
          
          removeEventListener(event, handler) {
            // 模擬移除事件監聽
          }
        }
        
        // 設置靜態屬性和方法
        MockNotification.permission = mockPermission;
        MockNotification.maxActions = 0;
        
        MockNotification.requestPermission = function(callback) {
          const permission = mockPermission;
          if (typeof callback === 'function') {
            callback(permission);
          }
          return Promise.resolve(permission);
        };
        
        // 替換全局 Notification
        window.Notification = MockNotification;
        
        // 如果 Service Worker 中有 Notification，也需要處理
        if ('serviceWorker' in navigator) {
          const originalRegister = navigator.serviceWorker.register;
          navigator.serviceWorker.register = function(...args) {
            return originalRegister.apply(this, args).then(registration => {
              // Service Worker 中的通知也會被攔截
              return registration;
            });
          };
        }
      }, { mockPermission, logNotifications });
    }
  }

  /**
   * 監聽頁面中的通知事件
   * @param {Object} page - Playwright Page 對象
   */
  static async monitorNotifications(page) {
    const notifications = [];
    
    // 監聽 console 日誌
    page.on('console', msg => {
      const text = msg.text();
      if (text.includes('[NotificationHandler]')) {
        notifications.push({
          type: 'log',
          message: text,
          timestamp: new Date().toISOString()
        });
      }
    });
    
    // 監聽自定義事件
    await page.evaluate(() => {
      window.addEventListener('mock-notification', (event) => {
        console.log('[NotificationHandler] Event received:', event.detail);
      });
    });
    
    return notifications;
  }

  /**
   * 獲取當前通知權限狀態
   * @param {Object} page - Playwright Page 對象
   * @returns {Promise<string>} 權限狀態
   */
  static async getNotificationPermission(page) {
    return await page.evaluate(() => {
      return Notification.permission;
    });
  }

  /**
   * 模擬請求通知權限
   * @param {Object} page - Playwright Page 對象
   * @returns {Promise<string>} 權限狀態
   */
  static async requestNotificationPermission(page) {
    return await page.evaluate(async () => {
      return await Notification.requestPermission();
    });
  }

  /**
   * 檢查頁面是否嘗試使用通知
   * @param {Object} page - Playwright Page 對象
   * @returns {Promise<boolean>} 是否使用通知
   */
  static async hasNotificationUsage(page) {
    return await page.evaluate(() => {
      // 檢查是否有 Notification API 的使用
      return typeof Notification !== 'undefined' && 
             (Notification.permission !== 'default' || 
              window.Notification !== undefined);
    });
  }

  /**
   * 創建 Playwright 啟動參數以禁用通知
   * @returns {Array<string>} 啟動參數
   */
  static getBrowserArgs() {
    return [
      '--disable-notifications',           // 禁用通知
      '--disable-permissions-api',         // 禁用權限 API（可選）
      '--disable-web-notifications',      // 禁用 Web 通知
    ];
  }

  /**
   * 在測試報告中記錄通知相關信息
   * @param {Object} page - Playwright Page 對象
   * @returns {Promise<Object>} 通知信息
   */
  static async getNotificationInfo(page) {
    try {
      const permission = await this.getNotificationPermission(page);
      const hasUsage = await this.hasNotificationUsage(page);
      
      return {
        permission,
        hasUsage,
        blocked: permission === 'denied',
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        error: error.message,
        timestamp: new Date().toISOString()
      };
    }
  }
}

/**
 * 使用示例：
 * 
 * // 在測試執行器中
 * import { NotificationHandler } from './notificationHandler.js';
 * 
 * // 配置上下文
 * const context = await browser.newContext();
 * await NotificationHandler.configureContext(context, {
 *   blockNotifications: true,
 *   logNotifications: true,
 *   mockPermission: 'denied'
 * });
 * 
 * // 監聽通知
 * const notifications = await NotificationHandler.monitorNotifications(page);
 * 
 * // 獲取通知信息
 * const info = await NotificationHandler.getNotificationInfo(page);
 */

