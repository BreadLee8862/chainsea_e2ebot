/**
 * 使用 AITestRobot 完整流程测试表单页面
 * 确保所有生成的测试案例都被执行
 */

import { AITestRobot } from './src/index.js';

const url = 'https://demoqa.com/automation-practice-form?utm_source=chatgpt.com';
const userRequirements = {
  requirements: '重點測試表單填寫功能，包括所有表單欄位的驗證、必填欄位檢查、格式驗證、提交功能等'
};

console.log('🤖 開始執行 AI 測試機器人完整流程');
console.log('='.repeat(50));
console.log(`📝 用戶要求: ${userRequirements.requirements}`);
console.log(`🌐 測試目標: ${url}`);
console.log('='.repeat(50));

try {
  const robot = new AITestRobot();
  const result = await robot.run(url, userRequirements);
  
  if (result.success) {
    console.log('\n' + '='.repeat(50));
    console.log('✅ 測試流程完成！');
    console.log(`📊 測試報告: ${result.reportPath}`);
    console.log(`📝 測試案例記錄: ${result.recordPath}`);
    console.log(`📈 測試案例總數: ${result.testCases.length}`);
    console.log(`✅ 通過: ${result.testResults.summary.passed}`);
    console.log(`❌ 失敗: ${result.testResults.summary.failed}`);
    console.log(`📊 通過率: ${result.testResults.summary.passRate}`);
    
    // 顯示執行完整性驗證
    if (result.testResults.summary.validation) {
      const validation = result.testResults.summary.validation;
      if (validation.allExecuted) {
        console.log(`\n✅ 驗證通過：所有 ${validation.totalGenerated} 個測試案例都已執行`);
      } else {
        console.warn(`\n⚠️  警告：有 ${validation.missingCount} 個測試案例未執行！`);
        console.warn(`   未執行的測試案例 ID: ${validation.missingIds.join(', ')}`);
      }
    }
    
    console.log('='.repeat(50));
  } else {
    console.error('\n❌ 測試流程失敗:', result.error);
    process.exit(1);
  }
} catch (error) {
  console.error('\n❌ 測試流程失敗:', error);
  console.error(error.stack);
  process.exit(1);
}

