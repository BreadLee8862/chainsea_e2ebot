/**
 * 在 Cursor 环境中执行完整的测试流程
 * 使用 Playwright MCP 工具和项目模块
 */

import { TestCaseGenerator } from './src/modules/testCaseGenerator.js';
import { TestCaseRecorder } from './src/modules/testCaseRecorder.js';
import { ReportGenerator } from './src/modules/reportGenerator.js';
import { CursorAITrigger } from './src/modules/cursorAITrigger.js';

// 基于页面分析结果构建页面结构
const pageStructure = {
  url: 'https://demoqa.com/automation-practice-form?utm_source=chatgpt.com',
  structure: {
    title: 'DEMOQA',
    url: 'https://demoqa.com/automation-practice-form?utm_source=chatgpt.com'
  },
  testableElements: [
    // 输入框
    { type: 'input', selector: '#firstName', inputType: 'text', placeholder: 'First Name', id: 'firstName', required: true, testable: true },
    { type: 'input', selector: '#lastName', inputType: 'text', placeholder: 'Last Name', id: 'lastName', required: true, testable: true },
    { type: 'input', selector: '#userEmail', inputType: 'text', placeholder: 'name@example.com', id: 'userEmail', required: false, testable: true },
    { type: 'input', selector: '#userNumber', inputType: 'text', placeholder: 'Mobile Number', id: 'userNumber', required: true, testable: true },
    { type: 'input', selector: '#dateOfBirthInput', inputType: 'text', id: 'dateOfBirthInput', required: false, testable: true },
    { type: 'input', selector: '#subjectsInput', inputType: 'text', id: 'subjectsInput', required: false, testable: true },
    // 单选按钮
    { type: 'input', selector: '#gender-radio-1', inputType: 'radio', id: 'gender-radio-1', value: 'Male', required: true, testable: true },
    { type: 'input', selector: '#gender-radio-2', inputType: 'radio', id: 'gender-radio-2', value: 'Female', required: true, testable: true },
    { type: 'input', selector: '#gender-radio-3', inputType: 'radio', id: 'gender-radio-3', value: 'Other', required: true, testable: true },
    // 复选框
    { type: 'input', selector: '#hobbies-checkbox-1', inputType: 'checkbox', id: 'hobbies-checkbox-1', required: false, testable: true },
    { type: 'input', selector: '#hobbies-checkbox-2', inputType: 'checkbox', id: 'hobbies-checkbox-2', required: false, testable: true },
    { type: 'input', selector: '#hobbies-checkbox-3', inputType: 'checkbox', id: 'hobbies-checkbox-3', required: false, testable: true },
    // 下拉菜单
    { type: 'select', selector: '#react-select-3-input', id: 'react-select-3-input', required: false, testable: true },
    { type: 'select', selector: '#react-select-4-input', id: 'react-select-4-input', required: false, testable: true },
    // 文本区域
    { type: 'textarea', selector: 'textarea[placeholder="Current Address"]', placeholder: 'Current Address', required: false, testable: true },
    // 按钮
    { type: 'button', selector: '#submit', text: 'Submit', id: 'submit', testable: true },
    // 表单
    { type: 'form', selector: 'form', action: '', method: 'get', fields: [], testable: true }
  ],
  functions: [
    { type: 'form_submission', description: '表單提交功能', priority: 'high' }
  ]
};

const userRequirements = {
  requirements: '重點測試表單填寫功能，包括所有表單欄位的驗證、必填欄位檢查、格式驗證、提交功能等'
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
  console.log('   請在 Cursor 對話中使用 Playwright MCP 工具執行所有測試案例');
  console.log(`   需要執行的測試案例數量: ${testCases.length}`);
  
  // 清理
  await aiTrigger.cleanup();
  
} catch (error) {
  console.error('\n❌ 測試流程失敗:', error);
  console.error(error.stack);
  process.exit(1);
}

