/**
 * AI 自動生成的 Playwright 測試腳本
 * 生成時間: 2026-01-23T16:00:00.000Z
 * 測試目標: https://practicetestautomation.com/practice-test-table/
 * 測試案例數量: 8
 */

async function run(page) {
  const testResults = [];
  const pathTracking = [];
  let currentUrl = 'https://practicetestautomation.com/practice-test-table/';

  console.log('🚀 開始執行測試腳本...');
  console.log(`📍 測試目標: ${currentUrl}`);
  console.log(`📊 共 8 個測試案例`);

  pathTracking.push({ step: '開始測試', url: currentUrl, action: 'initial' });

  // ========== 測試案例 1: language_filter_java ==========
  // 類型: positive
  // 描述: 語言篩選器 - 選擇 Java 後僅顯示 Java 課程
  try {
    console.log(`\n📝 測試案例 1: 語言篩選器 - 選擇 Java 後僅顯示 Java 課程`);

    await page.goto('https://practicetestautomation.com/practice-test-table/');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    // 選擇 Java radio button
    await page.locator('input[type="radio"][value="Java"]').check();
    await page.waitForTimeout(1000);
    pathTracking.push({ step: '選擇語言', action: 'click', element: 'radio Java' });

    // 驗證表格中僅顯示 Java 課程
    const visibleRows = await page.locator('table tbody tr:visible').all();
    let allJava = true;
    for (const row of visibleRows) {
      const isVisible = await row.isVisible();
      if (isVisible) {
        const langCell = await row.locator('td:nth-child(3)').textContent();
        if (langCell.trim() !== 'Java' && langCell.trim() !== 'Any') {
          allJava = false;
          break;
        }
      }
    }

    if (!allJava) {
      throw new Error('篩選後仍有非 Java 課程顯示');
    }

    console.log('   ✅ 通過：僅顯示 Java 課程');
    testResults.push({
      test: 'language_filter_java',
      type: 'positive',
      status: 'passed',
      description: '語言篩選器 - 選擇 Java 後僅顯示 Java 課程'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'language_filter_java',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '語言篩選器 - 選擇 Java 後僅顯示 Java 課程'
    });
  }

  // ========== 測試案例 2: level_filter_beginner ==========
  // 類型: positive
  // 描述: 級別篩選器 - 僅勾選 Beginner 後只顯示初級課程
  try {
    console.log(`\n📝 測試案例 2: 級別篩選器 - 僅勾選 Beginner 後只顯示初級課程`);

    await page.goto('https://practicetestautomation.com/practice-test-table/');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    // 取消勾選 Intermediate 和 Advanced
    const intermediateCheckbox = page.locator('input[type="checkbox"]').nth(1);
    const advancedCheckbox = page.locator('input[type="checkbox"]').nth(2);
    await intermediateCheckbox.uncheck();
    await page.waitForTimeout(500);
    await advancedCheckbox.uncheck();
    await page.waitForTimeout(1000);
    pathTracking.push({ step: '取消勾選', action: 'uncheck', element: 'Intermediate, Advanced' });

    // 驗證僅顯示 Beginner 課程
    const rows = await page.locator('table tbody tr').all();
    let allBeginner = true;
    for (const row of rows) {
      const isVisible = await row.isVisible();
      if (isVisible) {
        const levelCell = await row.locator('td:nth-child(4)').textContent();
        if (levelCell.trim() !== 'Beginner') {
          allBeginner = false;
          break;
        }
      }
    }

    if (!allBeginner) {
      throw new Error('篩選後仍有非 Beginner 課程顯示');
    }

    console.log('   ✅ 通過：僅顯示 Beginner 課程');
    testResults.push({
      test: 'level_filter_beginner',
      type: 'positive',
      status: 'passed',
      description: '級別篩選器 - 僅勾選 Beginner 後只顯示初級課程'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'level_filter_beginner',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '級別篩選器 - 僅勾選 Beginner 後只顯示初級課程'
    });
  }

  // ========== 測試案例 3: min_enrollments_10000 ==========
  // 類型: positive
  // 描述: 最低註冊數篩選器 - 設為 10,000+ 後僅顯示高註冊課程
  try {
    console.log(`\n📝 測試案例 3: 最低註冊數篩選器 - 設為 10,000+ 後僅顯示高註冊課程`);

    await page.goto('https://practicetestautomation.com/practice-test-table/');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    // 點擊 Min enrollments dropdown
    await page.locator('button:has-text("Any")').first().click();
    await page.waitForTimeout(1000);

    // 選擇 10,000+ 選項
    const option10k = page.locator('button:has-text("10,000+"), li:has-text("10,000+"), [role="option"]:has-text("10,000+")').first();
    await option10k.click();
    await page.waitForTimeout(1000);
    pathTracking.push({ step: '選擇最低註冊數', action: 'select', element: '10,000+' });

    // 驗證所有可見行的註冊數 >= 10000
    const rows = await page.locator('table tbody tr').all();
    let allAbove10k = true;
    for (const row of rows) {
      const isVisible = await row.isVisible();
      if (isVisible) {
        const enrollText = await row.locator('td:nth-child(5)').textContent();
        const enrollNum = parseInt(enrollText.trim().replace(/,/g, ''));
        if (enrollNum < 10000) {
          allAbove10k = false;
          break;
        }
      }
    }

    if (!allAbove10k) {
      throw new Error('篩選後仍有註冊數低於 10,000 的課程');
    }

    console.log('   ✅ 通過：僅顯示註冊數 >= 10,000 的課程');
    testResults.push({
      test: 'min_enrollments_10000',
      type: 'positive',
      status: 'passed',
      description: '最低註冊數篩選器 - 設為 10,000+ 後僅顯示高註冊課程'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'min_enrollments_10000',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '最低註冊數篩選器 - 設為 10,000+ 後僅顯示高註冊課程'
    });
  }

  // ========== 測試案例 4: combined_filter_python_beginner_10k ==========
  // 類型: positive
  // 描述: 組合篩選 - Python + Beginner + 10,000+ 註冊數
  try {
    console.log(`\n📝 測試案例 4: 組合篩選 - Python + Beginner + 10,000+ 註冊數`);

    await page.goto('https://practicetestautomation.com/practice-test-table/');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    // 選擇 Python
    await page.locator('input[type="radio"][value="Python"]').check();
    await page.waitForTimeout(500);

    // 取消勾選 Intermediate 和 Advanced
    const intermediateCheckbox = page.locator('input[type="checkbox"]').nth(1);
    const advancedCheckbox = page.locator('input[type="checkbox"]').nth(2);
    await intermediateCheckbox.uncheck();
    await page.waitForTimeout(500);
    await advancedCheckbox.uncheck();
    await page.waitForTimeout(500);

    // 設定 Min enrollments = 10,000+
    await page.locator('button:has-text("Any")').first().click();
    await page.waitForTimeout(1000);
    const option10k = page.locator('button:has-text("10,000+"), li:has-text("10,000+"), [role="option"]:has-text("10,000+")').first();
    await option10k.click();
    await page.waitForTimeout(1000);
    pathTracking.push({ step: '組合篩選', action: 'filter', element: 'Python + Beginner + 10,000+' });

    // 驗證結果：應只有 Selenium with Python (10705)
    const rows = await page.locator('table tbody tr').all();
    let matchCount = 0;
    for (const row of rows) {
      const isVisible = await row.isVisible();
      if (isVisible) {
        const langCell = await row.locator('td:nth-child(3)').textContent();
        const levelCell = await row.locator('td:nth-child(4)').textContent();
        const enrollText = await row.locator('td:nth-child(5)').textContent();
        const enrollNum = parseInt(enrollText.trim().replace(/,/g, ''));

        if (langCell.trim() !== 'Python' && langCell.trim() !== 'Any') {
          throw new Error(`非 Python 課程仍顯示: ${langCell.trim()}`);
        }
        if (levelCell.trim() !== 'Beginner') {
          throw new Error(`非 Beginner 課程仍顯示: ${levelCell.trim()}`);
        }
        if (enrollNum < 10000) {
          throw new Error(`註冊數低於 10,000: ${enrollNum}`);
        }
        matchCount++;
      }
    }

    console.log(`   ✅ 通過：組合篩選正確，顯示 ${matchCount} 筆結果`);
    testResults.push({
      test: 'combined_filter_python_beginner_10k',
      type: 'positive',
      status: 'passed',
      description: '組合篩選 - Python + Beginner + 10,000+ 註冊數'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'combined_filter_python_beginner_10k',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '組合篩選 - Python + Beginner + 10,000+ 註冊數'
    });
  }

  // ========== 測試案例 5: no_results_state ==========
  // 類型: edge
  // 描述: 無結果狀態 - 篩選條件無匹配時顯示提示訊息
  try {
    console.log(`\n📝 測試案例 5: 無結果狀態 - 篩選條件無匹配時顯示提示訊息`);

    await page.goto('https://practicetestautomation.com/practice-test-table/');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    // 選擇 Python
    await page.locator('input[type="radio"][value="Python"]').check();
    await page.waitForTimeout(500);

    // 僅勾選 Advanced（Python 沒有 Advanced 課程）
    const beginnerCheckbox = page.locator('input[type="checkbox"]').nth(0);
    const intermediateCheckbox = page.locator('input[type="checkbox"]').nth(1);
    await beginnerCheckbox.uncheck();
    await page.waitForTimeout(500);
    await intermediateCheckbox.uncheck();
    await page.waitForTimeout(1000);
    pathTracking.push({ step: '篩選無結果', action: 'filter', element: 'Python + Advanced' });

    // 驗證顯示 "No matching courses." 訊息
    const bodyText = await page.textContent('body');
    const hasNoResults = bodyText.includes('No matching courses') || bodyText.includes('no matching');

    // 也檢查表格是否為空
    const visibleRows = await page.locator('table tbody tr:visible').count();

    if (!hasNoResults && visibleRows > 0) {
      throw new Error('無結果狀態未正確顯示');
    }

    console.log('   ✅ 通過：無結果狀態正確顯示');
    testResults.push({
      test: 'no_results_state',
      type: 'edge',
      status: 'passed',
      description: '無結果狀態 - 篩選條件無匹配時顯示提示訊息'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'no_results_state',
      type: 'edge',
      status: 'failed',
      error: e.message,
      description: '無結果狀態 - 篩選條件無匹配時顯示提示訊息'
    });
  }

  // ========== 測試案例 6: reset_button ==========
  // 類型: positive
  // 描述: 重置按鈕 - 變更篩選後出現 Reset 按鈕，點擊後恢復預設
  try {
    console.log(`\n📝 測試案例 6: 重置按鈕 - 變更篩選後出現 Reset 按鈕，點擊後恢復預設`);

    await page.goto('https://practicetestautomation.com/practice-test-table/');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    // 變更篩選條件
    await page.locator('input[type="radio"][value="Java"]').check();
    await page.waitForTimeout(1000);

    // 驗證 Reset 按鈕出現
    const resetButton = page.locator('button:has-text("Reset"), a:has-text("Reset"), [class*="reset"]');
    const resetVisible = await resetButton.first().isVisible().catch(() => false);

    if (!resetVisible) {
      throw new Error('變更篩選後 Reset 按鈕未出現');
    }

    // 點擊 Reset
    await resetButton.first().click();
    await page.waitForTimeout(1000);
    pathTracking.push({ step: '重置', action: 'click', element: 'Reset button' });

    // 驗證恢復預設狀態
    const anyRadio = page.locator('input[type="radio"][value="Any"], input[type="radio"]').first();
    const isAnyChecked = await anyRadio.isChecked();

    // 驗證所有 Level checkbox 都勾選
    const beginnerChecked = await page.locator('input[type="checkbox"]').nth(0).isChecked();
    const intermediateChecked = await page.locator('input[type="checkbox"]').nth(1).isChecked();
    const advancedChecked = await page.locator('input[type="checkbox"]').nth(2).isChecked();

    if (!isAnyChecked || !beginnerChecked || !intermediateChecked || !advancedChecked) {
      throw new Error('Reset 後未恢復預設狀態');
    }

    console.log('   ✅ 通過：Reset 按鈕功能正常');
    testResults.push({
      test: 'reset_button',
      type: 'positive',
      status: 'passed',
      description: '重置按鈕 - 變更篩選後出現 Reset 按鈕，點擊後恢復預設'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'reset_button',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '重置按鈕 - 變更篩選後出現 Reset 按鈕，點擊後恢復預設'
    });
  }

  // ========== 測試案例 7: sort_by_enrollments ==========
  // 類型: positive
  // 描述: 排序功能 - 按 Enrollments 排序（數值升序）
  try {
    console.log(`\n📝 測試案例 7: 排序功能 - 按 Enrollments 排序（數值升序）`);

    await page.goto('https://practicetestautomation.com/practice-test-table/');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    // 選擇 Sort by = Enrollments
    await page.locator('select').selectOption('Enrollments');
    await page.waitForTimeout(1000);
    pathTracking.push({ step: '排序', action: 'select', element: 'Sort by Enrollments' });

    // 驗證行按 Enrollments 數值升序排列
    const rows = await page.locator('table tbody tr').all();
    const enrollments = [];
    for (const row of rows) {
      const isVisible = await row.isVisible();
      if (isVisible) {
        const enrollText = await row.locator('td:nth-child(5)').textContent();
        const enrollNum = parseInt(enrollText.trim().replace(/,/g, ''));
        enrollments.push(enrollNum);
      }
    }

    let isSorted = true;
    for (let i = 1; i < enrollments.length; i++) {
      if (enrollments[i] < enrollments[i - 1]) {
        isSorted = false;
        break;
      }
    }

    if (!isSorted) {
      throw new Error(`排序不正確，序列: ${enrollments.join(', ')}`);
    }

    console.log(`   ✅ 通過：Enrollments 排序正確 [${enrollments.join(', ')}]`);
    testResults.push({
      test: 'sort_by_enrollments',
      type: 'positive',
      status: 'passed',
      description: '排序功能 - 按 Enrollments 排序（數值升序）'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'sort_by_enrollments',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '排序功能 - 按 Enrollments 排序（數值升序）'
    });
  }

  // ========== 測試案例 8: sort_by_course_name ==========
  // 類型: positive
  // 描述: 排序功能 - 按 Course Name 排序（字母升序）
  try {
    console.log(`\n📝 測試案例 8: 排序功能 - 按 Course Name 排序（字母升序）`);

    await page.goto('https://practicetestautomation.com/practice-test-table/');
    await page.waitForTimeout(2000);
    currentUrl = page.url();
    pathTracking.push({ step: '導航', url: currentUrl, action: 'navigate' });

    // 選擇 Sort by = Course Name
    await page.locator('select').selectOption('Course Name');
    await page.waitForTimeout(1000);
    pathTracking.push({ step: '排序', action: 'select', element: 'Sort by Course Name' });

    // 驗證行按 Course Name 字母順序排列
    const rows = await page.locator('table tbody tr').all();
    const courseNames = [];
    for (const row of rows) {
      const isVisible = await row.isVisible();
      if (isVisible) {
        const nameCell = await row.locator('td:nth-child(2)').textContent();
        courseNames.push(nameCell.trim());
      }
    }

    let isSorted = true;
    for (let i = 1; i < courseNames.length; i++) {
      if (courseNames[i].toLowerCase() < courseNames[i - 1].toLowerCase()) {
        isSorted = false;
        break;
      }
    }

    if (!isSorted) {
      throw new Error(`課程名稱排序不正確: ${courseNames.join(', ')}`);
    }

    console.log(`   ✅ 通過：Course Name 排序正確 [${courseNames.join(', ')}]`);
    testResults.push({
      test: 'sort_by_course_name',
      type: 'positive',
      status: 'passed',
      description: '排序功能 - 按 Course Name 排序（字母升序）'
    });

  } catch (e) {
    console.error(`   ❌ 測試執行錯誤: ${e.message}`);
    testResults.push({
      test: 'sort_by_course_name',
      type: 'positive',
      status: 'failed',
      error: e.message,
      description: '排序功能 - 按 Course Name 排序（字母升序）'
    });
  }

  // ========== 測試完成 ==========
  console.log('\n📊 測試執行完成');
  console.log(`   總計: ${testResults.length}`);
  console.log(`   通過: ${testResults.filter(r => r.status === 'passed').length}`);
  console.log(`   失敗: ${testResults.filter(r => r.status === 'failed').length}`);

  return {
    testResults,
    pathTracking,
    totalTests: testResults.length,
    passed: testResults.filter(r => r.status === 'passed').length,
    failed: testResults.filter(r => r.status === 'failed').length,
    finalUrl: page.url()
  };
}
