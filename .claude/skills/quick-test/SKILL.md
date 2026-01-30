---
name: quick-test
description: "Quick page analysis and test case generation without execution. Use when the user wants to generate test cases, analyze a page for testability, or plan test scenarios without running them. Keywords: 'generate test cases', 'analyze page', 'test plan', '生成測試案例', '分析頁面'."
argument-hint: "<url> [focus-area]"
allowed-tools: Read, Write, mcp__playwright__browser_navigate, mcp__playwright__browser_snapshot, mcp__playwright__browser_take_screenshot, mcp__playwright__browser_wait_for, mcp__playwright__browser_evaluate, mcp__playwright__browser_console_messages
---

# Quick Test Case Generator

Generate comprehensive test cases for a web page WITHOUT executing them. This is a fast analysis-only mode.

## Input

Parse `$ARGUMENTS`:
- URL (starts with `http`)
- Optional focus area (form, navigation, security, accessibility, etc.)

## Workflow

### Step 1: Navigate & Analyze

1. `mcp__playwright__browser_navigate` to the URL
2. `mcp__playwright__browser_wait_for` with `time: 3`
3. `mcp__playwright__browser_snapshot` to capture full page structure
4. `mcp__playwright__browser_take_screenshot` for visual reference

### Step 2: Element Categorization

From the snapshot, categorize ALL elements:

| Category | Elements to Find |
|----------|-----------------|
| Forms | Input fields, textareas, selects, checkboxes, radio buttons |
| Buttons | Submit, action, navigation buttons |
| Links | Internal, external, anchor links |
| Media | Images, videos, iframes |
| Interactive | Modals, dropdowns, accordions, tabs |
| Content | Headings, paragraphs, lists, tables |

### Step 3: Generate Test Cases

For each element category, generate:

**Positive Tests** (valid usage):
- Correct data input, expected click behavior, proper navigation

**Negative Tests** (invalid/empty):
- Empty fields, wrong format, missing required data

**Edge Cases** (boundary):
- Max/min values, special characters, Unicode, very long input

**Security Tests** (if applicable):
- Script injection attempts, SQL-like patterns, path traversal

**Accessibility Tests**:
- Keyboard navigation, screen reader compatibility, focus order

### Step 4: Output

Display test cases as a structured table and save to:
`reports/YYYYMMDD_HHMM_testcases.md`

Format each test case:
```
| ID | Type | Category | Description | Steps | Expected Result | Priority |
```

## Output Language

All output in 繁體中文 (Traditional Chinese).

## Key Difference from /e2e-test

This skill **only generates and records** test cases. It does NOT execute them.
Use `/e2e-test` for full execution with results and report.
