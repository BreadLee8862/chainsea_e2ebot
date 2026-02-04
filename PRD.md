# 遊戲論壇 PRD（Product Requirements Document）

版本：v1.0  
作者：  
日期：2026-01-30  
狀態：Draft

---

## 1. 背景與目標

### 1.1 背景
玩家在遊戲內外常需要一個集中式的討論場域，用於攻略交流、隊伍招募、BUG回報、活動情報與閒聊。產品希望提供一個以遊戲為核心主題的論壇，支援基本發文/留言互動，並透過登入驗證確保帳號可信度與可治理性（封禁、檢舉、反垃圾等）。

### 1.2 產品目標（Goals）
- 建立可用的論壇核心閉環：瀏覽 → 登入 → 發文/留言 → 互動與回訪
- 提供安全的登入驗證流程（註冊/登入/登出/重設密碼）
- 支援留言系統（新增/編輯/刪除、巢狀回覆、@提及、基本反垃圾）
- 具備可擴充的權限與治理基礎（管理員刪文、封鎖、檢舉）

### 1.3 非目標（Non-goals）
- v1 不做即時聊天（IM）、語音房、直播
- v1 不做複雜的聲望等級/勳章體系（可留作 v2）
- v1 不做跨遊戲多社群整合（先鎖定單一遊戲主題或單一社群）

---

## 2. 使用者與情境

### 2.1 目標使用者（Personas）
1. **一般玩家（Reader/Poster）**
   - 主要行為：看攻略、問問題、留言互動
2. **重度玩家（Contributor）**
   - 主要行為：長文攻略、頻繁回覆、維護討論品質
3. **版主/管理員（Moderator/Admin）**
   - 主要行為：管理內容、處理檢舉、封禁、置頂/刪文

### 2.2 核心使用情境（User Stories）
- 作為訪客，我想先瀏覽熱門文章，決定是否登入參與
- 作為登入使用者，我想在文章下留言並回覆其他人的留言
- 作為登入使用者，我想編輯或刪除我自己的留言
- 作為管理員，我想刪除違規留言並封禁垃圾帳號

---

## 3. 產品範圍（Scope）

### 3.1 v1 功能清單（Must-have）
- 論壇瀏覽：看板列表、文章列表、文章詳情
- 帳號系統：註冊、登入、登出、忘記密碼/重設
- 登入驗證：Email 驗證（或手機驗證二選一，v1 建議 Email）
- 留言系統：新增留言、回覆留言（巢狀 2 層）、編輯/刪除（限本人）
- 內容治理：檢舉留言、管理員刪除留言、封鎖使用者
- 基礎防濫用：節流（rate limit）、簡易敏感詞、重複內容限制

### 3.2 v1 可選功能（Nice-to-have）
- Markdown/富文字留言
- @提及通知、站內通知中心
- 文章/留言按讚
- 登入保護：可選 2FA（v2）

---

## 4. 資訊架構（IA）與頁面

### 4.1 主要頁面
1. 首頁（看板/熱門文章）
2. 看板頁（文章列表、排序/篩選）
3. 文章詳情頁（文章內容 + 留言串）
4. 登入/註冊頁
5. 忘記密碼/重設密碼頁
6. 個人資料頁（基本資訊、我的文章/留言）
7. 管理後台（v1 可以先用簡易頁面/內部路由）

### 4.2 導航
- 未登入：首頁 / 看板 / 搜尋（可選）/ 登入
- 已登入：首頁 / 看板 / 發文（若 v1 有）/ 通知（可選）/ 個人中心

---

## 5. 功能需求（Functional Requirements）

## 5.1 登入驗證（Authentication & Verification）

### 5.1.1 註冊
**流程**
- 使用者輸入：暱稱、Email、密碼
- 系統建立帳號（狀態：未驗證）
- 系統寄送 Email 驗證信（含一次性驗證連結/OTP）
- 使用者點擊連結 → 驗證成功 → 帳號狀態改為已驗證

**規則**
- Email 必須唯一
- 密碼規則：至少 8 碼，需包含英數（可再加特殊字元）
- 暱稱規則：2~20 字，不可含敏感詞

**例外**
- 驗證連結過期：可重新發送
- Email 已存在：提示改用登入或忘記密碼

### 5.1.2 登入
**流程**
- Email + 密碼登入
- 成功後建立 Session（Cookie）或發放 JWT（依架構決定）
- 若未驗證 Email：提示先驗證，可再次發送驗證信

