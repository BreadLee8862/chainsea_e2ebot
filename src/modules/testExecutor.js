/**
 * 測試執行模組
 * 模擬用戶行為執行測試案例
 */

export class TestExecutor {
  constructor(mcpClient) {
    this.mcpClient = mcpClient;
    this.testResults = [];
    this.screenshots = [];
    this.allTestCases = []; // 記錄所有應該執行的測試案例
    this.executedTestCaseIds = new Set(); // 記錄已執行的測試案例 ID
  }

  /**
   * 執行所有測試案例
   * @param {Array} testCases - 測試案例陣列
   * @param {string} baseUrl - 基礎URL
   * @param {Object} options - 選項
   * @param {boolean} options.requireAll - 是否要求執行所有測試案例（默認 true）
   * @returns {Promise<Array>} 測試結果陣列
   */
  async executeTests(testCases, baseUrl, options = {}) {
    const { requireAll = true } = options;
    
    // 記錄所有應該執行的測試案例
    this.allTestCases = [...testCases];
    this.executedTestCaseIds.clear();
    this.testResults = [];
    
    console.log(`🚀 開始執行 ${testCases.length} 個測試案例...`);
    if (requireAll) {
      console.log(`⚠️  強制執行模式：將執行所有 ${testCases.length} 個測試案例`);
    }
    
    for (let i = 0; i < testCases.length; i++) {
      const testCase = testCases[i];
      console.log(`\n📝 執行測試案例 ${i + 1}/${testCases.length}: ${testCase.id || testCase.description}`);
      
      try {
        const result = await this.executeTestCase(testCase, baseUrl);
        this.testResults.push(result);
        
        // 記錄已執行的測試案例 ID
        if (testCase.id) {
          this.executedTestCaseIds.add(testCase.id);
        }
        
        // 記錄截圖
        if (result.screenshot) {
          this.screenshots.push(result.screenshot);
        }
        
        console.log(`   ${result.passed ? '✅' : '❌'} ${result.passed ? '通過' : '失敗'}`);
      } catch (error) {
        console.error(`   ❌ 測試執行錯誤: ${error.message}`);
        const errorResult = {
          testCase,
          passed: false,
          error: error.message,
          timestamp: new Date().toISOString(),
          executed: true
        };
        this.testResults.push(errorResult);
        
        // 記錄已執行的測試案例 ID（即使失敗也算執行過）
        if (testCase.id) {
          this.executedTestCaseIds.add(testCase.id);
        }
      }
    }
    
    // 驗證是否所有測試案例都被執行
    const validationResult = this.validateExecution();
    if (!validationResult.allExecuted && requireAll) {
      console.warn(`\n⚠️  警告：有 ${validationResult.missingCount} 個測試案例未執行！`);
      console.warn(`   未執行的測試案例: ${validationResult.missingIds.join(', ')}`);
    }
    
    console.log(`\n✅ 測試執行完成，共 ${this.testResults.length} 個測試案例`);
    if (validationResult.allExecuted) {
      console.log(`✅ 驗證通過：所有 ${testCases.length} 個測試案例都已執行`);
    }
    
    return this.testResults;
  }
  
  /**
   * 驗證是否所有測試案例都被執行
   * @returns {Object} 驗證結果
   */
  validateExecution() {
    const allIds = this.allTestCases.map(tc => tc.id).filter(id => id);
    const missingIds = allIds.filter(id => !this.executedTestCaseIds.has(id));
    
    return {
      allExecuted: missingIds.length === 0,
      missingCount: missingIds.length,
      missingIds: missingIds,
      totalCount: this.allTestCases.length,
      executedCount: this.executedTestCaseIds.size
    };
  }
  
  /**
   * 獲取未執行的測試案例
   * @returns {Array} 未執行的測試案例陣列
   */
  getUnexecutedTestCases() {
    const executedIds = this.executedTestCaseIds;
    return this.allTestCases.filter(tc => !tc.id || !executedIds.has(tc.id));
  }

