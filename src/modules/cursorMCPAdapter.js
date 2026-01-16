/**
 * Cursor MCP 適配器
 * 這個模組用於在 Cursor 環境中將 MCPClient 的方法調用映射到實際的 Playwright MCP 工具
 * 
 * 注意：這個適配器需要在 Cursor 環境中運行，因為它依賴 Cursor 的 MCP 協議
 */

/**
 * MCP 工具名稱映射
 * 將 MCPClient 的工具名稱映射到實際的 Playwright MCP 工具名稱
 */
const MCP_TOOL_MAP = {
  // 導航和頁面操作
  'mcp_playwright_init-browser': 'mcp_playwright_init-browser',
  'mcp_playwright_execute-code': 'mcp_playwright_execute-code',
  
  // 頁面信息獲取（通過 execute-code 實現）
  'playwright_get_title': 'mcp_playwright_execute-code',
  'playwright_get_url': 'mcp_playwright_execute-code',
  'playwright_get_visible_text': 'mcp_playwright_execute-code',
  'playwright_get_links': 'mcp_playwright_execute-code',
  'playwright_get_buttons': 'mcp_playwright_execute-code',
  'playwright_get_inputs': 'mcp_playwright_execute-code',
  'playwright_get_forms': 'mcp_playwright_execute-code',
  'playwright_get_images': 'mcp_playwright_execute-code',
  'playwright_get_headings': 'mcp_playwright_execute-code',
  
  // 元素操作（通過 execute-code 實現）
  'playwright_click': 'mcp_playwright_execute-code',
  'playwright_fill': 'mcp_playwright_execute-code',
  'playwright_clear': 'mcp_playwright_execute-code',
  'playwright_submit': 'mcp_playwright_execute-code',
  'playwright_get_input_value': 'mcp_playwright_execute-code',
  'playwright_is_visible': 'mcp_playwright_execute-code',
  'playwright_is_enabled': 'mcp_playwright_execute-code',
  'playwright_query_selector': 'mcp_playwright_execute-code',
  'playwright_query_selector_all': 'mcp_playwright_execute-code',
  'playwright_screenshot': 'mcp_playwright_execute-code',
  'playwright_evaluate': 'mcp_playwright_execute-code'
};

/**
 * 生成 execute-code 的 JavaScript 代碼
 */
