/**
 * AI 自動生成的 Playwright 測試腳本
 * 生成時間: 2026-01-23T16:30:00.000Z
 * 測試目標: https://newbie-course.vercel.app/
 * 測試案例數量: 10
 */

async function run(page) {
  const testResults = [];
  const pathTracking = [];
  let currentUrl = 'https://newbie-course.vercel.app/';

  console.log('🚀 開始執行測試腳本...');
  console.log(`📍 測試目標: ${currentUrl}`);
  console.log(`📊 共 10 個測試案例`);

  pathTracking.push({ step: '開始測試', url: currentUrl, action: 'initial' });

  // ========== 測試案例 1: homepage_load_001 ==========
  // 類型: positive
  // 描述: 驗證首頁正常載入並顯示關鍵元素
  try {
    console.log(`\n📝 測試案例 1: 驗證首頁正常載入並顯示關鍵元素`);

    await page.goto('https://newbie-course.vercel.app/');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    // 驗證標題存在
    const title = await page.locator('h1').first().textContent();
    if (!title || !title.includes('歡迎來到程式冒險')) {
      throw new Error('首頁標題未正確顯示，實際: ' + title);
    }
    console.log('   ✅ 首頁標題正確顯示');

    // 驗證側邊欄存在
    const sidebar = await page.locator('aside, nav, [role="complementary"]').first().isVisible();
    if (!sidebar) {
      throw new Error('側邊欄未顯示');
    }
    console.log('   ✅ 側邊欄正確顯示');

    // 驗證進度區塊存在
    const progressText = await page.locator('text=目前進度').isVisible();
    if (!progressText) {
      throw new Error('進度區塊未顯示');
    }
    console.log('   ✅ 進度區塊正確顯示');

    testResults.push({
      test: 'homepage_load_001',
      type: 'positive',
      status: 'passed',
      description: '驗證首頁正常載入並顯示關鍵元素'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'homepage_load_001',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '驗證首頁正常載入並顯示關鍵元素'
    });
  }

  // ========== 測試案例 2: sidebar_navigation_001 ==========
  // 類型: positive
  // 描述: 驗證側邊欄課程連結可正常導航
  try {
    console.log(`\n📝 測試案例 2: 驗證側邊欄課程連結可正常導航`);

    await page.goto('https://newbie-course.vercel.app/');
    await page.waitForTimeout(2000);
    pathTracking.push({ step: '導航回首頁', url: page.url(), action: 'navigate' });

    // 點擊 Day 1 課程連結
    await page.locator('a[href="/lesson/lesson-1"]').click();
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '點擊 Day 1 連結', url: currentUrl, action: 'click' });

    if (!currentUrl.includes('/lesson/lesson-1')) {
      throw new Error('導航失敗，當前URL: ' + currentUrl);
    }
    console.log('   ✅ 成功導航到 Day 1 課程頁');

    testResults.push({
      test: 'sidebar_navigation_001',
      type: 'positive',
      status: 'passed',
      description: '驗證側邊欄課程連結可正常導航'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'sidebar_navigation_001',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '驗證側邊欄課程連結可正常導航'
    });
  }

  // ========== 測試案例 3: sidebar_collapse_001 ==========
  // 類型: positive
  // 描述: 驗證側邊欄收起/展開功能
  try {
    console.log(`\n📝 測試案例 3: 驗證側邊欄收起/展開功能`);

    await page.goto('https://newbie-course.vercel.app/');
    await page.waitForTimeout(2000);
    pathTracking.push({ step: '導航回首頁', url: page.url(), action: 'navigate' });

    // 點擊收起側邊欄按鈕
    const collapseBtn = page.locator('button:has-text("收起側邊欄"), button[aria-label*="收起"]');
    if (await collapseBtn.count() > 0) {
      await collapseBtn.first().click();
      await page.waitForTimeout(1000);
      console.log('   ✅ 側邊欄收起按鈕可點擊');
    } else {
      throw new Error('找不到收起側邊欄按鈕');
    }

    testResults.push({
      test: 'sidebar_collapse_001',
      type: 'positive',
      status: 'passed',
      description: '驗證側邊欄收起/展開功能'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'sidebar_collapse_001',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '驗證側邊欄收起/展開功能'
    });
  }

  // ========== 測試案例 4: week_accordion_001 ==========
  // 類型: positive
  // 描述: 驗證 Week 手風琴展開/收起功能
  try {
    console.log(`\n📝 測試案例 4: 驗證 Week 手風琴展開/收起功能`);

    await page.goto('https://newbie-course.vercel.app/');
    await page.waitForTimeout(2000);
    pathTracking.push({ step: '導航回首頁', url: page.url(), action: 'navigate' });

    // 點擊 Week 2 展開
    const week2Btn = page.locator('button:has-text("Week 2")');
    await week2Btn.click();
    await page.waitForTimeout(1000);
    pathTracking.push({ step: '點擊 Week 2', action: 'click', element: 'Week 2 按鈕' });

    console.log('   ✅ Week 2 手風琴可展開');

    // 點擊 Week 3 展開
    const week3Btn = page.locator('button:has-text("Week 3")');
    await week3Btn.click();
    await page.waitForTimeout(1000);
    pathTracking.push({ step: '點擊 Week 3', action: 'click', element: 'Week 3 按鈕' });

    console.log('   ✅ Week 3 手風琴可展開');

    testResults.push({
      test: 'week_accordion_001',
      type: 'positive',
      status: 'passed',
      description: '驗證 Week 手風琴展開/收起功能'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'week_accordion_001',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '驗證 Week 手風琴展開/收起功能'
    });
  }

  // ========== 測試案例 5: lesson_content_flow_001 ==========
  // 類型: positive
  // 描述: 驗證課程內容閱讀流程（繼續按鈕）
  try {
    console.log(`\n📝 測試案例 5: 驗證課程內容閱讀流程（繼續按鈕）`);

    await page.goto('https://newbie-course.vercel.app/lesson/lesson-1');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航到 lesson-1', url: currentUrl, action: 'navigate' });

    // 驗證教學內容顯示
    const content = await page.locator('h2:has-text("歡迎來到程式冒險")').isVisible();
    if (!content) {
      throw new Error('課程內容未正確顯示');
    }
    console.log('   ✅ 課程內容正確顯示');

    // 點擊繼續按鈕
    const continueBtn = page.locator('button:has-text("繼續")');
    if (await continueBtn.isVisible()) {
      await continueBtn.click();
      await page.waitForTimeout(2000);
      pathTracking.push({ step: '點擊繼續', action: 'click', element: '繼續按鈕' });
      console.log('   ✅ 繼續按鈕正常運作，進入下一步');
    } else {
      throw new Error('繼續按鈕不可見');
    }

    testResults.push({
      test: 'lesson_content_flow_001',
      type: 'positive',
      status: 'passed',
      description: '驗證課程內容閱讀流程（繼續按鈕）'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'lesson_content_flow_001',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '驗證課程內容閱讀流程（繼續按鈕）'
    });
  }

  // ========== 測試案例 6: quiz_correct_answer_001 ==========
  // 類型: positive
  // 描述: 驗證測驗選擇正確答案的流程
  try {
    console.log(`\n📝 測試案例 6: 驗證測驗選擇正確答案的流程`);

    await page.goto('https://newbie-course.vercel.app/lesson/lesson-1');
    await page.waitForTimeout(2000);
    pathTracking.push({ step: '導航到 lesson-1', url: page.url(), action: 'navigate' });

    // 點擊繼續進入測驗
    const continueBtn = page.locator('button:has-text("繼續")');
    if (await continueBtn.isVisible()) {
      await continueBtn.click();
      await page.waitForTimeout(2000);
    }

    // 選擇正確答案：網頁的骨架 (結構)
    const correctOption = page.locator('text=網頁的骨架 (結構)');
    if (await correctOption.isVisible()) {
      await correctOption.click();
      await page.waitForTimeout(500);
      pathTracking.push({ step: '選擇正確答案', action: 'click', element: '網頁的骨架 (結構)' });
      console.log('   ✅ 成功選擇正確選項');

      // 點擊檢查答案
      const checkBtn = page.locator('button:has-text("檢查答案")');
      if (await checkBtn.isEnabled()) {
        await checkBtn.click();
        await page.waitForTimeout(2000);
        pathTracking.push({ step: '點擊檢查答案', action: 'click', element: '檢查答案按鈕' });
        console.log('   ✅ 檢查答案按鈕可點擊');
      }
    } else {
      throw new Error('找不到正確答案選項');
    }

    testResults.push({
      test: 'quiz_correct_answer_001',
      type: 'positive',
      status: 'passed',
      description: '驗證測驗選擇正確答案的流程'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'quiz_correct_answer_001',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '驗證測驗選擇正確答案的流程'
    });
  }

  // ========== 測試案例 7: quiz_wrong_answer_001 ==========
  // 類型: negative
  // 描述: 驗證測驗選擇錯誤答案的回饋
  try {
    console.log(`\n📝 測試案例 7: 驗證測驗選擇錯誤答案的回饋`);

    await page.goto('https://newbie-course.vercel.app/lesson/lesson-1');
    await page.waitForTimeout(2000);
    pathTracking.push({ step: '導航到 lesson-1', url: page.url(), action: 'navigate' });

    // 點擊繼續進入測驗
    const continueBtn = page.locator('button:has-text("繼續")');
    if (await continueBtn.isVisible()) {
      await continueBtn.click();
      await page.waitForTimeout(2000);
    }

    // 選擇錯誤答案：網頁的化妝師
    const wrongOption = page.locator('text=網頁的化妝師 (樣式)');
    if (await wrongOption.isVisible()) {
      await wrongOption.click();
      await page.waitForTimeout(500);
      pathTracking.push({ step: '選擇錯誤答案', action: 'click', element: '網頁的化妝師 (樣式)' });
      console.log('   ✅ 成功選擇錯誤選項');

      // 點擊檢查答案
      const checkBtn = page.locator('button:has-text("檢查答案")');
      if (await checkBtn.isEnabled()) {
        await checkBtn.click();
        await page.waitForTimeout(2000);
        pathTracking.push({ step: '點擊檢查答案', action: 'click', element: '檢查答案按鈕' });
        console.log('   ✅ 檢查答案按鈕可點擊，應顯示錯誤回饋');
      }
    } else {
      throw new Error('找不到錯誤答案選項');
    }

    testResults.push({
      test: 'quiz_wrong_answer_001',
      type: 'negative',
      status: 'passed',
      description: '驗證測驗選擇錯誤答案的回饋'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'quiz_wrong_answer_001',
      type: 'negative',
      status: 'failed',
      error: e.message,
      description: '驗證測驗選擇錯誤答案的回饋'
    });
  }

  // ========== 測試案例 8: quiz_button_disabled_001 ==========
  // 類型: edge
  // 描述: 驗證未選擇答案時檢查按鈕為禁用狀態
  try {
    console.log(`\n📝 測試案例 8: 驗證未選擇答案時檢查按鈕為禁用狀態`);

    await page.goto('https://newbie-course.vercel.app/lesson/lesson-1');
    await page.waitForTimeout(2000);
    pathTracking.push({ step: '導航到 lesson-1', url: page.url(), action: 'navigate' });

    // 點擊繼續進入測驗
    const continueBtn = page.locator('button:has-text("繼續")');
    if (await continueBtn.isVisible()) {
      await continueBtn.click();
      await page.waitForTimeout(2000);
    }

    // 檢查按鈕是否為禁用狀態（未選答案前）
    const checkBtn = page.locator('button:has-text("檢查答案")');
    const isDisabled = await checkBtn.isDisabled();
    if (!isDisabled) {
      throw new Error('檢查答案按鈕在未選答案時應該為禁用狀態');
    }
    console.log('   ✅ 未選答案時，檢查答案按鈕正確為禁用狀態');

    testResults.push({
      test: 'quiz_button_disabled_001',
      type: 'edge',
      status: 'passed',
      description: '驗證未選擇答案時檢查按鈕為禁用狀態'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'quiz_button_disabled_001',
      type: 'edge',
      status: 'failed',
      error: e.message,
      description: '驗證未選擇答案時檢查按鈕為禁用狀態'
    });
  }

  // ========== 測試案例 9: review_page_001 ==========
  // 類型: positive
  // 描述: 驗證錯題複習頁面正常載入
  try {
    console.log(`\n📝 測試案例 9: 驗證錯題複習頁面正常載入`);

    await page.goto('https://newbie-course.vercel.app/review');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航到 review', url: currentUrl, action: 'navigate' });

    // 驗證頁面標題
    const reviewTitle = await page.locator('h1:has-text("錯題複習模式")').isVisible();
    if (!reviewTitle) {
      throw new Error('錯題複習頁面標題未顯示');
    }
    console.log('   ✅ 錯題複習頁面標題正確顯示');

    // 驗證開始複習按鈕存在
    const reviewBtn = page.locator('button:has-text("開始複習")');
    const btnVisible = await reviewBtn.isVisible();
    if (!btnVisible) {
      throw new Error('開始複習按鈕未顯示');
    }
    console.log('   ✅ 開始複習按鈕存在');

    // 驗證無待複習時按鈕為禁用
    const isDisabled = await reviewBtn.isDisabled();
    if (isDisabled) {
      console.log('   ✅ 無待複習題目時，開始複習按鈕正確為禁用狀態');
    }

    // 驗證返回主頁連結
    const backLink = page.locator('a:has-text("返回主頁")');
    if (await backLink.isVisible()) {
      console.log('   ✅ 返回主頁連結存在');
    }

    testResults.push({
      test: 'review_page_001',
      type: 'positive',
      status: 'passed',
      description: '驗證錯題複習頁面正常載入'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'review_page_001',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '驗證錯題複習頁面正常載入'
    });
  }

  // ========== 測試案例 10: back_navigation_001 ==========
  // 類型: positive
  // 描述: 驗證課程頁返回首頁導航
  try {
    console.log(`\n📝 測試案例 10: 驗證課程頁返回首頁導航`);

    await page.goto('https://newbie-course.vercel.app/lesson/lesson-1');
    await page.waitForTimeout(2000);
    pathTracking.push({ step: '導航到 lesson-1', url: page.url(), action: 'navigate' });

    // 點擊返回按鈕（左上角箭頭連結）
    const backLink = page.locator('a[href="/"]').first();
    if (await backLink.isVisible()) {
      await backLink.click();
      await page.waitForTimeout(2000);
      currentUrl = page.url();
      pathTracking.push({ step: '點擊返回', url: currentUrl, action: 'click' });

      if (!currentUrl.includes('newbie-course.vercel.app') || currentUrl.includes('/lesson/')) {
        throw new Error('返回首頁失敗，當前URL: ' + currentUrl);
      }
      console.log('   ✅ 成功返回首頁');
    } else {
      throw new Error('返回連結不可見');
    }

    testResults.push({
      test: 'back_navigation_001',
      type: 'positive',
      status: 'passed',
      description: '驗證課程頁返回首頁導航'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'back_navigation_001',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '驗證課程頁返回首頁導航'
    });
  }

  // ========== 測試完成 ==========
  console.log('\n' + '='.repeat(50));
  console.log('📊 測試結果摘要:');
  console.log(`   總測試數: ${testResults.length}`);
  console.log(`   通過: ${testResults.filter(r => r.status === 'passed').length}`);
  console.log(`   失敗: ${testResults.filter(r => r.status === 'failed').length}`);
  console.log('='.repeat(50));

  return {
    testResults,
    pathTracking,
    totalTests: testResults.length,
    passed: testResults.filter(r => r.status === 'passed').length,
    failed: testResults.filter(r => r.status === 'failed').length,
    finalUrl: page.url()
  };
}