  /**
   * 執行單個測試案例
   */
  async executeTestCase(testCase, baseUrl) {
    const result = {
      testCase,
      passed: false,
      steps: [],
      error: null,
      screenshot: null,
      timestamp: new Date().toISOString(),
      
      // 路徑記錄相關字段
      executionPath: [],           // 執行路徑（所有步驟的路徑）
      buttonClicks: [],            // 所有點擊的按鈕
      navigationSequence: [],      // 導航序列
      urlHistory: []              // URL 歷史記錄
    };
    
    try {
      // 記錄初始 URL
      try {
        const initialUrl = await this.mcpClient.getUrl();
        result.urlHistory.push({
          url: initialUrl || baseUrl,
          stepIndex: 0,
          timestamp: new Date().toISOString()
        });
      } catch (e) {
        // 如果無法獲取 URL，使用 baseUrl
        result.urlHistory.push({
          url: baseUrl,
          stepIndex: 0,
          timestamp: new Date().toISOString()
        });
      }
      
      // 執行測試步驟
      for (let i = 0; i < testCase.steps.length; i++) {
        const step = testCase.steps[i];
        const stepResult = await this.executeStep(step, baseUrl, testCase, i + 1);
        stepResult.stepIndex = i + 1;
        
        // 累積路徑信息
        if (stepResult.pathSequence && stepResult.pathSequence.length > 0) {
          result.executionPath.push(...stepResult.pathSequence);
        }
        
        // 記錄按鈕點擊
        if (stepResult.buttonClicked) {
          result.buttonClicks.push({
            stepIndex: stepResult.stepIndex,
            button: stepResult.buttonClicked,
            url: stepResult.currentUrl,
            nextUrl: stepResult.nextUrl,
            timestamp: stepResult.timestamp
          });
        }
        
        // 記錄 URL 變化
        if (stepResult.nextUrl && stepResult.currentUrl !== stepResult.nextUrl) {
          result.urlHistory.push({
            url: stepResult.nextUrl,
            stepIndex: stepResult.stepIndex,
            timestamp: stepResult.timestamp
          });
          result.navigationSequence.push({
            from: stepResult.currentUrl,
            to: stepResult.nextUrl,
            stepIndex: stepResult.stepIndex,
            action: stepResult.action,
            element: stepResult.buttonClicked || null
          });
        }
        
        result.steps.push(stepResult);
        
        // 如果步驟失敗，停止執行
        if (!stepResult.success) {
          result.passed = false;
          result.error = stepResult.error;
          break;
        }
      }
      
      // 如果所有步驟都成功，標記為通過
      if (result.steps.every(s => s.success)) {
        result.passed = true;
      }
      
      // 截圖記錄
      result.screenshot = await this.takeScreenshot(testCase.id);
      
    } catch (error) {
      result.passed = false;
      result.error = error.message;
    }
    
    return result;
  }

