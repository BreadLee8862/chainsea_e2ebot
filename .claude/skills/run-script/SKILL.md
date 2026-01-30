---
name: run-script
description: "Execute existing Playwright test scripts from the scripts/ directory. Use when the user wants to run a specific pre-generated test script, or re-run previous tests. Keywords: 'run script', 'execute script', '執行腳本', '跑腳本', 'run test script'."
argument-hint: "[script-filename]"
allowed-tools: Read, Glob, Bash, Write, mcp__playwright__browser_navigate, mcp__playwright__browser_run_code, mcp__playwright__browser_snapshot, mcp__playwright__browser_take_screenshot, mcp__playwright__browser_wait_for, mcp__playwright__browser_close, mcp__playwright__browser_console_messages
---

# Run Existing Test Script

Execute pre-generated Playwright test scripts from the `scripts/` directory.

## Input

Parse `$ARGUMENTS`:
- If a filename is provided → run that specific script
- If no filename → list available scripts and ask user to choose
- If "latest" or "最新" → run the most recent script

## Workflow

### Step 1: Find Script

1. Use `Glob` with pattern `scripts/**/*.js` to find all test scripts
2. If `$ARGUMENTS` specifies a file, locate it
3. If no argument, display available scripts with their metadata (date, target URL, test count)

### Step 2: Read & Parse Script

1. Use `Read` to load the script content
2. Extract metadata from the script header comments:
   - Generation time
   - Target URL
   - Test case count

### Step 3: Execute Script

The scripts in this project follow the format:
```javascript
async function run(page) {
  // ... test logic
  return { testResults, pathTracking, totalTests, passed, failed, finalUrl };
}
```

To execute, use `mcp__playwright__browser_run_code` with the script content wrapped as:
```javascript
async (page) => {
  // [paste the script's run function body here]
}
```

**Important execution steps:**
1. Read the script file
2. Extract the function body from `async function run(page) { ... }`
3. Pass it to `mcp__playwright__browser_run_code` as an async arrow function
4. Capture the return value (testResults)

### Step 4: Report Results

Display results in a summary table:

```
Script: [filename]
Target: [URL]
Results:
| # | Test ID | Type | Status | Description |
|---|---------|------|--------|-------------|
| 1 | TC-001  | positive | PASS | ... |
| 2 | TC-002  | negative | FAIL | ... |

Summary: X passed, Y failed, Z% pass rate
```

### Step 5: Save Report

Save execution results to `reports/` with timestamp.

## Error Handling

- If script has syntax errors → report the error and suggest fixes
- If browser connection fails → suggest checking Playwright MCP server
- If individual tests fail → continue execution, record failures
- If script file not found → list available scripts

## Output Language

All output in 繁體中文 (Traditional Chinese).
