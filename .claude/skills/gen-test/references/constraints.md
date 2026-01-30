## Generator 約束（來自 Notice.md）

1. 一律使用 getByRole/getByLabel 和 data-testid
2. 禁止使用 nth-child
3. 關閉動畫（CSS injection）
4. Route handlers mock 掉第三方呼叫
5. 凍結時間（page.clock.install()）避免 flaky spinner
6. 不要讓 agent 透過 UI 自己建立狀態
