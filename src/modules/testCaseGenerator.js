/**
 * AI 測試案例生成模組
 * 根據頁面結構生成正面、負面和異常值測試案例
 * 支持混合模式：規則生成 + AI 生成
 */

import { CursorAITrigger } from './cursorAITrigger.js';

export class TestCaseGenerator {
  constructor(aiTrigger = null, options = {}) {
    this.aiTrigger = aiTrigger || new CursorAITrigger();
    this.options = {
      useRules: true,      // 使用規則生成
      useAI: true,        // 使用 AI 生成
      mergeStrategy: 'combine', // 'combine' | 'ai-priority' | 'rules-priority'
      ...options
    };
  }

  /**
   * 生成測試案例（混合模式）
   * @param {Object} pageStructure - 頁面結構分析結果
   * @param {Object} userRequirements - 用戶要求
   * @returns {Promise<Array>} 測試案例陣列
   */
  async generateTestCases(pageStructure, userRequirements = {}) {
    console.log('🤖 開始生成測試案例（混合模式：規則 + AI）...');
    
    const ruleCases = [];
    const aiCases = [];
    
    // 1. 規則生成（並行執行）
    if (this.options.useRules) {
      console.log('\n📋 步驟 1: 規則生成測試案例...');
      ruleCases.push(...await this.generateWithRules(pageStructure));
      console.log(`✅ 規則生成完成：${ruleCases.length} 個測試案例`);
    }
    
    // 2. AI 生成（並行執行）
    if (this.options.useAI) {
      console.log('\n📋 步驟 2: AI 生成測試案例...');
      try {
        aiCases.push(...await this.generateWithAI(pageStructure, userRequirements));
        console.log(`✅ AI 生成完成：${aiCases.length} 個測試案例`);
      } catch (error) {
        console.warn(`⚠️  AI 生成失敗: ${error.message}`);
        console.log('   繼續使用規則生成的測試案例...');
      }
    }
    
    // 3. 合併和去重
    console.log('\n📋 步驟 3: 合併測試案例...');
    const mergedCases = this.mergeTestCases(ruleCases, aiCases);
    
    console.log(`✅ 測試案例生成完成！`);
    console.log(`   - 規則生成: ${ruleCases.length} 個`);
    console.log(`   - AI 生成: ${aiCases.length} 個`);
    console.log(`   - 合併後: ${mergedCases.length} 個（已去重）`);
    
    return mergedCases;
  }

  /**
   * 使用規則生成測試案例
   */
  async generateWithRules(pageStructure) {
    const testCases = [];
    
    // 為每個可測試元素生成測試案例
    for (const element of pageStructure.testableElements) {
      const cases = await this.generateCasesForElement(element, pageStructure);
      testCases.push(...cases);
    }
    
    // 為每個功能生成測試案例
    for (const func of pageStructure.functions) {
      const cases = await this.generateCasesForFunction(func, pageStructure);
      testCases.push(...cases);
    }
    
    return testCases;
  }

  /**
   * 使用 AI 生成測試案例
   */
  async generateWithAI(pageStructure, userRequirements) {
    return await this.aiTrigger.triggerAIGeneration(pageStructure, userRequirements);
  }

  /**
   * 合併測試案例並去重
   */
  mergeTestCases(ruleCases, aiCases) {
    const merged = [...ruleCases];
    const ruleIds = new Set(ruleCases.map(tc => this.normalizeId(tc.id)));
    
    // 添加 AI 生成的測試案例，避免重複
    for (const aiCase of aiCases) {
      const normalizedId = this.normalizeId(aiCase.id);
      
      // 檢查是否與規則生成的測試案例重複
      if (!ruleIds.has(normalizedId)) {
        // 檢查是否與已添加的 AI 測試案例重複
        const isDuplicate = merged.some(existing => 
          this.areTestCasesSimilar(existing, aiCase)
        );
        
        if (!isDuplicate) {
          merged.push(aiCase);
        }
      }
    }
    
    return merged;
  }

  /**
   * 標準化測試案例 ID
   */
  normalizeId(id) {
    return String(id).toLowerCase().replace(/[^a-z0-9_]/g, '_');
  }

