/**
 * AI 自動化測試機器人主程序
 * 
 * 功能流程：
 * 1. 使用 Playwright MCP 瀏覽網頁並抓取內容
 * 2. 使用 AI 生成測試案例（正面、負面、異常值）
 * 3. 模擬用戶行為執行測試
 * 4. 生成測試報告並提出改善意見
 */

import { PageAnalyzer } from './modules/pageAnalyzer.js';
import { TestCaseGenerator } from './modules/testCaseGenerator.js';
import { TestExecutor } from './modules/testExecutor.js';
import { ReportGenerator } from './modules/reportGenerator.js';
import { TestCaseRecorder } from './modules/testCaseRecorder.js';
import { MCPClient } from './modules/mcpClient.js';
import { CursorAITrigger } from './modules/cursorAITrigger.js';
import { SmartTestWrapper, quickTest } from './modules/smartTestWrapper.js';

class AITestRobot {
  constructor(options = {}) {
    this.mcpClient = new MCPClient();
    this.pageAnalyzer = new PageAnalyzer(this.mcpClient);
    this.aiTrigger = new CursorAITrigger();
    this.testCaseGenerator = new TestCaseGenerator(this.aiTrigger, {
      useRules: true,
      useAI: true,
      mergeStrategy: 'combine',
      ...options.generatorOptions
    });
    this.testExecutor = new TestExecutor(this.mcpClient);
    this.reportGenerator = new ReportGenerator();
    this.testCaseRecorder = new TestCaseRecorder();
  }

  /**
   * 執行完整的測試流程
   * @param {string} url - 要測試的網頁 URL
   * @param {Object} userRequirements - 用戶要求
   */
  async run(url, userRequirements = {}) {
    console.log('🤖 AI 自動化測試機器人啟動');
    console.log('='.repeat(50));
    
    if (userRequirements.requirements) {
      console.log(`📝 用戶要求: ${userRequirements.requirements}`);
    }
    
    try {
      // 步驟 1: 初始化 MCP 客戶端
      await this.mcpClient.initialize();
      
      // 步驟 2: 分析網頁並抓取內容
      console.log('\n📋 步驟 1: 分析網頁並抓取內容');
      const pageStructure = await this.pageAnalyzer.analyzePage(url);
      console.log(`✅ 發現 ${pageStructure.testableElements.length} 個可測試元素`);
      console.log(`✅ 識別 ${pageStructure.functions.length} 個頁面功能`);
      
      // 步驟 3: 生成測試案例（混合模式：規則 + AI）
      console.log('\n📋 步驟 2: 生成測試案例（規則 + AI）');
      const testCases = await this.testCaseGenerator.generateTestCases(pageStructure, userRequirements);
      console.log(`✅ 生成 ${testCases.length} 個測試案例`);
      console.log(`   - 正面測試: ${testCases.filter(t => t.type === 'positive').length} 個`);
      console.log(`   - 負面測試: ${testCases.filter(t => t.type === 'negative').length} 個`);
      console.log(`   - 異常值測試: ${testCases.filter(t => t.type === 'edge').length} 個`);
      console.log(`   - 其他類型: ${testCases.filter(t => !['positive', 'negative', 'edge'].includes(t.type)).length} 個`);
      
      // 步驟 3.5: 記錄測試案例（初始記錄，不含執行狀態）
      console.log('\n📋 步驟 2.5: 記錄測試案例');
      let recordPath = await this.testCaseRecorder.recordTestCases(testCases, pageStructure, userRequirements);
      console.log(`✅ 測試案例已記錄: ${recordPath}`);
      
      // 步驟 4: 執行測試（強制執行所有測試案例）
      console.log('\n📋 步驟 3: 執行測試案例');
      console.log(`⚠️  強制執行模式：將執行所有 ${testCases.length} 個生成的測試案例`);
      const testResults = await this.testExecutor.executeTests(testCases, url, { requireAll: true });
      const summary = this.testExecutor.getTestResults();
      
      // 更新測試案例記錄，添加執行狀態
      if (summary.summary.validation) {
        const executionStatus = {
          validation: summary.summary.validation,
          unexecutedTestCases: summary.summary.unexecutedTestCases || []
        };
        await this.testCaseRecorder.updateExecutionStatus(recordPath, executionStatus);
      }
      console.log(`✅ 測試執行完成`);
      console.log(`   - 總數: ${summary.summary.total}`);
      console.log(`   - 通過: ${summary.summary.passed}`);
      console.log(`   - 失敗: ${summary.summary.failed}`);
      console.log(`   - 通過率: ${summary.summary.passRate}`);
      
      // 驗證執行完整性
      if (summary.summary.validation) {
        const validation = summary.summary.validation;
        if (validation.allExecuted) {
          console.log(`\n✅ 驗證通過：所有 ${validation.totalGenerated} 個測試案例都已執行`);
        } else {
          console.warn(`\n⚠️  警告：有 ${validation.missingCount} 個測試案例未執行！`);
          console.warn(`   未執行的測試案例 ID: ${validation.missingIds.join(', ')}`);
          if (summary.summary.unexecutedTestCases && summary.summary.unexecutedTestCases.length > 0) {
            console.warn(`   未執行的測試案例描述:`);
            summary.summary.unexecutedTestCases.forEach((tc, idx) => {
              console.warn(`     ${idx + 1}. ${tc.id || '未知'}: ${tc.description || '無描述'}`);
            });
          }
        }
      }
      
      // 步驟 5: 生成報告
      console.log('\n📋 步驟 4: 生成測試報告');
      const reportPath = await this.reportGenerator.generateReport(summary, pageStructure);
      
      // 清理臨時文件
      await this.aiTrigger.cleanup();
      
      console.log('\n' + '='.repeat(50));
      console.log('✅ 測試流程完成！');
      console.log(`📊 測試報告: ${reportPath}`);
      console.log(`📝 測試案例記錄: ${recordPath}`);
      console.log('='.repeat(50));
      
      return {
        success: true,
        pageStructure,
        testCases,
        testResults: summary,
        reportPath,
        recordPath
      };
      
    } catch (error) {
      console.error('\n❌ 測試流程失敗:', error);
      console.error(error.stack);
      
      // 清理臨時文件
      await this.aiTrigger.cleanup().catch(() => {});
      
      return {
        success: false,
        error: error.message
      };
    }
  }
}

