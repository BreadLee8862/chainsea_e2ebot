/**
 * 從當前頁面生成測試案例
 * 用於在手動測試完成後，自動生成並保存測試案例
 * 
 * 這個函數可以在 Cursor 對話中直接調用
 */

import { SmartTestWrapper } from '../modules/smartTestWrapper.js';

/**
 * 為當前測試的頁面生成並保存測試案例
 * @param {string} url - 當前測試的頁面 URL（可選，如果不提供會嘗試從當前頁面獲取）
 * @param {Object} options - 選項
 * @returns {Promise<Object>} 包含測試案例和記錄路徑的對象
 * 
 * 使用範例（在 Cursor 對話中）：
 * 
 * 方式 1: 直接提供 URL
 * ```
 * 請為 https://child-monitor-frontend.vercel.app/alarm 生成測試案例
 * ```
 * 
 * 方式 2: 使用代碼調用
 * ```javascript
 * import { generateTestCasesFromCurrentPage } from './src/utils/generateTestCasesFromCurrentPage.js';
 * await generateTestCasesFromCurrentPage('https://example.com/alarm');
 * ```
 */
export async function generateTestCasesFromCurrentPage(url, options = {}) {
  const wrapper = new SmartTestWrapper();
  
  const userRequirements = {
    requirements: options.requirements || '生成完整的測試案例，包括正面、負面、異常值測試',
    ...options
  };
  
  return await wrapper.smartTest(url, { userRequirements });
}

/**
 * 快速生成測試案例（使用默認設置）
 */
export async function quickGenerate(url) {
  return await generateTestCasesFromCurrentPage(url);
}