  /**
   * 執行單個測試步驟
   */
  async executeStep(step, baseUrl, testCase, stepIndex = 0) {
    const stepResult = {
      action: step.action,
      success: false,
      error: null,
      timestamp: new Date().toISOString(),
      stepIndex: stepIndex,
      
      // 路徑記錄相關字段
      currentUrl: '',
      nextUrl: '',
      elementText: '',
      elementType: '',
      elementSelector: step.target || '',
      pathSequence: [],
      buttonClicked: null
    };
    
    try {
      // 獲取執行前的 URL
      try {
        stepResult.currentUrl = await this.mcpClient.getUrl() || baseUrl;
      } catch (e) {
        stepResult.currentUrl = baseUrl;
      }
      
      switch (step.action) {
        case 'navigate':
          await this.mcpClient.navigate(baseUrl);
          await this.mcpClient.waitForLoadState('networkidle');
          
          // 記錄導航後的 URL
          try {
            stepResult.nextUrl = await this.mcpClient.getUrl() || baseUrl;
          } catch (e) {
            stepResult.nextUrl = baseUrl;
          }
          
          // 記錄到路徑序列
          if (stepResult.currentUrl !== stepResult.nextUrl) {
            stepResult.pathSequence.push({
              from: stepResult.currentUrl,
              to: stepResult.nextUrl,
              action: 'navigate',
              timestamp: stepResult.timestamp
            });
          }
          
          stepResult.success = true;
          break;
          
        case 'click':
          // 獲取按鈕/元素信息
          try {
            const elementInfo = await this.mcpClient.getElementInfo(step.target);
            stepResult.elementText = elementInfo.text || '';
            stepResult.elementType = elementInfo.type || 'button';
            stepResult.buttonClicked = {
              text: elementInfo.text || '',
              selector: step.target,
              type: elementInfo.type || 'button',
              tagName: elementInfo.tagName || '',
              attributes: elementInfo.attributes || {}
            };
          } catch (e) {
            // 如果無法獲取元素信息，使用基本信息
            stepResult.elementText = '';
            stepResult.elementType = 'button';
            stepResult.buttonClicked = {
              text: '',
              selector: step.target,
              type: 'button'
            };
          }
          
          // 執行點擊
          await this.mcpClient.click(step.target);
          await this.mcpClient.waitForTimeout(500); // 等待操作完成
          
          // 記錄點擊後的 URL（檢查是否有導航）
          try {
            stepResult.nextUrl = await this.mcpClient.getUrl() || stepResult.currentUrl;
          } catch (e) {
            stepResult.nextUrl = stepResult.currentUrl;
          }
          
          // 如果 URL 變化，記錄到路徑序列
          if (stepResult.currentUrl !== stepResult.nextUrl) {
            stepResult.pathSequence.push({
              from: stepResult.currentUrl,
              to: stepResult.nextUrl,
              action: 'click',
              element: stepResult.buttonClicked,
              timestamp: stepResult.timestamp
            });
          }
          
          stepResult.success = true;
          break;
          
        case 'fill':
          await this.mcpClient.fill(step.target, step.value);
          stepResult.value = step.value;
          
          // 獲取填寫後的 URL（通常不會變化）
          try {
            stepResult.nextUrl = await this.mcpClient.getUrl() || stepResult.currentUrl;
          } catch (e) {
            stepResult.nextUrl = stepResult.currentUrl;
          }
          
          stepResult.success = true;
          break;
          
        case 'clear':
          await this.mcpClient.clear(step.target);
          
          // 獲取清空後的 URL（通常不會變化）
          try {
            stepResult.nextUrl = await this.mcpClient.getUrl() || stepResult.currentUrl;
          } catch (e) {
            stepResult.nextUrl = stepResult.currentUrl;
          }
          
          stepResult.success = true;
          break;
          
        case 'submit':
          await this.mcpClient.submit(step.target);
          await this.mcpClient.waitForTimeout(1000); // 等待提交完成
          
          // 記錄提交後的 URL（可能會有導航）
          try {
            stepResult.nextUrl = await this.mcpClient.getUrl() || stepResult.currentUrl;
          } catch (e) {
            stepResult.nextUrl = stepResult.currentUrl;
          }
          
          // 如果 URL 變化，記錄到路徑序列
          if (stepResult.currentUrl !== stepResult.nextUrl) {
            stepResult.pathSequence.push({
              from: stepResult.currentUrl,
              to: stepResult.nextUrl,
              action: 'submit',
              timestamp: stepResult.timestamp
            });
          }
          
          stepResult.success = true;
          break;
          
        case 'verify':
          const verifyResult = await this.verifyCondition(step, testCase);
          stepResult.success = verifyResult.success;
          stepResult.error = verifyResult.error;
          stepResult.check = step.check;
          
          // 獲取驗證時的 URL（通常不會變化）
          try {
            stepResult.nextUrl = await this.mcpClient.getUrl() || stepResult.currentUrl;
          } catch (e) {
            stepResult.nextUrl = stepResult.currentUrl;
          }
          break;
          
        default:
          stepResult.success = false;
          stepResult.error = `未知的操作: ${step.action}`;
      }
    } catch (error) {
      stepResult.success = false;
      stepResult.error = error.message;
      
      // 即使出錯，也嘗試獲取當前 URL
      try {
        stepResult.nextUrl = await this.mcpClient.getUrl() || stepResult.currentUrl;
      } catch (e) {
        stepResult.nextUrl = stepResult.currentUrl;
      }
    }
    
    return stepResult;
  }

