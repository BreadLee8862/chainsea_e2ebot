/**
 * 測試案例記錄模組
 * 記錄每次測試的所有測試案例到檔案
 */

import fs from 'fs-extra';
import path from 'path';

export class TestCaseRecorder {
  constructor(outputDir = 'reports') {
    this.outputDir = outputDir;
  }

  /**
   * 記錄測試案例
   * @param {Array} testCases - 測試案例陣列
   * @param {Object} pageStructure - 頁面結構
   * @param {Object} options - 選項
   * @param {Object} executionStatus - 執行狀態（可選）
   * @returns {Promise<string>} 記錄文件路徑
   */
  async recordTestCases(testCases, pageStructure, options = {}, executionStatus = null) {
    console.log('📝 開始記錄測試案例...');
    
    // 確保輸出目錄存在
    await fs.ensureDir(this.outputDir);
    
    // 生成文件名：YYYYMMDD_HHMM_testcases.md（包含年月日時間和分鐘）
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const filename = `${year}${month}${day}_${hours}${minutes}_testcases.md`;
    const recordPath = path.join(this.outputDir, filename);
    
    const content = this.buildTestCaseRecord(testCases, pageStructure, options, executionStatus);
    
    await fs.writeFile(recordPath, content, 'utf-8');
    
    console.log(`✅ 測試案例已記錄: ${recordPath}`);
    return recordPath;
  }
  
  /**
   * 更新測試案例記錄的執行狀態
   * @param {string} recordPath - 記錄文件路徑
   * @param {Object} executionStatus - 執行狀態
   * @returns {Promise<void>}
   */
  async updateExecutionStatus(recordPath, executionStatus) {
    if (!await fs.pathExists(recordPath)) {
      console.warn(`⚠️  記錄文件不存在: ${recordPath}`);
      return;
    }
    
    const content = await fs.readFile(recordPath, 'utf-8');
    const updatedContent = this.addExecutionStatusToRecord(content, executionStatus);
    await fs.writeFile(recordPath, updatedContent, 'utf-8');
    console.log(`✅ 已更新測試案例記錄的執行狀態: ${recordPath}`);
  }
  
  /**
   * 在記錄內容中添加執行狀態
   */
  addExecutionStatusToRecord(content, executionStatus) {
    if (!executionStatus) {
      return content;
    }
    
    const validation = executionStatus.validation || {};
    const unexecutedTestCases = executionStatus.unexecutedTestCases || [];
    const hasUnexecuted = !validation.allExecuted && unexecutedTestCases.length > 0;
    
    // 在統計表格後添加執行狀態
    const statsTableRegex = /(\|\s*\*\*總計\*\*\s*\|\s*\*\*\d+\*\*\s*\|)/;
    const executionStatusSection = `
${hasUnexecuted ? `### ⚠️ 執行狀態

| 項目 | 狀態 |
|------|------|
| **生成的測試案例總數** | **${validation.totalGenerated || 0}** |
| **已執行的測試案例** | **${validation.executedCount || 0}** |
| **未執行的測試案例** | **${validation.missingCount || 0}** ⚠️ |
| **執行完整性** | ${validation.allExecuted ? '✅ 所有測試案例都已執行' : '⚠️ 部分測試案例未執行'} |

${hasUnexecuted ? `**未執行的測試案例**:
${unexecutedTestCases.map((tc, idx) => `- ${idx + 1}. **${tc.id || '未知'}**: ${tc.description || '無描述'} (類型: ${tc.type || '未知'})`).join('\n')}
` : ''}
` : ''}
---
`;
    
    if (statsTableRegex.test(content)) {
      return content.replace(statsTableRegex, `$1${executionStatusSection}`);
    }
    
    // 如果找不到統計表格，在文件末尾添加
    return content + executionStatusSection;
  }