function generateExecuteCode(toolName, params) {
  switch (toolName) {
    case 'playwright_get_title':
      return `async function run(page) { return await page.title(); }`;
    
    case 'playwright_get_url':
      return `async function run(page) { return page.url(); }`;
    
    case 'playwright_get_visible_text':
      return `async function run(page) { return await page.textContent('body'); }`;
    
    case 'playwright_get_links':
      return `async function run(page) {
        const links = await page.locator('a').all();
        return await Promise.all(links.map(async (link, idx) => ({
          index: idx,
          text: await link.textContent(),
          href: await link.getAttribute('href'),
          selector: 'a'
        })));
      }`;
    
    case 'playwright_get_buttons':
      return `async function run(page) {
        const buttons = await page.locator('button, input[type="button"], input[type="submit"]').all();
        return await Promise.all(buttons.map(async (btn, idx) => ({
          index: idx,
          text: await btn.textContent(),
          id: await btn.getAttribute('id'),
          selector: await btn.evaluate(el => {
            if (el.id) return '#' + el.id;
            if (el.className) return '.' + el.className.split(' ')[0];
            return el.tagName.toLowerCase();
          })
        })));
      }`;
    
    case 'playwright_get_inputs':
      return `async function run(page) {
        const inputs = await page.locator('input, textarea, select').all();
        return await Promise.all(inputs.map(async (input, idx) => ({
          index: idx,
          type: await input.getAttribute('type') || input.evaluate(el => el.tagName.toLowerCase()),
          placeholder: await input.getAttribute('placeholder'),
          id: await input.getAttribute('id'),
          required: await input.getAttribute('required') !== null,
          selector: await input.evaluate(el => {
            if (el.id) return '#' + el.id;
            if (el.name) return '[name="' + el.name + '"]';
            if (el.placeholder) return '[placeholder="' + el.placeholder + '"]';
            return el.tagName.toLowerCase();
          })
        })));
      }`;
    
    case 'playwright_get_forms':
      return `async function run(page) {
        const forms = await page.locator('form').all();
        return await Promise.all(forms.map(async (form, idx) => ({
          index: idx,
          action: await form.getAttribute('action'),
          method: await form.getAttribute('method') || 'get',
          selector: 'form',
          fields: await form.locator('input, textarea, select').count()
        })));
      }`;
    
    case 'playwright_get_images':
      return `async function run(page) {
        const images = await page.locator('img').all();
        return await Promise.all(images.map(async (img, idx) => ({
          index: idx,
          src: await img.getAttribute('src'),
          alt: await img.getAttribute('alt'),
          selector: 'img'
        })));
      }`;
    
    case 'playwright_get_headings':
      return `async function run(page) {
        const headings = await page.locator('h1, h2, h3, h4, h5, h6').all();
        return await Promise.all(headings.map(async (h, idx) => ({
          index: idx,
          text: await h.textContent(),
          level: await h.evaluate(el => parseInt(el.tagName.charAt(1))),
          selector: await h.evaluate(el => el.tagName.toLowerCase())
        })));
      }`;
    
    case 'playwright_click':
      return `async function run(page) {
        await page.locator('${params.selector.replace(/'/g, "\\'")}').click();
        return { status: 'clicked', selector: '${params.selector}' };
      }`;
    
    case 'playwright_fill':
      return `async function run(page) {
        await page.locator('${params.selector.replace(/'/g, "\\'")}').fill('${String(params.value).replace(/'/g, "\\'")}');
        return { status: 'filled', selector: '${params.selector}', value: '${String(params.value).replace(/'/g, "\\'")}' };
      }`;
    
    case 'playwright_clear':
      return `async function run(page) {
        await page.locator('${params.selector.replace(/'/g, "\\'")}').clear();
        return { status: 'cleared', selector: '${params.selector}' };
      }`;
    
    case 'playwright_submit':
      return `async function run(page) {
        await page.locator('${params.selector || 'form'}').submit();
        return { status: 'submitted', selector: '${params.selector || 'form'}' };
      }`;
    
    case 'playwright_get_input_value':
      return `async function run(page) {
        const value = await page.locator('${params.selector.replace(/'/g, "\\'")}').inputValue();
        return { value, selector: '${params.selector}' };
      }`;
    
    case 'playwright_is_visible':
      return `async function run(page) {
        const visible = await page.locator('${params.selector.replace(/'/g, "\\'")}').isVisible();
        return { visible, selector: '${params.selector}' };
      }`;
    
    case 'playwright_is_enabled':
      return `async function run(page) {
        const enabled = await page.locator('${params.selector.replace(/'/g, "\\'")}').isEnabled();
        return { enabled, selector: '${params.selector}' };
      }`;
    
    case 'playwright_screenshot':
      return `async function run(page) {
        const path = '${params.path || 'screenshots/screenshot.png'}';
        await page.screenshot({ path, fullPage: ${params.fullPage || false} });
        return { status: 'screenshot_saved', path };
      }`;
    
    default:
      if (params.code) {
        return params.code;
      }
      throw new Error(`未實現的工具: ${toolName}`);
  }
}

/**
 * 創建 Cursor MCP 適配器
 * 這個適配器用於在 Cursor 環境中將 MCPClient 的方法調用映射到實際的 Playwright MCP 工具
 * 
 * 注意：這個適配器需要在 Cursor 環境中運行，因為它依賴 Cursor 的 MCP 協議
 * 在實際使用中，應該通過 Cursor AI 對話來調用這些工具
 * 
 * @param {Function} mcpToolCaller - 實際調用 MCP 工具的函數
 * @returns {Function} 適配器函數
 */
export function createCursorMCPAdapter(mcpToolCaller) {
  /**
   * 適配器函數
   * @param {string} toolName - MCPClient 的工具名稱
   * @param {Object} params - 工具參數
   * @returns {Promise<any>} 工具執行結果
   */
  return async function adapter(toolName, params) {
    // 獲取實際的 MCP 工具名稱
    const actualToolName = MCP_TOOL_MAP[toolName] || toolName;
    
    // 如果是 execute-code 工具，需要生成代碼
    if (actualToolName === 'mcp_playwright_execute-code') {
      const code = generateExecuteCode(toolName, params);
      return await mcpToolCaller(actualToolName, { code });
    }
    
    // 否則直接調用
    return await mcpToolCaller(actualToolName, params);
  };
}

/**
 * 創建一個簡單的適配器，用於在 Cursor 環境中工作
 * 這個適配器會拋出錯誤，提示需要在 Cursor 環境中使用
 */
export function createSimpleAdapter() {
  return async function adapter(toolName, params) {
    throw new Error(
      `MCP 工具調用需要在 Cursor 環境中實現: ${toolName}\n` +
      `請通過以下方式使用：\n` +
      `1. 在 Cursor AI 對話中直接請求使用 AI 測試機器人\n` +
      `2. 使用命令行：npm start <URL>\n` +
      `3. 確保 Playwright MCP 已在 Cursor 中配置`
    );
  };
}


