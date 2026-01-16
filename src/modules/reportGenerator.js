/**
 * 測試報告生成模組
 * 生成詳細的測試報告並提出改善意見
 */

import fs from 'fs-extra';
import path from 'path';

export class ReportGenerator {
  constructor(outputDir = 'reports') {
    this.outputDir = outputDir;
  }

  /**
   * 生成測試報告
   * @param {Object} testResults - 測試結果
   * @param {Object} pageStructure - 頁面結構
   * @returns {Promise<string>} 報告文件路徑
   */
  async generateReport(testResults, pageStructure) {
    console.log('📊 開始生成測試報告...');
    
    // 確保輸出目錄存在
    await fs.ensureDir(this.outputDir);
    
    // 生成文件名：yyyymmdd_e2eqa_hhmm.md
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const filename = `${year}${month}${day}_e2eqa_${hours}${minutes}.md`;
    const reportPath = path.join(this.outputDir, filename);
    
    const report = this.buildReportMarkdown(testResults, pageStructure);
    
    await fs.writeFile(reportPath, report, 'utf-8');
    
    console.log(`✅ 測試報告已生成: ${reportPath}`);
    return reportPath;
  }

  /**
   * 構建 Markdown 報告（繁體中文）
   */
  buildReportMarkdown(testResults, pageStructure) {
    const summary = testResults.summary;
    const improvements = this.generateImprovements(testResults, pageStructure);
    const now = new Date();
    const testTime = now.toLocaleString('zh-TW', { 
      year: 'numeric', 
      month: '2-digit', 
      day: '2-digit', 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
    
    // 驗證信息
    const validation = summary.validation || {};
    const unexecutedTestCases = summary.unexecutedTestCases || [];
    const hasUnexecuted = !validation.allExecuted && unexecutedTestCases.length > 0;
    
    return `# 🤖 AI 自動化測試報告

**測試時間**: ${testTime}  
**測試目標**: ${pageStructure.url}  
**頁面標題**: ${pageStructure.structure?.title || 'N/A'}

---

## 📈 測試摘要

| 項目 | 數量 |
|------|------|
| **已執行測試數** | **${summary.total}** |
| 通過 | ${summary.passed} |
| 失敗 | ${summary.failed} |
| 通過率 | ${summary.passRate} |
${validation.totalGenerated ? `| **生成的測試案例總數** | **${validation.totalGenerated}** |` : ''}
${validation.missingCount > 0 ? `| **未執行的測試案例** | **${validation.missingCount}** ⚠️ |` : ''}
${validation.allExecuted ? `| **執行完整性** | ✅ 所有測試案例都已執行 |` : ''}

${hasUnexecuted ? `
### ⚠️ 執行完整性警告

**問題**: 有 ${validation.missingCount} 個測試案例未執行！

**未執行的測試案例**:
${unexecutedTestCases.map((tc, idx) => `- ${idx + 1}. **${tc.id || '未知'}**: ${tc.description || '無描述'} (類型: ${tc.type || '未知'})`).join('\n')}

**建議**: 請檢查測試執行流程，確保所有生成的測試案例都被執行。
` : ''}

---

## 📋 測試案例詳情

${this.generateTestCasesMarkdown(testResults.results)}

${hasUnexecuted ? `
---

## ⚠️ 未執行的測試案例

以下測試案例已生成但未執行：

${this.generateUnexecutedTestCasesMarkdown(unexecutedTestCases)}
` : ''}

---

## 💡 改善建議

${this.generateImprovementsMarkdown(improvements)}

---

**報告生成時間**: ${testTime}  
**測試執行器**: AI Test Robot v1.0  
**執行完整性**: ${validation.allExecuted ? '✅ 所有測試案例都已執行' : `⚠️ ${validation.missingCount} 個測試案例未執行`}
`;
  }
  
  /**
   * 生成未執行的測試案例 Markdown
   */
  generateUnexecutedTestCasesMarkdown(unexecutedTestCases) {
    if (!unexecutedTestCases || unexecutedTestCases.length === 0) {
      return '無未執行的測試案例。';
    }
    
    return unexecutedTestCases.map((testCase, index) => {
      const typeLabel = this.getTypeLabel(testCase.type);
      return `### ${index + 1}. ${testCase.id || `未命名測試案例_${index + 1}`} ⏳ 未執行

**類型**: ${typeLabel}  
**描述**: ${testCase.description || '無描述'}  
**預期結果**: ${testCase.expectedResult || '無預期結果'}

**執行步驟**:
${testCase.steps ? testCase.steps.map((step, stepIdx) => {
  return `${stepIdx + 1}. **${this.getActionLabel(step.action)}**: ${step.target || step.check || ''}${step.value ? ` (值: \`${step.value}\`)` : ''}`;
}).join('\n') : '無執行步驟'}

---
`;
    }).join('\n');
  }

  /**
   * 生成測試案例 Markdown（繁體中文）
   */
  generateTestCasesMarkdown(results) {
    return results.map((result, index) => {
      const testCase = result.testCase;
      const statusIcon = result.passed ? '✅' : '❌';
      const statusText = result.passed ? '通過' : '失敗';
      
      return `
### ${index + 1}. ${testCase.id} ${statusIcon} ${statusText}

**類型**: ${this.getTypeLabel(testCase.type)}  
**描述**: ${testCase.description}  
**預期結果**: ${testCase.expectedResult}

#### 執行步驟

${result.steps.map((step, stepIndex) => {
  const stepIcon = step.success ? '✅' : '❌';
  let stepInfo = `${stepIndex + 1}. ${stepIcon} **${this.getActionLabel(step.action)}**`;
  
  // 如果是點擊操作，顯示按鈕信息
  if (step.action === 'click' && step.buttonClicked) {
    const buttonText = step.buttonClicked.text || step.elementText || '按鈕';
    stepInfo += `: 點擊${step.buttonClicked.type === 'link' ? '連結' : '按鈕'} "${buttonText}"`;
    if (step.elementSelector) {
      stepInfo += ` (\`${step.elementSelector}\`)`;
    }
  } else if (step.action === 'click') {
    stepInfo += `: ${step.target || ''}`;
  } else {
    stepInfo += `: ${step.target || step.check || ''}`;
  }
  
  // 顯示值
  if (step.value) {
    stepInfo += ` (值: \`${step.value}\`)`;
  }
  
  // 顯示 URL 變化
  if (step.currentUrl && step.nextUrl && step.currentUrl !== step.nextUrl) {
    stepInfo += `\n   - 📍 路徑: ${step.currentUrl} → ${step.nextUrl}`;
  } else if (step.currentUrl) {
    stepInfo += `\n   - 📍 當前頁面: ${step.currentUrl}`;
  }
  
  // 顯示錯誤
  if (step.error) {
    stepInfo += `\n   - ❌ 錯誤: ${step.error}`;
  }
  
  return stepInfo;
}).join('\n')}

${this.generatePathAnalysis(result)}

${result.error ? `\n**錯誤訊息**: ${result.error}` : ''}
${result.screenshot ? `\n**截圖**: ${result.screenshot}` : ''}

---
`;
    }).join('\n');
  }

  /**
   * 生成路徑分析 Markdown
   */
  generatePathAnalysis(result) {
    // 檢查是否有路徑信息
    const hasPathInfo = (result.executionPath && result.executionPath.length > 0) ||
                       (result.buttonClicks && result.buttonClicks.length > 0) ||
                       (result.navigationSequence && result.navigationSequence.length > 0);
    
    if (!hasPathInfo) {
      return '';
    }
    
    let analysis = `\n#### 執行路徑分析\n\n`;
    
    // 顯示路徑序列
    if (result.executionPath && result.executionPath.length > 0) {
      analysis += `**路徑序列**:\n\n`;
      result.executionPath.forEach((path, index) => {
        analysis += `${index + 1}. ${path.from} → ${path.to}\n`;
        if (path.element) {
          const elementText = path.element.text || '元素';
          analysis += `   - 操作: ${this.getActionLabel(path.action)} "${elementText}"\n`;
        } else {
          analysis += `   - 操作: ${this.getActionLabel(path.action)}\n`;
        }
      });
      analysis += `\n`;
    }
    
    // 顯示按鈕點擊列表
    if (result.buttonClicks && result.buttonClicks.length > 0) {
      analysis += `**按鈕點擊記錄**:\n\n`;
      result.buttonClicks.forEach((click, index) => {
        const buttonText = click.button.text || '按鈕';
        analysis += `${index + 1}. 步驟 ${click.stepIndex}: 點擊${click.button.type === 'link' ? '連結' : '按鈕'} "${buttonText}"\n`;
        analysis += `   - 位置: ${click.url}\n`;
        if (click.nextUrl && click.nextUrl !== click.url) {
          analysis += `   - 導航至: ${click.nextUrl}\n`;
        } else {
          analysis += `   - 頁面無變化\n`;
        }
        if (click.button.selector) {
          analysis += `   - 選擇器: \`${click.button.selector}\`\n`;
        }
      });
      analysis += `\n`;
    }
    
    // 顯示導航序列
    if (result.navigationSequence && result.navigationSequence.length > 0) {
      analysis += `**導航序列**:\n\n`;
      result.navigationSequence.forEach((nav, index) => {
        analysis += `${index + 1}. 步驟 ${nav.stepIndex}: ${nav.from} → ${nav.to}\n`;
        if (nav.element) {
          const elementText = nav.element.text || '元素';
          analysis += `   - 觸發操作: ${this.getActionLabel(nav.action)} "${elementText}"\n`;
        } else {
          analysis += `   - 觸發操作: ${this.getActionLabel(nav.action)}\n`;
        }
      });
      analysis += `\n`;
    }
    
    // 顯示 URL 歷史記錄
    if (result.urlHistory && result.urlHistory.length > 1) {
      analysis += `**URL 歷史記錄**:\n\n`;
      result.urlHistory.forEach((urlEntry, index) => {
        if (index === 0) {
          analysis += `${index + 1}. [初始] ${urlEntry.url}\n`;
        } else {
          analysis += `${index + 1}. [步驟 ${urlEntry.stepIndex}] ${urlEntry.url}\n`;
        }
      });
      analysis += `\n`;
    }
    
    return analysis;
  }

