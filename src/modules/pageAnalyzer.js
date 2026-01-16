/**
 * 網頁內容抓取與分析模組
 * 使用 Playwright MCP 來瀏覽網頁並抓取所有內容
 */

export class PageAnalyzer {
  constructor(mcpClient) {
    this.mcpClient = mcpClient;
    this.pageStructure = null;
  }

  /**
   * 導航到目標網頁並抓取內容
   * @param {string} url - 要測試的網頁URL
   * @returns {Promise<Object>} 頁面結構和內容
   */
  async analyzePage(url) {
    console.log(`🔍 開始分析網頁: ${url}`);
    
    try {
      // 1. 導航到目標網頁
      await this.mcpClient.navigate(url);
      
      // 2. 等待頁面加載完成
      await this.mcpClient.waitForLoadState('networkidle');
      
      // 3. 抓取頁面結構
      const pageStructure = await this.extractPageStructure();
      
      // 4. 識別可測試元素
      const testableElements = await this.identifyTestableElements();
      
      // 5. 分析頁面功能
      const pageFunctions = await this.analyzePageFunctions();
      
      this.pageStructure = {
        url,
        structure: pageStructure,
        testableElements,
        functions: pageFunctions,
        timestamp: new Date().toISOString()
      };
      
      console.log(`✅ 頁面分析完成，發現 ${testableElements.length} 個可測試元素`);
      return this.pageStructure;
      
    } catch (error) {
      console.error(`❌ 頁面分析失敗: ${error.message}`);
      throw error;
    }
  }

  /**
   * 提取頁面結構
   */
  async extractPageStructure() {
    const structure = {
      title: await this.mcpClient.getTitle(),
      url: await this.mcpClient.getUrl(),
      visibleText: await this.mcpClient.getVisibleText(),
      links: await this.mcpClient.getAllLinks(),
      buttons: await this.mcpClient.getAllButtons(),
      inputs: await this.mcpClient.getAllInputs(),
      forms: await this.mcpClient.getAllForms(),
      images: await this.mcpClient.getAllImages(),
      headings: await this.mcpClient.getAllHeadings()
    };
    
    return structure;
  }

  /**
   * 識別可測試的元素
   */
  async identifyTestableElements() {
    const elements = [];
    
    // 識別按鈕
    const buttons = await this.mcpClient.getAllButtons();
    buttons.forEach((button, index) => {
      elements.push({
        type: 'button',
        selector: button.selector,
        text: button.text,
        id: button.id,
        testable: true
      });
    });
    
    // 識別輸入框
    const inputs = await this.mcpClient.getAllInputs();
    inputs.forEach((input, index) => {
      elements.push({
        type: 'input',
        selector: input.selector,
        inputType: input.type,
        placeholder: input.placeholder,
        required: input.required,
        testable: true
      });
    });
    
    // 識別表單
    const forms = await this.mcpClient.getAllForms();
    forms.forEach((form, index) => {
      elements.push({
        type: 'form',
        selector: form.selector,
        action: form.action,
        method: form.method,
        fields: form.fields,
        testable: true
      });
    });
    
    // 識別連結
    const links = await this.mcpClient.getAllLinks();
    links.forEach((link, index) => {
      elements.push({
        type: 'link',
        selector: link.selector,
        href: link.href,
        text: link.text,
        testable: true
      });
    });
    
    return elements;
  }

  /**
   * 分析頁面功能
   */
  async analyzePageFunctions() {
    const functions = [];
    const structure = await this.extractPageStructure();
    
    // 分析表單提交功能
    if (structure.forms && structure.forms.length > 0) {
      functions.push({
        type: 'form_submission',
        description: '表單提交功能',
        priority: 'high'
      });
    }
    
    // 分析導航功能
    if (structure.links && structure.links.length > 0) {
      functions.push({
        type: 'navigation',
        description: '頁面導航功能',
        priority: 'medium'
      });
    }
    
    // 分析互動功能
    if (structure.buttons && structure.buttons.length > 0) {
      functions.push({
        type: 'interaction',
        description: '按鈕互動功能',
        priority: 'high'
      });
    }
    
    return functions;
  }

  /**
   * 獲取分析結果
   */
  getAnalysisResult() {
    return this.pageStructure;
  }
}