  /**
   * 檢查兩個測試案例是否相似（去重）
   */
  areTestCasesSimilar(tc1, tc2) {
    // 檢查 ID
    if (this.normalizeId(tc1.id) === this.normalizeId(tc2.id)) {
      return true;
    }
    
    // 檢查描述相似度
    const desc1 = (tc1.description || '').toLowerCase();
    const desc2 = (tc2.description || '').toLowerCase();
    if (desc1 === desc2) {
      return true;
    }
    
    // 檢查元素和類型
    if (tc1.type === tc2.type && 
        tc1.element?.selector === tc2.element?.selector) {
      // 檢查步驟是否相似
      if (this.areStepsSimilar(tc1.steps, tc2.steps)) {
        return true;
      }
    }
    
    return false;
  }

  /**
   * 檢查步驟是否相似
   */
  areStepsSimilar(steps1, steps2) {
    if (!steps1 || !steps2 || steps1.length !== steps2.length) {
      return false;
    }
    
    for (let i = 0; i < steps1.length; i++) {
      const s1 = steps1[i];
      const s2 = steps2[i];
      
      if (s1.action !== s2.action || s1.target !== s2.target) {
        return false;
      }
    }
    
    return true;
  }

  /**
   * 為特定元素生成測試案例
   */
  async generateCasesForElement(element, pageStructure) {
    const cases = [];
    
    switch (element.type) {
      case 'input':
        cases.push(...this.generateInputTestCases(element));
        break;
      case 'button':
        cases.push(...this.generateButtonTestCases(element));
        break;
      case 'form':
        cases.push(...this.generateFormTestCases(element));
        break;
      case 'link':
        cases.push(...this.generateLinkTestCases(element));
        break;
    }
    
    return cases;
  }

  /**
   * 生成輸入框測試案例
   */
  generateInputTestCases(input) {
    const cases = [];
    const testId = `input_${input.selector.replace(/[^a-zA-Z0-9]/g, '_')}`;
    
    // 正面測試案例
    cases.push({
      id: `${testId}_positive_1`,
      type: 'positive',
      element: input,
      description: `驗證 ${input.selector} 輸入框可以接受有效輸入`,
      steps: [
        { action: 'navigate', target: 'page' },
        { action: 'fill', target: input.selector, value: this.getValidInputValue(input.inputType) },
        { action: 'verify', check: 'input_has_value' }
      ],
      expectedResult: '輸入框成功接收並顯示有效值'
    });
    
    // 負面測試案例
    cases.push({
      id: `${testId}_negative_1`,
      type: 'negative',
      element: input,
      description: `驗證 ${input.selector} 輸入框拒絕無效輸入`,
      steps: [
        { action: 'navigate', target: 'page' },
        { action: 'fill', target: input.selector, value: this.getInvalidInputValue(input.inputType) },
        { action: 'verify', check: 'validation_error_shown' }
      ],
      expectedResult: '顯示驗證錯誤訊息'
    });
    
    // 異常值測試案例
    cases.push({
      id: `${testId}_edge_1`,
      type: 'edge',
      element: input,
      description: `驗證 ${input.selector} 輸入框處理邊界值`,
      steps: [
        { action: 'navigate', target: 'page' },
        { action: 'fill', target: input.selector, value: this.getEdgeCaseValue(input.inputType) },
        { action: 'verify', check: 'edge_case_handled' }
      ],
      expectedResult: '正確處理邊界值情況'
    });
    
    // 必填欄位測試
    if (input.required) {
      cases.push({
        id: `${testId}_required_1`,
        type: 'negative',
        element: input,
        description: `驗證 ${input.selector} 必填欄位驗證`,
        steps: [
          { action: 'navigate', target: 'page' },
          { action: 'clear', target: input.selector },
          { action: 'submit', target: 'form' },
          { action: 'verify', check: 'required_error_shown' }
        ],
        expectedResult: '顯示必填欄位錯誤訊息'
      });
    }
    
    return cases;
  }

  /**
   * 生成按鈕測試案例
   */
  generateButtonTestCases(button) {
    const cases = [];
    const testId = `button_${button.selector.replace(/[^a-zA-Z0-9]/g, '_')}`;
    
    // 正面測試案例
    cases.push({
      id: `${testId}_positive_1`,
      type: 'positive',
      element: button,
      description: `驗證 ${button.text || button.selector} 按鈕可以正常點擊`,
      steps: [
        { action: 'navigate', target: 'page' },
        { action: 'click', target: button.selector },
        { action: 'verify', check: 'button_clicked_successfully' }
      ],
      expectedResult: '按鈕點擊後執行預期操作'
    });
    
    // 驗證按鈕狀態
    cases.push({
      id: `${testId}_state_1`,
      type: 'positive',
      element: button,
      description: `驗證 ${button.text || button.selector} 按鈕狀態`,
      steps: [
        { action: 'navigate', target: 'page' },
        { action: 'verify', check: 'button_is_visible', target: button.selector },
        { action: 'verify', check: 'button_is_enabled', target: button.selector }
      ],
      expectedResult: '按鈕可見且可用'
    });
    
    return cases;
  }