// 主程序入口
async function main() {
  // 解析命令行參數
  const args = process.argv.slice(2);
  let url = null;
  let requirements = '';
  
  // 解析參數
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--url' || args[i] === '-u') {
      url = args[i + 1];
      i++;
    } else if (args[i] === '--requirements' || args[i] === '-r') {
      requirements = args[i + 1];
      i++;
    } else if (!url && args[i].startsWith('http')) {
      url = args[i];
    } else if (!requirements && !args[i].startsWith('-')) {
      requirements = args[i];
    }
  }
  
  // 如果沒有 URL，使用第一個參數或默認值
  if (!url) {
    url = args[0] || 'https://example.com';
  }
  
  if (!url || !url.startsWith('http')) {
    console.error('❌ 請提供有效的 URL');
    console.log('\n使用方法:');
    console.log('  node src/index.js <URL> [--requirements "要求描述"]');
    console.log('  node src/index.js --url <URL> --requirements "要求描述"');
    console.log('\n範例:');
    console.log('  node src/index.js https://example.com');
    console.log('  node src/index.js https://example.com "重點測試表單驗證和安全性"');
    console.log('  node src/index.js --url https://example.com --requirements "測試登入功能"');
    process.exit(1);
  }
  
  const userRequirements = {
    requirements: requirements || '生成完整的測試案例，包括正面、負面、異常值測試'
  };
  
  const robot = new AITestRobot();
  await robot.run(url, userRequirements);
}

// 如果直接運行此文件，執行主程序
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}

export { AITestRobot, SmartTestWrapper, quickTest };

