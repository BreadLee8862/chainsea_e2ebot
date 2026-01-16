/**
 * Cursor AI 觸發器模組
 * 通過文件通信方式觸發 Cursor AI 生成測試案例
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

export class CursorAITrigger {
  constructor(workspaceRoot = process.cwd()) {
    this.workspaceRoot = workspaceRoot;
    this.tempDir = path.join(workspaceRoot, 'temp');
    this.triggerFile = path.join(this.tempDir, 'cursor-ai-trigger.json');
    this.resultFile = path.join(this.tempDir, 'ai-generated-test-cases.json');
    this.instructionFile = path.join(this.tempDir, 'cursor-instructions.md');
  }

  /**
   * 觸發 AI 生成測試案例
   * @param {Object} pageStructure - 頁面結構
   * @param {Object} options - 用戶要求選項
   * @returns {Promise<Array>} AI 生成的測試案例
   */
  async triggerAIGeneration(pageStructure, options = {}) {
    console.log('🤖 觸發 Cursor AI 生成測試案例...');
    
    // 確保臨時目錄存在
    await fs.ensureDir(this.tempDir);
    
    // 1. 保存頁面結構
    const structureFile = path.join(this.tempDir, 'page-structure.json');
    await fs.writeJSON(structureFile, pageStructure, { spaces: 2 });
    
    // 2. 創建觸發文件
    const trigger = {
      id: `ai-gen-${Date.now()}`,
      timestamp: new Date().toISOString(),
      status: 'pending',
      action: 'generate-test-cases',
      input: structureFile,
      output: this.resultFile,
      pageStructure: pageStructure,
      options: options,
      prompt: this.buildPrompt(pageStructure, options)
    };
    
    await fs.writeJSON(this.triggerFile, trigger, { spaces: 2 });
    
    // 3. 生成 Cursor 指令文件（供用戶參考，但主要用於自動化）
    await this.generateCursorInstructions(trigger);
    
    console.log('📝 已創建 AI 生成觸發文件');
    console.log(`   觸發文件: ${this.triggerFile}`);
    console.log(`   指令文件: ${this.instructionFile}`);
    
    // 4. 顯示提示並等待
    this.showInstructions();
    
    // 5. 等待 AI 生成完成
    return await this.waitForAIGeneration();
  }

  /**
   * 構建 AI Prompt
   */
  buildPrompt(pageStructure, options) {
    const elementCount = pageStructure.testableElements?.length || 0;
    const functionCount = pageStructure.functions?.length || 0;
    
    return `
# 測試案例生成任務

## 頁面信息
- URL: ${pageStructure.url}
- 標題: ${pageStructure.structure?.title || 'N/A'}
- 可測試元素數量: ${elementCount}
- 頁面功能數量: ${functionCount}

## 用戶要求
${options.requirements || '生成完整的測試案例，包括正面、負面、異常值測試'}

## 任務要求

請分析頁面結構（已保存在 temp/page-structure.json）並生成測試案例。

### 生成要求：
1. **正面測試**：驗證正常功能是否按預期工作
2. **負面測試**：驗證錯誤處理和驗證邏輯
3. **異常值測試**：驗證邊界情況和極端值處理
4. **安全性測試**：如果適用，包括 SQL 注入、XSS 等安全測試
5. **用戶體驗測試**：驗證錯誤訊息清晰度、載入狀態等

### 測試案例格式

每個測試案例必須符合以下 JSON 結構：

\`\`\`json
{
  "id": "unique_test_id",
  "type": "positive|negative|edge|security|ux",
  "element": {
    "type": "input|button|form|link",
    "selector": "css_selector",
    ...
  },
  "description": "測試描述",
  "steps": [
    {
      "action": "navigate|click|fill|clear|submit|verify",
      "target": "selector_or_page",
      "value": "optional_value",
      "check": "verification_type"
    }
  ],
  "expectedResult": "預期結果描述"
}
\`\`\`

### 可用的操作類型：
- \`navigate\`: 導航到頁面
- \`click\`: 點擊元素
- \`fill\`: 填寫輸入框
- \`clear\`: 清空輸入框
- \`submit\`: 提交表單
- \`verify\`: 驗證條件

### 可用的驗證類型：
- \`input_has_value\`: 輸入框有值
- \`validation_error_shown\`: 顯示驗證錯誤
- \`button_is_visible\`: 按鈕可見
- \`button_is_enabled\`: 按鈕可用
- \`form_submitted_successfully\`: 表單提交成功
- \`navigation_successful\`: 導航成功
- \`required_error_shown\`: 必填錯誤顯示

## 輸出要求

請將生成的測試案例保存為 JSON 數組格式到：
\`temp/ai-generated-test-cases.json\`

文件格式：
\`\`\`json
[
  {
    "id": "test_1",
    "type": "positive",
    ...
  },
  ...
]
\`\`\`

## 注意事項

1. 確保每個測試案例都有唯一的 ID
2. 步驟必須清晰明確，可以自動執行
3. 驗證條件必須可檢測
4. 考慮實際用戶使用場景
5. 生成的測試案例應該與規則生成的測試案例互補，不要重複

請開始生成測試案例。
    `.trim();
  }

  /**
   * 生成 Cursor 指令文件
   */
  async generateCursorInstructions(trigger) {
    const instructions = `# Cursor AI 測試案例生成指令

## 自動觸發說明

此文件已由程序自動生成。如果您看到此文件，說明程序正在等待 Cursor AI 生成測試案例。

## 執行步驟

### 方法 1: 自動模式（推薦）

程序會自動檢測並處理。如果程序正在運行，請等待它完成。

### 方法 2: 手動觸發（如果需要）

1. 在 Cursor 對話框中輸入以下指令：

\`\`\`
請讀取 temp/page-structure.json 文件，分析頁面結構並生成完整的測試案例。

要求：
- 生成正面、負面、異常值測試
- 考慮安全性和用戶體驗
- 將結果保存到 temp/ai-generated-test-cases.json

測試案例格式請參考觸發文件中的 prompt。
\`\`\`

2. 等待 Cursor AI 生成完成

3. 確認 temp/ai-generated-test-cases.json 文件已生成

## 文件位置

- 頁面結構: \`temp/page-structure.json\`
- 觸發信息: \`temp/cursor-ai-trigger.json\`
- 輸出文件: \`temp/ai-generated-test-cases.json\`

## 狀態檢查

程序會自動檢測生成結果。如果超過 5 分鐘未完成，程序會使用規則生成的測試案例繼續執行。

---

**提示**: 此過程通常會在 1-3 分鐘內完成。請耐心等待。
    `;
    
    await fs.writeFile(this.instructionFile, instructions, 'utf-8');
  }

  /**
   * 顯示用戶提示
   */
  showInstructions() {
    console.log(`
╔══════════════════════════════════════════════════════════╗
║  🤖 Cursor AI 正在生成測試案例...                       ║
╠══════════════════════════════════════════════════════════╣
║                                                          ║
║  程序已自動觸發 Cursor AI 生成測試案例。                 ║
║                                                          ║
║  如果 Cursor 正在運行，AI 會自動處理。                   ║
║  如果沒有自動處理，請在 Cursor 對話中執行：              ║
║                                                          ║
║  請讀取 temp/page-structure.json 並生成測試案例，       ║
║  保存到 temp/ai-generated-test-cases.json              ║
║                                                          ║
║  程序會自動等待並檢測結果...                            ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
    `);
  }

  /**
   * 等待 AI 生成完成
   */
  async waitForAIGeneration(timeout = 300000) {
    const startTime = Date.now();
    const checkInterval = 3000; // 每3秒檢查一次
    let lastSize = 0;
    let stableCount = 0;

    console.log('⏳ 等待 Cursor AI 生成測試案例...');
    console.log(`   超時時間: ${timeout / 1000} 秒`);

    while (Date.now() - startTime < timeout) {
      if (await fs.pathExists(this.resultFile)) {
        try {
          // 檢查文件是否還在寫入（通過文件大小變化）
          const stats = await fs.stat(this.resultFile);
          const currentSize = stats.size;
          
          if (currentSize === lastSize) {
            stableCount++;
          } else {
            stableCount = 0;
            lastSize = currentSize;
          }

          // 如果文件大小穩定超過3次檢查（9秒），認為寫入完成
          if (stableCount >= 3) {
            const content = await fs.readFile(this.resultFile, 'utf-8');
            
            // 嘗試解析 JSON
            try {
              const testCases = JSON.parse(content);
              
              if (Array.isArray(testCases) && testCases.length > 0) {
                // 更新觸發狀態
                const trigger = await fs.readJSON(this.triggerFile);
                trigger.status = 'completed';
                trigger.completedAt = new Date().toISOString();
                trigger.testCaseCount = testCases.length;
                await fs.writeJSON(this.triggerFile, trigger, { spaces: 2 });
                
                console.log(`✅ AI 生成完成！共生成 ${testCases.length} 個測試案例`);
                return testCases;
              }
            } catch (parseError) {
              // JSON 可能還在寫入中，繼續等待
              console.log('   ⏳ 文件正在寫入中...');
            }
          } else {
            console.log('   ⏳ 檢測到文件變化，等待寫入完成...');
          }
        } catch (error) {
          // 文件可能還在寫入中
        }
      } else {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        process.stdout.write(`\r   ⏳ 等待中... (${elapsed}s)`);
      }

      await new Promise(resolve => setTimeout(resolve, checkInterval));
    }

    // 超時處理
    console.log('\n⚠️  等待 AI 生成超時');
    
    // 檢查是否有部分結果
    if (await fs.pathExists(this.resultFile)) {
      try {
        const content = await fs.readFile(this.resultFile, 'utf-8');
        const testCases = JSON.parse(content);
        if (Array.isArray(testCases) && testCases.length > 0) {
          console.log(`✅ 使用已生成的部分結果（${testCases.length} 個測試案例）`);
          return testCases;
        }
      } catch (error) {
        // 忽略解析錯誤
      }
    }

    throw new Error('AI 生成超時，且未找到有效結果');
  }

  /**
   * 檢查是否有待處理的 AI 生成任務
   */
  async hasPendingGeneration() {
    if (!(await fs.pathExists(this.triggerFile))) {
      return false;
    }

    const trigger = await fs.readJSON(this.triggerFile);
    return trigger.status === 'pending';
  }

  /**
   * 清理臨時文件
   */
  async cleanup() {
    try {
      if (await fs.pathExists(this.triggerFile)) {
        await fs.remove(this.triggerFile);
      }
      if (await fs.pathExists(this.instructionFile)) {
        await fs.remove(this.instructionFile);
      }
    } catch (error) {
      // 忽略清理錯誤
    }
  }
}