  /**
   * 獲取操作標籤（繁體中文）
   */
  getActionLabel(action) {
    const labels = {
      'navigate': '導航',
      'click': '點擊',
      'fill': '填寫',
      'clear': '清空',
      'submit': '提交',
      'verify': '驗證'
    };
    return labels[action] || action;
  }

  /**
   * 生成改善建議
   */
  generateImprovements(testResults, pageStructure) {
    const improvements = [];
    const failedTests = testResults.results.filter(r => !r.passed);
    
    // 分析失敗原因
    const errorPatterns = {};
    failedTests.forEach(test => {
      if (test.error) {
        const errorType = this.categorizeError(test.error);
        if (!errorPatterns[errorType]) {
          errorPatterns[errorType] = [];
        }
        errorPatterns[errorType].push(test);
      }
    });
    
    // 生成改善建議
    if (failedTests.length > 0) {
      improvements.push({
        category: '測試失敗修復',
        priority: '高',
        description: `發現 ${failedTests.length} 個測試失敗，需要修復以下問題:`,
        details: Object.keys(errorPatterns).map(type => 
          `- ${type}: ${errorPatterns[type].length} 個失敗案例`
        ).join('<br>'),
        recommendation: '請檢查失敗的測試案例，修復相關的頁面功能或驗證邏輯。'
      });
    }
    
    // 驗證相關建議
    const validationErrors = failedTests.filter(t => 
      t.error && t.error.includes('驗證') || t.error && t.error.includes('validation')
    );
    if (validationErrors.length > 0) {
      improvements.push({
        category: '表單驗證',
        priority: '中',
        description: '表單驗證功能需要改進',
        details: `有 ${validationErrors.length} 個驗證相關的測試失敗`,
        recommendation: '加強表單驗證邏輯，確保錯誤訊息清晰明確，並在適當的時機顯示驗證錯誤。'
      });
    }
    
    // 可訪問性建議
    improvements.push({
      category: '可訪問性',
      priority: '中',
      description: '改善頁面可訪問性',
      details: '建議為所有互動元素添加適當的 ARIA 標籤和角色屬性',
      recommendation: '使用 aria-label、aria-describedby 等屬性提升可訪問性，確保螢幕閱讀器用戶可以正常使用。'
    });
    
    // 性能建議
    improvements.push({
      category: '性能優化',
      priority: '低',
      description: '頁面性能優化建議',
      details: '建議優化頁面加載時間和互動響應速度',
      recommendation: '考慮使用懶加載、代碼分割、圖片優化等技術提升頁面性能。'
    });
    
    // 測試覆蓋率建議
    const coverage = (testResults.summary.passed / testResults.summary.total * 100).toFixed(1);
    if (parseFloat(coverage) < 80) {
      improvements.push({
        category: '測試覆蓋率',
        priority: '中',
        description: '測試覆蓋率不足',
        details: `當前測試覆蓋率為 ${coverage}%，建議達到 80% 以上`,
        recommendation: '增加更多測試案例，特別是邊界情況和異常處理的測試。'
      });
    }
    
    return improvements;
  }

  /**
   * 生成改善建議 Markdown（繁體中文）
   */
  generateImprovementsMarkdown(improvements) {
    if (improvements.length === 0) {
      return '目前沒有改善建議。';
    }
    
    return improvements.map(imp => {
      const priorityIcon = imp.priority === '高' ? '🔴' : imp.priority === '中' ? '🟡' : '🟢';
      return `
### ${priorityIcon} ${imp.category} [${imp.priority}優先級]

**問題描述**: ${imp.description}

**詳細資訊**: ${imp.details}

**建議**: ${imp.recommendation}

---
`;
    }).join('\n');
  }

  /**
   * 獲取類型標籤
   */
  getTypeLabel(type) {
    const labels = {
      'positive': '正面測試',
      'negative': '負面測試',
      'edge': '異常值測試'
    };
    return labels[type] || type;
  }

  /**
   * 分類錯誤
   */
  categorizeError(error) {
    if (error.includes('驗證') || error.includes('validation')) return '驗證錯誤';
    if (error.includes('可見') || error.includes('visible')) return '元素可見性';
    if (error.includes('導航') || error.includes('navigation')) return '導航錯誤';
    if (error.includes('點擊') || error.includes('click')) return '互動錯誤';
    return '其他錯誤';
  }
}

