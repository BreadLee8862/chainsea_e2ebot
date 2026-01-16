/**
 * 智能測試包裝器
 * 無論使用哪種方式測試，都能自動生成和保存測試案例
 * 
 * 這個模組會：
 * 1. 檢測當前的測試方式（命令行/手動測試）
 * 2. 自動分析頁面結構
 * 3. 生成測試案例
 * 4. 保存測試案例記錄
 * 
 * 支持兩種模式：
 * - 完整模式：使用 AITestRobot 的完整流程（需要 MCP 客戶端）
 * - 簡化模式：直接使用 Playwright MCP 工具（Cursor 環境）
 */

import { PageAnalyzer } from './pageAnalyzer.js';
import { TestCaseGenerator } from './testCaseGenerator.js';
import { TestCaseRecorder } from './testCaseRecorder.js';
import { MCPClient } from './mcpClient.js';
import { CursorAITrigger } from './cursorAITrigger.js';

export class SmartTestWrapper {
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
    this.testCaseRecorder = new TestCaseRecorder(options.outputDir);
    this.isInitialized = false;
    this.options = options;
  }

  /**
   * 初始化包裝器
   */
  async initialize() {
    if (this.isInitialized) return;
    
    try {
      await this.mcpClient.initialize();
      this.isInitialized = true;
    } catch (error) {
      console.warn('⚠️  MCP 客戶端初始化失敗，將使用簡化模式:', error.message);
      // 在 Cursor 環境中，MCP 工具直接可用，不需要初始化
      this.isInitialized = true;
    }
  }

  /**
   * 智能測試方法 - 無論如何調用都會生成測試案例
   * @param {string} url - 要測試的網頁 URL
   * @param {Object} options - 選項
   * @returns {Promise<Object>} 測試案例和記錄路徑
   */
  async smartTest(url, options = {}) {
    console.log('🤖 智能測試包裝器啟動');
    console.log('='.repeat(50));
    
    try {
      // 初始化
      await this.initialize();
      
      // 分析網頁
      console.log('\n📋 步驟 1: 分析網頁結構');
      const pageStructure = await this.pageAnalyzer.analyzePage(url);
      console.log(`✅ 發現 ${pageStructure.testableElements.length} 個可測試元素`);
      console.log(`✅ 識別 ${pageStructure.functions.length} 個頁面功能`);
      
      // 生成測試案例
      console.log('\n📋 步驟 2: 生成測試案例（規則 + AI）');
      const testCases = await this.testCaseGenerator.generateTestCases(
        pageStructure, 
        options.userRequirements || {}
      );
      console.log(`✅ 生成 ${testCases.length} 個測試案例`);
      console.log(`   - 正面測試: ${testCases.filter(t => t.type === 'positive').length} 個`);
      console.log(`   - 負面測試: ${testCases.filter(t => t.type === 'negative').length} 個`);
      console.log(`   - 異常值測試: ${testCases.filter(t => t.type === 'edge').length} 個`);
      
      // 記錄測試案例
      console.log('\n📋 步驟 3: 記錄測試案例');
      const recordPath = await this.testCaseRecorder.recordTestCases(
        testCases, 
        pageStructure, 
        options.userRequirements || {}
      );
      console.log(`✅ 測試案例已記錄: ${recordPath}`);
      
      console.log('\n' + '='.repeat(50));
      console.log('✅ 智能測試完成！');
      console.log(`📝 測試案例記錄: ${recordPath}`);
      console.log('='.repeat(50));
      
      return {
        success: true,
        pageStructure,
        testCases,
        recordPath
      };
      
    } catch (error) {
      console.error('\n❌ 智能測試失敗:', error);
      console.error(error.stack);
      
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * 從當前頁面生成測試案例（用於手動測試場景）
   * @param {string} currentUrl - 當前頁面 URL
   * @param {Object} options - 選項
   * @returns {Promise<Object>} 測試案例和記錄路徑
   */
  async generateFromCurrentPage(currentUrl, options = {}) {
    return await this.smartTest(currentUrl, options);
  }
}

// 導出單例實例，方便全局使用
let globalInstance = null;

/**
 * 獲取全局智能測試包裝器實例
 */
export function getSmartTestWrapper() {
  if (!globalInstance) {
    globalInstance = new SmartTestWrapper();
  }
  return globalInstance;
}

/**
 * 快速測試函數 - 可以在任何地方調用
 * @param {string} url - 要測試的網頁 URL
 * @param {Object} options - 選項
 */
export async function quickTest(url, options = {}) {
  const wrapper = getSmartTestWrapper();
  return await wrapper.smartTest(url, options);
}

