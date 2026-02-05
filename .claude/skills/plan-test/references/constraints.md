## Planner 約束（來自 Notice.md）

1. 提供 storageState 來做預先登入
2. 不要讓 agent 透過 UI 自己建立狀態
3. 所有探索僅供分析，不進行實際測試操作

## Locator 規範

1. **一律使用** `getByRole`/`getByLabel` 和 `data-testid`
2. **禁止使用** XPath、CSS selector、nth-child
3. **優先順序**：`data-testid` > `getByRole` > `getByLabel`

## 前置操作約束

1. **嚴格依照 PRD**：所有前置操作（登入、資料準備等）必須嚴格依照 PRD 描述的流程執行
2. **使用提供的資訊**：登入帳號、密碼、測試資料等必須使用 PRD 或用戶明確提供的資訊
3. **不自行假設**：不得自行假設或生成測試帳號密碼
4. **記錄來源**：在 `prerequisites.prd_reference` 中記錄 PRD 相關章節引用