  /**
   * 生成表單測試案例
   */
  generateFormTestCases(form) {
    const cases = [];
    const testId = `form_${form.selector.replace(/[^a-zA-Z0-9]/g, '_')}`;
    
    // 正面測試案例 - 完整表單提交
    cases.push({
      id: `${testId}_positive_1`,
      type: 'positive',
      element: form,
      description: `驗證表單可以成功提交有效數據`,
      steps: [
        { action: 'navigate', target: 'page' },
        ...form.fields.map(field => ({
          action: 'fill',
          target: field.selector,
          value: this.getValidInputValue(field.type)
        })),
        { action: 'submit', target: form.selector },
        { action: 'verify', check: 'form_submitted_successfully' }
      ],
      expectedResult: '表單成功提交並顯示成功訊息'
    });
    
    // 負面測試案例 - 無效數據提交
    cases.push({
      id: `${testId}_negative_1`,
      type: 'negative',
      element: form,
      description: `驗證表單拒絕無效數據`,
      steps: [
        { action: 'navigate', target: 'page' },
        ...form.fields.map(field => ({
          action: 'fill',
          target: field.selector,
          value: this.getInvalidInputValue(field.type)
        })),
        { action: 'submit', target: form.selector },
        { action: 'verify', check: 'validation_errors_shown' }
      ],
      expectedResult: '顯示驗證錯誤並阻止提交'
    });
    
    return cases;
  }

  /**
   * 生成連結測試案例
   */
  generateLinkTestCases(link) {
    const cases = [];
    const testId = `link_${link.selector.replace(/[^a-zA-Z0-9]/g, '_')}`;
    
    // 正面測試案例
    cases.push({
      id: `${testId}_positive_1`,
      type: 'positive',
      element: link,
      description: `驗證連結 ${link.text || link.href} 可以正常點擊`,
      steps: [
        { action: 'navigate', target: 'page' },
        { action: 'click', target: link.selector },
        { action: 'verify', check: 'navigation_successful', expectedUrl: link.href }
      ],
      expectedResult: '成功導航到目標頁面'
    });
    
    return cases;
  }

  /**
   * 為功能生成測試案例
   */
  async generateCasesForFunction(func, pageStructure) {
    const cases = [];
    
    switch (func.type) {
      case 'form_submission':
        // 已在 generateFormTestCases 中處理
        break;
      case 'navigation':
        // 已在 generateLinkTestCases 中處理
        break;
      case 'interaction':
        // 已在 generateButtonTestCases 中處理
        break;
    }
    
    return cases;
  }

  /**
   * 根據輸入類型獲取有效值
   */
  getValidInputValue(inputType) {
    const validValues = {
      'email': 'test@example.com',
      'text': 'Valid Text Input',
      'password': 'SecurePass123!',
      'number': '123',
      'tel': '0912345678',
      'url': 'https://example.com',
      'date': '2024-01-01',
      'time': '12:00'
    };
    return validValues[inputType] || 'Valid Input';
  }

  /**
   * 根據輸入類型獲取無效值
   */
  getInvalidInputValue(inputType) {
    const invalidValues = {
      'email': 'invalid-email',
      'text': '',
      'password': '123',
      'number': 'abc',
      'tel': 'invalid',
      'url': 'not-a-url',
      'date': 'invalid-date',
      'time': '25:00'
    };
    return invalidValues[inputType] || '';
  }

  /**
   * 根據輸入類型獲取邊界值
   */
  getEdgeCaseValue(inputType) {
    const edgeValues = {
      'text': 'A'.repeat(1000), // 超長文本
      'number': '999999999999',
      'email': 'a'.repeat(50) + '@example.com',
      'password': 'A',
      'date': '1900-01-01',
      'time': '00:00'
    };
    return edgeValues[inputType] || '';
  }
}