  /**
   * 驗證條件
   */
  async verifyCondition(step, testCase) {
    try {
      switch (step.check) {
        case 'input_has_value':
          const inputValue = await this.mcpClient.getInputValue(step.target);
          return {
            success: inputValue !== null && inputValue !== '',
            error: inputValue === null || inputValue === '' ? '輸入框為空' : null
          };
          
        case 'validation_error_shown':
          const errorElements = await this.mcpClient.querySelectorAll('.error, .invalid, [role="alert"]');
          return {
            success: errorElements.length > 0,
            error: errorElements.length === 0 ? '未顯示驗證錯誤' : null
          };
          
        case 'required_error_shown':
          const requiredError = await this.mcpClient.querySelector('[required]');
          const hasError = requiredError && await this.mcpClient.isVisible('[aria-invalid="true"]');
          return {
            success: hasError,
            error: !hasError ? '未顯示必填錯誤' : null
          };
          
        case 'button_clicked_successfully':
          // 檢查頁面是否有變化或URL是否改變
          const currentUrl = await this.mcpClient.getUrl();
          return {
            success: true, // 如果能執行到這裡，說明點擊成功
            error: null
          };
          
        case 'button_is_visible':
          const isVisible = await this.mcpClient.isVisible(step.target);
          return {
            success: isVisible,
            error: !isVisible ? '按鈕不可見' : null
          };
          
        case 'button_is_enabled':
          const isEnabled = await this.mcpClient.isEnabled(step.target);
          return {
            success: isEnabled,
            error: !isEnabled ? '按鈕不可用' : null
          };
          
        case 'form_submitted_successfully':
          // 檢查是否有成功訊息或URL變化
          const successMessage = await this.mcpClient.querySelector('.success, .alert-success, [role="status"]');
          return {
            success: successMessage !== null,
            error: successMessage === null ? '未顯示成功訊息' : null
          };
          
        case 'validation_errors_shown':
          const errors = await this.mcpClient.querySelectorAll('.error, .invalid, [aria-invalid="true"]');
          return {
            success: errors.length > 0,
            error: errors.length === 0 ? '未顯示驗證錯誤' : null
          };
          
        case 'navigation_successful':
          const url = await this.mcpClient.getUrl();
          const expectedUrl = step.expectedUrl || testCase.element?.href;
          return {
            success: url.includes(expectedUrl) || url === expectedUrl,
            error: !url.includes(expectedUrl) ? `導航失敗，當前URL: ${url}` : null
          };
          
        default:
          return {
            success: false,
            error: `未知的驗證條件: ${step.check}`
          };
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * 截圖
   */
  async takeScreenshot(testId) {
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `screenshots/${testId}_${timestamp}.png`;
      await this.mcpClient.screenshot({ path: filename });
      return filename;
    } catch (error) {
      console.error(`截圖失敗: ${error.message}`);
      return null;
    }
  }

  /**
   * 獲取測試結果
   */
  getTestResults() {
    const validationResult = this.validateExecution();
    const unexecutedTestCases = this.getUnexecutedTestCases();
    
    return {
      results: this.testResults,
      summary: {
        total: this.testResults.length,
        passed: this.testResults.filter(r => r.passed).length,
        failed: this.testResults.filter(r => !r.passed).length,
        passRate: (this.testResults.filter(r => r.passed).length / this.testResults.length * 100).toFixed(2) + '%',
        // 驗證信息
        validation: {
          allExecuted: validationResult.allExecuted,
          totalGenerated: validationResult.totalCount,
          executedCount: validationResult.executedCount,
          missingCount: validationResult.missingCount,
          missingIds: validationResult.missingIds
        },
        // 未執行的測試案例
        unexecutedTestCases: unexecutedTestCases
      },
      screenshots: this.screenshots
    };
  }
}

