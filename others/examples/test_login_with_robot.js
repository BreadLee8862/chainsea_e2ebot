/**
 * 使用 AITestRobot 完整流程测试登录页面
 * 确保所有生成的测试案例都被执行
 */

import { TestCaseGenerator } from './src/modules/testCaseGenerator.js';
import { TestCaseRecorder } from './src/modules/testCaseRecorder.js';
import { ReportGenerator } from './src/modules/reportGenerator.js';
import { CursorAITrigger } from './src/modules/cursorAITrigger.js';

// 基于页面分析结果构建页面结构
const pageStructure = {
  url: 'https://practicetestautomation.com/practice-test-login/?utm_source=chatgpt.com',
  structure: {
    title: 'Test Login | Practice Test Automation',
    url: 'https://practicetestautomation.com/practice-test-login/?utm_source=chatgpt.com'
  },
  testableElements: [
    // 输入框
    { type: 'input', selector: 'input[name="username"]', inputType: 'text', name: 'username', required: true, testable: true },
    { type: 'input', selector: 'input[name="password"]', inputType: 'password', name: 'password', required: true, testable: true },
    // 按钮
    { type: 'button', selector: 'button', text: 'Submit', testable: true },
    // 表单
    { type: 'form', selector: 'form', action: '', method: 'post', fields: ['username', 'password'], testable: true }
  ],
  functions: [
    { type: 'form_submission', description: '登入表單提交功能', priority: 'high' },
    { type: 'authentication', description: '用戶認證功能', priority: 'high' }
  ]
};

const userRequirements = {
  requirements: '重點測試表單登入功能，包括正確登入、錯誤用戶名、錯誤密碼、必填欄位驗證等'
};

console.log('🤖 開始執行 AI 測試機器人完整流程');
console.log('='.repeat(50));
console.log(`📝 用戶要求: ${userRequirements.requirements}`);
console.log(`🌐 測試目標: ${pageStructure.url}`);
console.log('='.repeat(50));

try {
  // 步驟 1: 生成測試案例
  console.log('\n📋 步驟 1: 生成測試案例');
  const aiTrigger = new CursorAITrigger();
  const testCaseGenerator = new TestCaseGenerator(aiTrigger, {
    useRules: true,
    useAI: true,
    mergeStrategy: 'combine'
  });
  
  const testCases = await testCaseGenerator.generateTestCases(pageStructure, userRequirements);
  console.log(`✅ 生成 ${testCases.length} 個測試案例`);
  console.log(`   - 正面測試: ${testCases.filter(t => t.type === 'positive').length} 個`);
  console.log(`   - 負面測試: ${testCases.filter(t => t.type === 'negative').length} 個`);
  console.log(`   - 異常值測試: ${testCases.filter(t => t.type === 'edge').length} 個`);
  
  // 步驟 2: 記錄測試案例
  console.log('\n📋 步驟 2: 記錄測試案例');
  const testCaseRecorder = new TestCaseRecorder();
  const recordPath = await testCaseRecorder.recordTestCases(testCases, pageStructure, userRequirements);
  console.log(`✅ 測試案例已記錄: ${recordPath}`);
  
  console.log('\n' + '='.repeat(50));
  console.log('✅ 測試案例生成和記錄完成！');
  console.log(`📝 測試案例記錄: ${recordPath}`);
  console.log(`📊 生成的測試案例總數: ${testCases.length}`);
  console.log('='.repeat(50));
  console.log('\n⚠️  注意：實際測試執行需要使用 Playwright MCP 工具');
  console.log('   將在下一步執行所有測試案例');
  
  // 清理
  await aiTrigger.cleanup();
  
  // 返回测试案例供后续执行
  return { testCases, recordPath, pageStructure };
  
} catch (error) {
  console.error('\n❌ 測試流程失敗:', error);
  console.error(error.stack);
  process.exit(1);
}

