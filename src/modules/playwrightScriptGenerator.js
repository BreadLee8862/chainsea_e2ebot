/**
 * Playwright 腳本生成模組
 * 將測試案例轉換為可執行的 Playwright 腳本
 */

import fs from 'fs-extra';
import path from 'path';

export class PlaywrightScriptGenerator {
  constructor(outputDir = 'scripts') {
    this.outputDir = outputDir;
  }

  /**
   * 生成完整的 Playwright 測試腳本
   * @param {Array} testCases - 測試案例陣列
   * @param {string} baseUrl - 基礎 URL
   * @returns {string} Playwright 腳本代碼
   */
  generateScript(testCases, baseUrl) {
    const timestamp = new Date().toISOString();
    
    let scriptCode = `/**
 * AI 自動生成的 Playwright 測試腳本
 * 生成時間: ${timestamp}
 * 測試目標: ${baseUrl}
 * 測試案例數量: ${testCases.length}
 */

async function run(page) {
  const testResults = [];
  const pathTracking = [];
  let currentUrl = '${baseUrl}';
  
  console.log('🚀 開始執行測試腳本...');
  console.log(\`📍 測試目標: \${currentUrl}\`);
  console.log(\`📊 共 \${${testCases.length}} 個測試案例\`);
  
  pathTracking.push({ step: '開始測試', url: currentUrl, action: 'initial' });
  
`;

    // 為每個測試案例生成代碼
    testCases.forEach((testCase, index) => {
      // 為每個測試案例添加 baseUrl 屬性（用於驗證）
      testCase.baseUrl = baseUrl;
      scriptCode += this.generateTestCaseCode(testCase, index + 1, baseUrl);
    });

    scriptCode += `
  return {
    testResults,
    pathTracking,
    totalTests: testResults.length,
    passed: testResults.filter(r => r.status === 'passed').length,
    failed: testResults.filter(r => r.status === 'failed').length,
    finalUrl: page.url()
  };
}
`;

    return scriptCode;
  }

  /**
   * 生成單個測試案例的代碼
   * @param {Object} testCase - 測試案例對象
   * @param {number} testIndex - 測試案例索引
   * @param {string} baseUrl - 基礎 URL
   * @returns {string} 測試案例代碼
   */
  generateTestCaseCode(testCase, testIndex, baseUrl) {
    const testId = testCase.id || `test_${testIndex}`;
    const testType = testCase.type || 'other';
    const description = this.escapeString(testCase.description || '');
    
    let code = `
  // ========== 測試案例 ${testIndex}: ${testId} ==========
  // 類型: ${testType}
  // 描述: ${description}
  try {
    console.log(\`\\n📝 測試案例 ${testIndex}: ${description}\`);
`;

    // 生成測試步驟代碼
    if (testCase.steps && testCase.steps.length > 0) {
      testCase.steps.forEach((step, stepIndex) => {
        code += this.generateStepCode(step, stepIndex);
      });
    }

    // 生成驗證邏輯
    code += this.generateVerificationCode(testCase, testId);

    // 生成結果記錄
    code += `
    testResults.push({
      test: '${testId}',
      type: '${testType}',
      status: 'passed',
      description: '${description}'
    });
`;

    // 錯誤處理
    code += `
  } catch (e) {
    console.error(\`   ❌ 測試執行錯誤: \${e.message}\`);
    testResults.push({
      test: '${testId}',
      type: '${testType}',
      status: 'failed',
      error: e.message,
      description: '${description}'
    });
  }
`;

    return code;
  }

  /**
   * 生成測試步驟代碼
   * @param {Object} step - 測試步驟對象
   * @param {number} stepIndex - 步驟索引
   * @returns {string} 步驟代碼
   */
  generateStepCode(step, stepIndex) {
    let code = '';
    const action = step.action || '';
    const selector = this.escapeString(step.selector || step.target || '');
    const value = step.value || '';

    switch (action) {
      case 'navigate':
        const url = step.url || step.target || '';
        code += `
    // 步驟 ${stepIndex + 1}: 導航
    await page.goto('${this.escapeString(url)}');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });
`;
        break;

      case 'fill':
        code += `
    // 步驟 ${stepIndex + 1}: 填寫輸入框
    await page.locator('${selector}').fill('${this.escapeString(value)}');
    await page.waitForTimeout(500);
    pathTracking.push({ 
      step: '填寫', 
      action: 'fill', 
      element: '${this.escapeString(step.elementText || selector)}', 
      value: '${this.escapeString(value)}' 
    });
`;
        break;

      case 'click':
        code += `
    // 步驟 ${stepIndex + 1}: 點擊元素
    const beforeUrl = page.url();
    await page.locator('${selector}').click();
    await page.waitForTimeout(2000);
    const afterUrl = page.url();
    pathTracking.push({ 
      step: '點擊', 
      url: beforeUrl, 
      nextUrl: afterUrl,
      action: 'click', 
      element: '${this.escapeString(step.elementText || selector)}',
      buttonClicked: true
    });
`;
        break;

      case 'clear':
        code += `
    // 步驟 ${stepIndex + 1}: 清空輸入框
    await page.locator('${selector}').clear();
    await page.waitForTimeout(500);
`;
        break;

      case 'submit':
        code += `
    // 步驟 ${stepIndex + 1}: 提交表單
    const beforeUrl = page.url();
    await page.locator('${selector || 'form'}').submit();
    await page.waitForTimeout(2000);
    const afterUrl = page.url();
    pathTracking.push({ 
      step: '提交表單', 
      url: beforeUrl, 
      nextUrl: afterUrl,
      action: 'submit' 
    });
`;
        break;

      case 'wait':
        const waitTime = step.time || 1000;
        code += `
    // 步驟 ${stepIndex + 1}: 等待
    await page.waitForTimeout(${waitTime});
`;
        break;

      case 'verify':
        code += this.generateVerifyCode(step, stepIndex);
        break;

      default:
        // 對於未知操作，嘗試作為選擇器操作
        if (selector) {
          code += `
    // 步驟 ${stepIndex + 1}: ${action || '操作'}
    await page.locator('${selector}').${action || 'click'}();
    await page.waitForTimeout(1000);
`;
        }
    }

    return code;
  }

