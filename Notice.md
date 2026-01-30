## Planner

提供storageState來做預先登入

## Generator

一律使用getByRole/label和data-testid
禁止使用nth-child
關閉動畫
route handlers mock掉第三方呼叫
並把時間凍結(freeze time)來避免那些不穩定的spinner造成flaky

## Healer

找尋timing與multi-step-auth加強方式
自動修復限制只嘗試一次就快速失敗，輸出trace和diff方便定位

## Agent

不要讓agent透過UI自己建立狀態