**安全**
- 連續錯誤登入：採用階梯式鎖定（例如 5 次失敗鎖 15 分鐘）
- 風控（v1 基礎）：同 IP 高頻嘗試觸發 CAPTCHA（可選）

### 5.1.3 登出
- 清除 Session / Token

### 5.1.4 忘記密碼/重設密碼
- 使用者輸入 Email
- 系統寄送一次性重設連結/OTP（有效 30 分鐘）
- 設定新密碼並使舊 Token 失效

### 5.1.5 權限（Role）
- `guest`：瀏覽
- `user`：發文/留言/檢舉
- `moderator`：刪除留言、處理檢舉
- `admin`：全權（含封禁、角色管理）

---

## 5.2 留言系統（Comments）

### 5.2.1 新增留言（對文章）
- 登入且已驗證使用者才可留言
- 留言欄位：文字內容（必填）、可附加圖片（v1 可不做）
- 發送成功後即時顯示於留言串頂端或底部（依排序規則）

**限制**
- 字數：1~1000（可調）
- 頻率限制：每 10 秒最多 1 次（示例）
- 反垃圾：同內容重複提交在 60 秒內拒絕

### 5.2.2 回覆留言（巢狀）
- 支援 2 層：`留言` → `回覆`
- 回覆可 @某人（顯示提及但通知可留到 v2）

### 5.2.3 編輯留言
- 只有作者可編輯
- 編輯後標示「已編輯」與時間戳
- 編輯歷史（v1 可不提供 UI，但 DB 可保留）

### 5.2.4 刪除留言
- 作者可刪除自己的留言（軟刪除）
- 管理員/版主可刪除任何留言（軟刪除）
- 被刪除留言顯示：「此留言已被移除」

### 5.2.5 留言排序
- 預設：時間由舊到新（或新到舊二選一，需一致）
- 可選：熱門（按讚/回覆數，v1 若無讚則不做）

### 5.2.6 檢舉留言
- 登入使用者可檢舉
- 檢舉原因：垃圾廣告/人身攻擊/仇恨言論/色情/其他（填寫）
- 管理員可在後台查看與處理（通過/駁回/刪除/封禁）

---

## 6. 資料模型（Data Model，建議）

### 6.1 User
- id (UUID)
- email (unique)
- nickname
- password_hash
- role (guest/user/moderator/admin)
- email_verified (bool)
- status (active/banned)
- created_at, updated_at, last_login_at

### 6.2 EmailVerificationToken
- id
- user_id
- token (unique)
- expires_at
- used_at

### 6.3 PasswordResetToken
- id
- user_id
- token (unique)
- expires_at
- used_at

### 6.4 Post（若 v1 有文章）
- id
- board_id
- author_id
- title
- content
- status (normal/hidden/deleted)
- created_at, updated_at

### 6.5 Comment
- id
- post_id
- author_id
- parent_comment_id (nullable) // 回覆用
- content
- status (normal/deleted/hidden)
- edited_at
- created_at, updated_at

### 6.6 Report
- id
- reporter_id
- target_type (comment/post)
- target_id
- reason_type
- reason_text
- status (open/reviewed/closed)
- created_at, updated_at

---

## 7. API 需求（示例）

