/**
 * Playwright MCP 客戶端適配器
 * 這個模組提供一個統一的接口來使用 Playwright MCP 工具
 * 
 * 注意：在 Cursor 中，MCP 工具會自動可用
 * 這個類提供了一個包裝器來簡化使用
 */

export class MCPClient {
  constructor() {
    // 在 Cursor 環境中，MCP 工具會通過全局對象提供
    // 這裡我們假設可以通過某種方式訪問這些工具
    this.tools = null;
  }

  /**
   * 初始化 MCP 客戶端
   * 在實際使用中，這會連接到 Playwright MCP 服務器
   */
  async initialize() {
    console.log('🔌 初始化 Playwright MCP 客戶端...');
    // 在 Cursor 中，MCP 工具會自動可用
    // 這裡可以添加連接邏輯
    console.log('✅ MCP 客戶端已就緒');
  }

  /**
   * 導航到指定 URL
   */
  async navigate(url) {
    // 在實際實現中，這會調用 Playwright MCP 的 navigate 工具
    // 例如：await mcp.callTool('playwright_navigate', { url })
    console.log(`🌐 導航到: ${url}`);
    // 這裡應該調用實際的 MCP 工具
    // 由於我們在 Cursor 環境中，這些工具會自動可用
  }

  /**
   * 等待頁面加載狀態
   */
  async waitForLoadState(state = 'networkidle') {
    console.log(`⏳ 等待頁面加載狀態: ${state}`);
    // 調用 MCP 工具等待頁面加載
  }

  /**
   * 獲取頁面標題
   */
  async getTitle() {
    // 調用 MCP 工具獲取標題
    return await this._callMCPTool('playwright_get_title', {});
  }

  /**
   * 獲取當前 URL
   */
  async getUrl() {
    return await this._callMCPTool('playwright_get_url', {});
  }

  /**
   * 獲取可見文本
   */
  async getVisibleText() {
    return await this._callMCPTool('playwright_get_visible_text', {});
  }

  /**
   * 獲取所有連結
   */
  async getAllLinks() {
    return await this._callMCPTool('playwright_get_links', {});
  }

  /**
   * 獲取所有按鈕
   */
  async getAllButtons() {
    return await this._callMCPTool('playwright_get_buttons', {});
  }

  /**
   * 獲取所有輸入框
   */
  async getAllInputs() {
    return await this._callMCPTool('playwright_get_inputs', {});
  }

  /**
   * 獲取所有表單
   */
  async getAllForms() {
    return await this._callMCPTool('playwright_get_forms', {});
  }

  /**
   * 獲取所有圖片
   */
  async getAllImages() {
    return await this._callMCPTool('playwright_get_images', {});
  }

  /**
   * 獲取所有標題
   */
  async getAllHeadings() {
    return await this._callMCPTool('playwright_get_headings', {});
  }

  /**
   * 點擊元素
   */
  async click(selector) {
    return await this._callMCPTool('playwright_click', { selector });
  }

  /**
   * 填寫輸入框
   */
  async fill(selector, value) {
    return await this._callMCPTool('playwright_fill', { selector, value });
  }

  /**
   * 清空輸入框
   */
  async clear(selector) {
    return await this._callMCPTool('playwright_clear', { selector });
  }

  /**
   * 提交表單
   */
  async submit(selector) {
    return await this._callMCPTool('playwright_submit', { selector });
  }

  /**
   * 獲取輸入框值
   */
  async getInputValue(selector) {
    return await this._callMCPTool('playwright_get_input_value', { selector });
  }

  /**
   * 檢查元素是否可見
   */
  async isVisible(selector) {
    return await this._callMCPTool('playwright_is_visible', { selector });
  }

  /**
   * 檢查元素是否可用
   */
  async isEnabled(selector) {
    return await this._callMCPTool('playwright_is_enabled', { selector });
  }

  /**
   * 查詢選擇器
   */
  async querySelector(selector) {
    return await this._callMCPTool('playwright_query_selector', { selector });
  }

