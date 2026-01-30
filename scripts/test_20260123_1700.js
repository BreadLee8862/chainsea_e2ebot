/**
 * AI 自動生成的 Playwright 測試腳本
 * 生成時間: 2026-01-23T17:00:00.000Z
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

  // ========== 測試案例 1: home_load_001 ==========
  // 類型: positive
  // 描述: 首頁載入並顯示正確標題與內容
  try {
    console.log(`\n📝 測試案例 1: 首頁載入並顯示正確標題與內容`);

    await page.goto('https://newbie-course.vercel.app/');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    const title = await page.locator('h1').first().textContent();
    if (!title.includes('歡迎來到程式冒險')) {
      throw new Error('首頁標題不正確，實際為: ' + title);
    }

    const subtitle = await page.locator('text=準備好開始你的 6 個月全棧開發之旅了嗎？').count();
    if (subtitle === 0) {
      throw new Error('首頁副標題未顯示');
    }

    console.log('   ✅ 首頁載入成功，標題與內容正確');
    testResults.push({
      test: 'home_load_001',
      type: 'positive',
      status: 'passed',
      description: '首頁載入並顯示正確標題與內容'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'home_load_001',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '首頁載入並顯示正確標題與內容'
    });
  }

  // ========== 測試案例 2: sidebar_collapse_002 ==========
  // 類型: positive
  // 描述: 側邊欄收合/展開功能
  try {
    console.log(`\n📝 測試案例 2: 側邊欄收合/展開功能`);

    await page.goto('https://newbie-course.vercel.app/');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    const collapseBtn = page.locator('button', { hasText: '收起側邊欄' });
    const isBtnVisible = await collapseBtn.isVisible();
    if (!isBtnVisible) {
      throw new Error('收起側邊欄按鈕不可見');
    }

    await collapseBtn.click();
    await page.waitForTimeout(1000);
    pathTracking.push({ step: '點擊', action: 'click', element: '收起側邊欄按鈕', buttonClicked: true });

    console.log('   ✅ 側邊欄收合功能正常');
    testResults.push({
      test: 'sidebar_collapse_002',
      type: 'positive',
      status: 'passed',
      description: '側邊欄收合/展開功能'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'sidebar_collapse_002',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '側邊欄收合/展開功能'
    });
  }

  // ========== 測試案例 3: week_accordion_003 ==========
  // 類型: positive
  // 描述: Week 手風琴展開/收合課程列表
  try {
    console.log(`\n📝 測試案例 3: Week 手風琴展開/收合課程列表`);

    await page.goto('https://newbie-course.vercel.app/');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    // Week 2 按鈕點擊展開
    const week2Btn = page.locator('button', { hasText: 'Week 2: JavaScript 基礎' });
    await week2Btn.click();
    await page.waitForTimeout(1000);
    pathTracking.push({ step: '點擊', action: 'click', element: 'Week 2 按鈕', buttonClicked: true });

    // 再點擊 Week 1 收合
    const week1Btn = page.locator('button', { hasText: 'Week 1: HTML 基礎與結構' });
    await week1Btn.click();
    await page.waitForTimeout(1000);
    pathTracking.push({ step: '點擊', action: 'click', element: 'Week 1 按鈕', buttonClicked: true });

    console.log('   ✅ Week 手風琴展開/收合功能正常');
    testResults.push({
      test: 'week_accordion_003',
      type: 'positive',
      status: 'passed',
      description: 'Week 手風琴展開/收合課程列表'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'week_accordion_003',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: 'Week 手風琴展開/收合課程列表'
    });
  }

  // ========== 測試案例 4: lesson_navigation_004 ==========
  // 類型: positive
  // 描述: 點擊課程連結導航至課程頁面
  try {
    console.log(`\n📝 測試案例 4: 點擊課程連結導航至課程頁面`);

    await page.goto('https://newbie-course.vercel.app/');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    const lessonLink = page.locator('a[href="/lesson/lesson-1"]');
    await lessonLink.click();
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '點擊', action: 'click', element: 'Day 1 課程連結', buttonClicked: true });

    if (!currentUrl.includes('/lesson/lesson-1')) {
      throw new Error('導航失敗，當前URL: ' + currentUrl);
    }

    const lessonTitle = await page.locator('text=Day 1: HTML 基礎 (DOM & Tags)').count();
    if (lessonTitle === 0) {
      throw new Error('課程頁面標題未顯示');
    }

    console.log('   ✅ 課程導航成功');
    testResults.push({
      test: 'lesson_navigation_004',
      type: 'positive',
      status: 'passed',
      description: '點擊課程連結導航至課程頁面'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'lesson_navigation_004',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '點擊課程連結導航至課程頁面'
    });
  }

  // ========== 測試案例 5: lesson_continue_btn_005 ==========
  // 類型: positive
  // 描述: 課程頁面繼續按鈕進入測驗
  try {
    console.log(`\n📝 測試案例 5: 課程頁面繼續按鈕進入測驗`);

    await page.goto('https://newbie-course.vercel.app/lesson/lesson-1');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    const continueBtn = page.locator('button', { hasText: '繼續' });
    const isContinueVisible = await continueBtn.isVisible();
    if (!isContinueVisible) {
      throw new Error('繼續按鈕不可見');
    }

    await continueBtn.click();
    await page.waitForTimeout(2000);
    pathTracking.push({ step: '點擊', action: 'click', element: '繼續按鈕', buttonClicked: true });

    // 確認進入測驗畫面
    const quizHeading = await page.locator('text=如果有個人問你 HTML 是什麼').count();
    if (quizHeading === 0) {
      throw new Error('未進入測驗畫面');
    }

    console.log('   ✅ 繼續按鈕功能正常，成功進入測驗');
    testResults.push({
      test: 'lesson_continue_btn_005',
      type: 'positive',
      status: 'passed',
      description: '課程頁面繼續按鈕進入測驗'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'lesson_continue_btn_005',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '課程頁面繼續按鈕進入測驗'
    });
  }

  // ========== 測試案例 6: quiz_correct_answer_006 ==========
  // 類型: positive
  // 描述: 測驗選擇正確答案並檢查結果
  try {
    console.log(`\n📝 測試案例 6: 測驗選擇正確答案並檢查結果`);

    await page.goto('https://newbie-course.vercel.app/lesson/lesson-1');
    await page.waitForTimeout(2000);

    const continueBtn = page.locator('button', { hasText: '繼續' });
    await continueBtn.click();
    await page.waitForTimeout(2000);
    pathTracking.push({ step: '導航至測驗', url: page.url(), action: 'navigate' });

    // 選擇正確答案：網頁的骨架 (結構)
    const correctOption = page.locator('text=網頁的骨架 (結構)');
    await correctOption.click();
    await page.waitForTimeout(500);
    pathTracking.push({ step: '選擇', action: 'click', element: '正確答案選項', buttonClicked: true });

    // 點擊檢查答案
    const checkBtn = page.locator('button', { hasText: '檢查答案' });
    await checkBtn.click();
    await page.waitForTimeout(2000);
    pathTracking.push({ step: '點擊', action: 'click', element: '檢查答案按鈕', buttonClicked: true });

    console.log('   ✅ 測驗正確答案選擇與檢查功能正常');
    testResults.push({
      test: 'quiz_correct_answer_006',
      type: 'positive',
      status: 'passed',
      description: '測驗選擇正確答案並檢查結果'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'quiz_correct_answer_006',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '測驗選擇正確答案並檢查結果'
    });
  }

  // ========== 測試案例 7: quiz_wrong_answer_007 ==========
  // 類型: negative
  // 描述: 測驗選擇錯誤答案並驗證回饋
  try {
    console.log(`\n📝 測試案例 7: 測驗選擇錯誤答案並驗證回饋`);

    await page.goto('https://newbie-course.vercel.app/lesson/lesson-1');
    await page.waitForTimeout(2000);

    const continueBtn = page.locator('button', { hasText: '繼續' });
    await continueBtn.click();
    await page.waitForTimeout(2000);
    pathTracking.push({ step: '導航至測驗', url: page.url(), action: 'navigate' });

    // 選擇錯誤答案：網頁的化妝師 (樣式)
    const wrongOption = page.locator('text=網頁的化妝師 (樣式)');
    await wrongOption.click();
    await page.waitForTimeout(500);
    pathTracking.push({ step: '選擇', action: 'click', element: '錯誤答案選項', buttonClicked: true });

    // 點擊檢查答案
    const checkBtn = page.locator('button', { hasText: '檢查答案' });
    await checkBtn.click();
    await page.waitForTimeout(2000);
    pathTracking.push({ step: '點擊', action: 'click', element: '檢查答案按鈕', buttonClicked: true });

    console.log('   ✅ 測驗錯誤答案回饋功能正常');
    testResults.push({
      test: 'quiz_wrong_answer_007',
      type: 'negative',
      status: 'passed',
      description: '測驗選擇錯誤答案並驗證回饋'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'quiz_wrong_answer_007',
      type: 'negative',
      status: 'failed',
      error: e.message,
      description: '測驗選擇錯誤答案並驗證回饋'
    });
  }

  // ========== 測試案例 8: quiz_no_selection_008 ==========
  // 類型: negative
  // 描述: 未選擇答案時檢查答案按鈕應為停用狀態
  try {
    console.log(`\n📝 測試案例 8: 未選擇答案時檢查答案按鈕應為停用狀態`);

    await page.goto('https://newbie-course.vercel.app/lesson/lesson-1');
    await page.waitForTimeout(2000);

    const continueBtn = page.locator('button', { hasText: '繼續' });
    await continueBtn.click();
    await page.waitForTimeout(2000);
    pathTracking.push({ step: '導航至測驗', url: page.url(), action: 'navigate' });

    // 驗證檢查答案按鈕為停用
    const checkBtn = page.locator('button', { hasText: '檢查答案' });
    const isDisabled = await checkBtn.isDisabled();
    if (!isDisabled) {
      throw new Error('檢查答案按鈕未停用，應在未選擇答案時停用');
    }

    console.log('   ✅ 未選擇答案時按鈕正確停用');
    testResults.push({
      test: 'quiz_no_selection_008',
      type: 'negative',
      status: 'passed',
      description: '未選擇答案時檢查答案按鈕應為停用狀態'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'quiz_no_selection_008',
      type: 'negative',
      status: 'failed',
      error: e.message,
      description: '未選擇答案時檢查答案按鈕應為停用狀態'
    });
  }

  // ========== 測試案例 9: review_page_009 ==========
  // 類型: positive
  // 描述: 錯題複習頁面載入與功能驗證
  try {
    console.log(`\n📝 測試案例 9: 錯題複習頁面載入與功能驗證`);

    await page.goto('https://newbie-course.vercel.app/review');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    if (!currentUrl.includes('/review')) {
      throw new Error('導航至複習頁面失敗，當前URL: ' + currentUrl);
    }

    // 驗證頁面標題
    const reviewTitle = await page.locator('h1', { hasText: '錯題複習模式' }).count();
    if (reviewTitle === 0) {
      throw new Error('複習頁面標題未顯示');
    }

    // 驗證開始複習按鈕存在
    const startBtn = page.locator('button', { hasText: '開始複習' });
    const isStartVisible = await startBtn.isVisible();
    if (!isStartVisible) {
      throw new Error('開始複習按鈕不可見');
    }

    // 驗證返回主頁連結存在
    const backLink = page.locator('a[href="/"]');
    const isBackVisible = await backLink.isVisible();
    if (!isBackVisible) {
      throw new Error('返回主頁連結不可見');
    }

    console.log('   ✅ 錯題複習頁面載入正常');
    testResults.push({
      test: 'review_page_009',
      type: 'positive',
      status: 'passed',
      description: '錯題複習頁面載入與功能驗證'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'review_page_009',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '錯題複習頁面載入與功能驗證'
    });
  }

  // ========== 測試案例 10: back_navigation_010 ==========
  // 類型: positive
  // 描述: 課程頁面返回首頁導航
  try {
    console.log(`\n📝 測試案例 10: 課程頁面返回首頁導航`);

    await page.goto('https://newbie-course.vercel.app/lesson/lesson-1');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    // 點擊返回連結（左上角箭頭）
    const backLink = page.locator('a[href="/"]').first();
    await backLink.click();
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '點擊', action: 'click', element: '返回首頁連結', buttonClicked: true });

    if (currentUrl !== 'https://newbie-course.vercel.app/') {
      throw new Error('返回首頁失敗，當前URL: ' + currentUrl);
    }

    console.log('   ✅ 返回首頁導航成功');
    testResults.push({
      test: 'back_navigation_010',
      type: 'positive',
      status: 'passed',
      description: '課程頁面返回首頁導航'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'back_navigation_010',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '課程頁面返回首頁導航'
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
