/**
 * 手動測試輔助工具
 * 用於在手動測試場景下自動生成和保存測試案例
 * 
 * 使用方式：
 * 在 Cursor 對話中，完成手動測試後，調用此函數來生成測試案例
 */

import { quickTest } from '../modules/smartTestWrapper.js';

/**
 * 為當前測試的頁面生成並保存測試案例
 * @param {string} url - 當前測試的頁面 URL
 * @param {Object} userRequirements - 用戶要求（可選）
 * @returns {Promise<Object>} 測試案例和記錄路徑
 * 
 * 使用範例：
 * ```javascript
 * import { generateTestCasesForPage } from './src/utils/manualTestHelper.js';
 * 
 * // 在手動測試完成後調用
 * const result = await generateTestCasesForPage(
 *   'https://example.com/alarm',
 *   { requirements: '測試 alarm 頁面的所有功能' }
 * );
 * console.log('測試案例已保存:', result.recordPath);
 * ```
 */
export async function generateTestCasesForPage(url, userRequirements = {}) {
  console.log('📝 開始為手動測試生成測試案例...');
  
  const options = {
    userRequirements: {
      requirements: userRequirements.requirements || '生成完整的測試案例，包括正面、負面、異常值測試',
      ...userRequirements
    }
  };
  
  return await quickTest(url, options);
}

/**
 * 快速生成測試案例（簡化版本）
 * @param {string} url - 頁面 URL
 */
export async function quickGenerateTestCases(url) {
  return await generateTestCasesForPage(url);
}