  /**
   * 查詢所有匹配的選擇器
   */
  async querySelectorAll(selector) {
    return await this._callMCPTool('playwright_query_selector_all', { selector });
  }

  /**
   * 截圖
   */
  async screenshot(options = {}) {
    return await this._callMCPTool('playwright_screenshot', options);
  }

  /**
   * 等待指定時間
   */
  async waitForTimeout(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * 獲取元素信息（文本、類型、屬性等）
   * @param {string} selector - 元素選擇器
   * @returns {Promise<Object>} 元素信息
   * 
   * 注意：在實際的 Cursor 環境中，這個方法會通過 Playwright MCP 工具獲取元素信息
   * 如果無法獲取，會返回基本信息
   */
  async getElementInfo(selector) {
    try {
      // 嘗試獲取元素文本
      let text = '';
      let tagName = '';
      let attributes = {};
      
      try {
        // 嘗試通過 MCP 工具獲取元素信息
        // 在 Cursor 環境中，可以通過 execute-code 工具執行 JavaScript 來獲取元素信息
        const elementInfo = await this._callMCPTool('playwright_evaluate', {
          code: `
            (() => {
              try {
                const el = document.querySelector('${selector.replace(/'/g, "\\'")}');
                if (!el) return null;
                return {
                  text: el.textContent?.trim() || el.innerText?.trim() || el.value || '',
                  tagName: el.tagName?.toLowerCase() || '',
                  type: el.type || '',
                  href: el.href || '',
                  id: el.id || '',
                  className: el.className || '',
                  ariaLabel: el.getAttribute('aria-label') || '',
                  title: el.getAttribute('title') || ''
                };
              } catch (e) {
                return null;
              }
            })()
          `
        });
        
        if (elementInfo) {
          text = elementInfo.text || '';
          tagName = elementInfo.tagName || '';
          attributes = {
            type: elementInfo.type,
            href: elementInfo.href,
            id: elementInfo.id,
            className: elementInfo.className,
            ariaLabel: elementInfo.ariaLabel,
            title: elementInfo.title
          };
        }
      } catch (e) {
        // 如果獲取失敗，嘗試從選擇器推斷類型
        console.warn(`無法獲取元素信息，使用推斷值: ${e.message}`);
        
        // 從選擇器推斷元素類型
        if (selector.includes('button') || selector.includes('btn')) {
          tagName = 'button';
        } else if (selector.includes('a[href') || selector.includes('link')) {
          tagName = 'a';
        } else if (selector.includes('input')) {
          tagName = 'input';
        }
      }
      
      // 確定元素類型
      let elementType = tagName || 'unknown';
      if (tagName === 'a') elementType = 'link';
      else if (tagName === 'button' || attributes.type === 'button' || attributes.type === 'submit') elementType = 'button';
      else if (tagName === 'input') elementType = 'input';
      
      return {
        text: text || '',
        type: elementType,
        tagName: tagName,
        selector: selector,
        attributes: attributes
      };
    } catch (error) {
      // 如果所有方法都失敗，返回基本信息
      return {
        text: '',
        type: 'unknown',
        tagName: '',
        selector: selector,
        attributes: {},
        error: error.message
      };
    }
  }

  /**
   * 調用 MCP 工具的內部方法
   * 在 Cursor 環境中，這會通過 MCP 協議調用工具
   */
  async _callMCPTool(toolName, params) {
    // 在實際實現中，這會調用 Cursor 的 MCP 工具
    // 由於我們在 Cursor 環境中，這些工具會自動可用
    // 這裡我們返回一個模擬實現，實際使用時會被替換
    
    // 注意：在實際的 Cursor 環境中，您需要通過適當的方式調用 MCP 工具
    // 這可能涉及使用 Cursor 提供的 API 或直接使用 MCP 協議
    
    throw new Error(`MCP 工具調用需要在 Cursor 環境中實現: ${toolName}`);
  }
}