### 7.1 Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/auth/resend-verification`
- `POST /api/auth/verify-email`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`

### 7.2 Comments
- `GET /api/posts/{postId}/comments`
- `POST /api/posts/{postId}/comments`
- `POST /api/comments/{commentId}/replies`
- `PATCH /api/comments/{commentId}`
- `DELETE /api/comments/{commentId}`
- `POST /api/comments/{commentId}/report`

### 7.3 Admin/Moderation（v1 可先保留）
- `GET /api/mod/reports`
- `PATCH /api/mod/reports/{reportId}`
- `POST /api/mod/users/{userId}/ban`
- `DELETE /api/mod/comments/{commentId}`

---

## 8. 權限與規則矩陣（簡表）

| 功能 | 訪客 | 未驗證使用者 | 已驗證使用者 | 版主/管理員 |
|---|---|---|---|---|
| 瀏覽文章/留言 | ✅ | ✅ | ✅ | ✅ |
| 發表留言 | ❌ | ❌（提示驗證） | ✅ | ✅ |
| 編輯/刪除自己的留言 | ❌ | ❌ | ✅ | ✅ |
| 刪除他人留言 | ❌ | ❌ | ❌ | ✅ |
| 檢舉留言 | ❌ | ❌（提示驗證或登入） | ✅ | ✅ |
| 封禁使用者 | ❌ | ❌ | ❌ | ✅ |

---

## 9. 非功能需求（NFR）

### 9.1 安全
- 密碼加密：bcrypt/argon2
- 防止 CSRF（若 cookie session）、XSS（輸入輸出轉義）
- Rate limiting：登入、留言、重設密碼
- Token 一次性、可過期、可撤銷

### 9.2 效能
- 文章詳情頁首次載入：p95 < 2s（示例）
- 留言列表分頁/游標：每次 20 筆

### 9.3 可用性
- 錯誤訊息明確：登入失敗、驗證過期、留言太頻繁等
- 行動裝置優先（RWD）

### 9.4 可觀測性
- 日誌：登入/驗證/重設/留言/刪除/封禁
- 指標：DAU、登入轉換、留言率、檢舉率、封禁率

---

## 10. 埋點與指標（Metrics）

### 10.1 北極星指標（North Star）
- 每日「有效互動數」：留言數 + 回覆數（排除被刪/封禁帳號）

### 10.2 重要漏斗
- 訪客 → 註冊 → Email 驗證成功 → 首次留言 → 7 日留存

### 10.3 事件（Event）示例
- `auth_register_submit`
- `auth_email_verified`
- `auth_login_success`
- `comment_create_success`
- `comment_reply_success`
- `comment_edit_success`
- `comment_report_submit`

---

## 11. 風險與對策

1. **垃圾留言/廣告**
   - 對策：Email 驗證、rate limit、重複內容拒絕、檢舉/封禁工具
2. **內容爭議**
   - 對策：檢舉流程、版主介入、刪除/隱藏策略、日誌追溯
3. **帳號安全**
   - 對策：登入鎖定、重設密碼 token、可選 CAPTCHA

---

## 12. 里程碑（Milestones，建議）

- M1：論壇瀏覽 + 帳號註冊/登入/驗證（2-3 週）
- M2：留言系統（新增/回覆/編輯/刪除 + 基礎反垃圾）（2-3 週）
- M3：檢舉 + 後台治理（1-2 週）
- M4：優化與上線（監控、壓測、修 bug）（1 週）

---

## 13. 驗收標準（Acceptance Criteria）

### 登入驗證
- 使用者可註冊並收到驗證信
- 驗證連結可成功啟用帳號
- 未驗證帳號不可留言，會看到引導與重送驗證信入口
- 忘記密碼流程可用，token 過期行為正確

### 留言
- 已驗證使用者可對文章留言與回覆（2 層）
- 留言可編輯、可刪除（作者限制正確）
- 觸發 rate limit 時有明確提示
- 管理員可刪除任意留言，刪除後顯示替代文案
- 檢舉可建立紀錄並於後台查看

---

## 14. 開放問題（Open Questions）
- v1 是否需要第三方登入（Google/Apple/Discord）？
- 留言是否允許貼圖/圖片？若允許，需哪些審核與大小限制？
- 文章是否必須登入才能閱讀？（通常不需要）
- 是否需要「匿名發言」？（高風險，v1 建議不做）

## 測試環境變數
### Email (SMTP) - Use Ethereal for dev: https://ethereal.email
SMTP_HOST="smtp.ethereal.email"
SMTP_PORT=587
SMTP_USER="dev@ethereal.email"
SMTP_PASS="devpassword"
MAIL_FROM="遊戲論壇 <noreply@gameforum.dev>"

---

## 15. 測試帳號

開發與測試環境可使用以下預設帳號（透過 `npx prisma db seed` 建立）：

| 角色 | Email | 密碼 | 暱稱 | 說明 |
|------|-------|------|------|------|
| 管理員 | `admin@gameforum.dev` | `Admin123!` | 管理員 | 擁有完整管理權限，可刪除任意留言、封禁使用者 |
| 一般用戶 | `user@gameforum.dev` | `User1234` | 玩家一號 | 標準使用者權限，可發文、留言、檢舉 |

### 注意事項
- 以上帳號僅供開發與測試環境使用
- 帳號已預設 `emailVerified: true`，可直接登入
- 正式環境部署時請勿使用這些帳號
- 如需重新建立測試資料，執行：`npx prisma db seed`

### Playwright StorageState
測試時可使用預先產生的登入狀態檔案：
- `storage-state-user.json` - 一般用戶登入狀態
- `storage-state-admin.json` - 管理員登入狀態

產生方式：
```bash
npx ts-node scripts/get-storage-state.ts user   # 一般用戶
npx ts-node scripts/get-storage-state.ts admin  # 管理員
```