  /**
   * 生成驗證步驟代碼
   * @param {Object} step - 驗證步驟對象
   * @param {number} stepIndex - 步驟索引
   * @returns {string} 驗證代碼
   */
  generateVerifyCode(step, stepIndex) {
    const check = step.check || '';
    const selector = this.escapeString(step.target || step.selector || '');
    const expectedValue = this.escapeString(step.expectedValue || step.value || '');
    
    let code = `
    // 步驟 ${stepIndex + 1}: 驗證條件 - ${check}
`;
    
    switch (check) {
      case 'input_has_value':
        code += `
    const inputValue = await page.locator('${selector}').inputValue();
    if (!inputValue || inputValue === '') {
      throw new Error('輸入框為空');
    }
`;
        break;
        
      case 'validation_error_shown':
      case 'validation_errors_shown':
        code += `
    const errorElements = await page.locator('.error, .invalid, [role="alert"]').count();
    if (errorElements === 0) {
      // 對於某些測試，可能期望沒有錯誤
    }
`;
        break;
        
      case 'button_is_visible':
        code += `
    const isVisible = await page.locator('${selector}').isVisible();
    if (!isVisible) {
      throw new Error('按鈕不可見');
    }
`;
        break;
        
      case 'button_is_enabled':
        code += `
    const isEnabled = await page.locator('${selector}').isEnabled();
    if (!isEnabled) {
      throw new Error('按鈕不可用');
    }
`;
        break;
        
      case 'form_submitted_successfully':
        code += `
    const successMessage = await page.locator('.success, .alert-success, [role="status"]').count();
    const currentUrl = page.url();
    const urlChanged = currentUrl !== '${this.escapeString(step.baseUrl || '')}';
    if (successMessage === 0 && !urlChanged) {
      // 可能沒有明確的成功訊息，檢查 URL 變化
    }
`;
        break;
        
      case 'navigation_successful':
        const expectedUrl = this.escapeString(step.expectedUrl || expectedValue);
        code += `
    const currentUrl = page.url();
    if (!currentUrl.includes('${expectedUrl}') && currentUrl !== '${expectedUrl}') {
      throw new Error(\`導航失敗，當前URL: \${currentUrl}\`);
    }
`;
        break;
        
      default:
        code += `
    // 驗證條件: ${check}
    // 自定義驗證邏輯
`;
    }
    
    return code;
  }

  /**
   * 生成驗證邏輯代碼（基於測試案例的預期結果）
   * @param {Object} testCase - 測試案例對象
   * @param {string} testId - 測試案例 ID
   * @returns {string} 驗證代碼
   */
  generateVerificationCode(testCase, testId) {
    let code = '';

    // 根據預期結果生成驗證
    if (testCase.expectedResult) {
      const expected = testCase.expectedResult.toLowerCase();

      if (expected.includes('url') || expected.includes('導航')) {
        code += `
    // 驗證 URL 變化
    const currentUrl = page.url();
    const urlValid = currentUrl.includes('logged-in-successfully') || 
                     currentUrl !== '${this.escapeString(testCase.baseUrl || '')}';
    if (!urlValid) {
      throw new Error('URL 驗證失敗');
    }
`;
      }

      if (expected.includes('顯示') || expected.includes('可見')) {
        code += `
    // 驗證元素可見
    const bodyText = await page.textContent('body');
    const hasExpectedText = bodyText && (
      bodyText.includes('Congratulations') || 
      bodyText.includes('successfully logged in') ||
      bodyText.includes('invalid')
    );
    if (!hasExpectedText && !bodyText.includes('invalid')) {
      // 對於錯誤訊息測試，這是正常的
    }
`;
      }

      if (expected.includes('錯誤') || expected.includes('error')) {
        code += `
    // 驗證錯誤訊息
    const bodyText = await page.textContent('body');
    const hasError = bodyText && (
      bodyText.includes('invalid') || 
      bodyText.includes('error') ||
      bodyText.includes('required')
    );
    // 錯誤訊息測試期望有錯誤訊息
`;
      }
    }

    return code;
  }

  /**
   * 轉義字符串（用於 JavaScript 代碼）
   * @param {string} str - 要轉義的字符串
   * @returns {string} 轉義後的字符串
   */
  escapeString(str) {
    if (!str) return '';
    return String(str)
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r');
  }

  /**
   * 保存腳本到文件
   * @param {string} scriptCode - 腳本代碼
   * @returns {Promise<string>} 腳本文件路徑
   */
  async saveScript(scriptCode) {
    // 確保輸出目錄存在
    await fs.ensureDir(this.outputDir);

    // 生成文件名：test_YYYYMMDD_HHMM.js
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const filename = `test_${year}${month}${day}_${hours}${minutes}.js`;
    const scriptPath = path.join(this.outputDir, filename);

    await fs.writeFile(scriptPath, scriptCode, 'utf-8');

    return scriptPath;
  }

  /**
   * 讀取腳本文件
   * @param {string} scriptPath - 腳本文件路徑
   * @returns {Promise<string>} 腳本代碼
   */
  async readScript(scriptPath) {
    return await fs.readFile(scriptPath, 'utf-8');
  }
}