  /**
   * 構建測試案例記錄內容（繁體中文）
   * @param {Array} testCases - 測試案例陣列
   * @param {Object} pageStructure - 頁面結構
   * @param {Object} options - 選項
   * @param {Object} executionStatus - 執行狀態（可選）
   */
  buildTestCaseRecord(testCases, pageStructure, options, executionStatus = null) {
    const now = new Date();
    const recordTime = now.toLocaleString('zh-TW', { 
      year: 'numeric', 
      month: '2-digit', 
      day: '2-digit', 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
    
    // 統計測試案例類型
    const typeStats = {
      positive: testCases.filter(tc => tc.type === 'positive').length,
      negative: testCases.filter(tc => tc.type === 'negative').length,
      edge: testCases.filter(tc => tc.type === 'edge').length,
      other: testCases.filter(tc => !['positive', 'negative', 'edge'].includes(tc.type)).length
    };
    
    // 執行狀態信息
    const validation = executionStatus?.validation || null;
    const unexecutedTestCases = executionStatus?.unexecutedTestCases || [];
    const hasUnexecuted = validation && !validation.allExecuted && unexecutedTestCases.length > 0;
    
    let content = `# 📋 測試案例記錄

**記錄時間**: ${recordTime}  
**測試目標**: ${pageStructure.url}  
**頁面標題**: ${pageStructure.structure?.title || 'N/A'}  
**用戶要求**: ${options.requirements || '無'}

---

## 📊 測試案例統計

| 類型 | 數量 |
|------|------|
| 正面測試 | ${typeStats.positive} |
| 負面測試 | ${typeStats.negative} |
| 異常值測試 | ${typeStats.edge} |
| 其他類型 | ${typeStats.other} |
| **總計** | **${testCases.length}** |
${validation ? `| **已執行的測試案例** | **${validation.executedCount || 0}** |` : ''}
${validation && validation.missingCount > 0 ? `| **未執行的測試案例** | **${validation.missingCount}** ⚠️ |` : ''}
${validation ? `| **執行完整性** | ${validation.allExecuted ? '✅ 所有測試案例都已執行' : '⚠️ 部分測試案例未執行'} |` : ''}

${hasUnexecuted ? `
### ⚠️ 執行完整性警告

**問題**: 有 ${validation.missingCount} 個測試案例未執行！

**未執行的測試案例**:
${unexecutedTestCases.map((tc, idx) => `- ${idx + 1}. **${tc.id || '未知'}**: ${tc.description || '無描述'} (類型: ${tc.type || '未知'})`).join('\n')}

**建議**: 請檢查測試執行流程，確保所有生成的測試案例都被執行。
` : ''}

---

## 📝 測試案例詳情

`;

    // 按類型分組
    const groupedCases = {
      positive: testCases.filter(tc => tc.type === 'positive'),
      negative: testCases.filter(tc => tc.type === 'negative'),
      edge: testCases.filter(tc => tc.type === 'edge'),
      other: testCases.filter(tc => !['positive', 'negative', 'edge'].includes(tc.type))
    };

    // 正面測試
    if (groupedCases.positive.length > 0) {
      content += `### ✅ 正面測試案例\n\n`;
      content += this.formatTestCases(groupedCases.positive);
      content += '\n---\n\n';
    }

    // 負面測試
    if (groupedCases.negative.length > 0) {
      content += `### ❌ 負面測試案例\n\n`;
      content += this.formatTestCases(groupedCases.negative);
      content += '\n---\n\n';
    }

    // 異常值測試
    if (groupedCases.edge.length > 0) {
      content += `### ⚠️ 異常值測試案例\n\n`;
      content += this.formatTestCases(groupedCases.edge);
      content += '\n---\n\n';
    }

    // 其他類型
    if (groupedCases.other.length > 0) {
      content += `### 🔍 其他測試案例\n\n`;
      content += this.formatTestCases(groupedCases.other);
      content += '\n---\n\n';
    }

    // 頁面結構信息
    content += `## 🔍 頁面結構信息

### 可測試元素

總數: ${pageStructure.testableElements?.length || 0}

#### 元素類型分布

`;
    
    const elementTypes = {};
    (pageStructure.testableElements || []).forEach(el => {
      elementTypes[el.type] = (elementTypes[el.type] || 0) + 1;
    });
    
    Object.entries(elementTypes).forEach(([type, count]) => {
      content += `- **${this.getElementTypeLabel(type)}**: ${count} 個\n`;
    });

    content += `\n### 頁面功能\n\n`;
    
    (pageStructure.functions || []).forEach(func => {
      content += `- **${this.getFunctionTypeLabel(func.type)}**: ${func.description || 'N/A'}\n`;
    });

    content += `\n---\n\n**記錄完成時間**: ${recordTime}\n`;

    return content;
  }

  /**
   * 格式化測試案例
   */
  formatTestCases(testCases) {
    return testCases.map((testCase, index) => {
      let formatted = `#### ${index + 1}. ${testCase.id}\n\n`;
      formatted += `**類型**: ${this.getTypeLabel(testCase.type)}\n`;
      formatted += `**描述**: ${testCase.description}\n`;
      formatted += `**預期結果**: ${testCase.expectedResult}\n\n`;
      
      if (testCase.element) {
        formatted += `**測試元素**:\n`;
        formatted += `- 類型: ${this.getElementTypeLabel(testCase.element.type)}\n`;
        formatted += `- 選擇器: \`${testCase.element.selector || 'N/A'}\`\n`;
        if (testCase.element.text) {
          formatted += `- 文本: ${testCase.element.text}\n`;
        }
        formatted += `\n`;
      }
      
      if (testCase.steps && testCase.steps.length > 0) {
        formatted += `**執行步驟**:\n\n`;
        testCase.steps.forEach((step, stepIndex) => {
          formatted += `${stepIndex + 1}. **${this.getActionLabel(step.action)}**`;
          if (step.target) {
            formatted += `: ${step.target}`;
          }
          if (step.value) {
            formatted += ` (值: \`${step.value}\`)`;
          }
          if (step.check) {
            formatted += ` - 驗證: ${step.check}`;
          }
          formatted += `\n`;
        });
        formatted += `\n`;
      }
      
      formatted += `---\n\n`;
      return formatted;
    }).join('');
  }

  /**
   * 獲取類型標籤（繁體中文）
   */
  getTypeLabel(type) {
    const labels = {
      'positive': '正面測試',
      'negative': '負面測試',
      'edge': '異常值測試',
      'security': '安全性測試',
      'ux': '用戶體驗測試'
    };
    return labels[type] || type;
  }

  /**
   * 獲取元素類型標籤（繁體中文）
   */
  getElementTypeLabel(type) {
    const labels = {
      'input': '輸入框',
      'button': '按鈕',
      'form': '表單',
      'link': '連結'
    };
    return labels[type] || type;
  }

  /**
   * 獲取功能類型標籤（繁體中文）
   */
  getFunctionTypeLabel(type) {
    const labels = {
      'form_submission': '表單提交',
      'navigation': '導航',
      'interaction': '互動'
    };
    return labels[type] || type;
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
}

