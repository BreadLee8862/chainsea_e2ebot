# Planners-layers-e2e

## L1: Scenario Modularization
- 定義：自然語言轉結構化輸出(Nature Language -> JSON格式)

### 流程規劃
- Input: PRD
- Process: 
        - 測試流程切個多個Modules
        - 每個模組列出按照Time Step的execution_steps(click/input/assert)
        - 將PRD配合著MCP瀏覽將其轉成JSON格式
- 範例Output:
```json
{
    "testCase": "Login User with incorrect email and password",
    "modules": [
        {
            "url": "http://automationexercise.com",
            "purpose": "Home page of the application",
            "execution_steps": [
                {
                    "step": "Launch browser and navigate to url 'http://automationexercise.com'",
                    "extracted_data": []
                },
                {
                    "step": "Click on 'Signup / Login' button",
                    "extracted_data": []
                }
            ]
        },
        {
            "url": "https://automationexercise.com/login",
            "purpose": "Login page for users to enter their credentials",
            "execution_steps": [
                {
                    "step": "Enter incorrect email address and password",
                    "extracted_data": []
                },
                {
                    "step": "Click 'login' button",
                    "extracted_data": []
                },
                {
                    "step": "Verify error 'Your email or password is incorrect!' is visible",
                    "extracted_data": []
                }
            ]
        }
    ]
}
```
**注意：**
- 如果有某個動作導致URL變化，則把此模組切分點(Module boundary)，前後步驟分到不同module
- extracted_data先空著，後續會靠L2補上

## L2: UI Elements Extraction + Refinement
- 定義：每一步對上UI Elements selector(使Agent準確定位到那個Element)

### 流程規劃
- Input: 
    - L1 產生的JSON
    - 每個module對應頁面的HTML/DOM

- Process:
    - Extraction Prompt: 抽取元素
        - 逐頁(逐Module)處理：一次只看一個頁面
        - 對 module 裡的每個 execution_step，挑出「要自動化這一步所需的 UI 元件」
        - 幫每個元件填到 extracted_data，通常包含：
            - type（input/button/...）
            - request_description（可讀的描述：敘述這個元素是幹嘛的）
            - identifier_type
            - identifier_tracking（具體 selector / XPath 以及它對應到哪個 step）
        - 範例Outout(Populated JSON output with UI mappings and execution context):
            ```json
            {
                "step": "Click on 'Signup / Login' button",
                "extracted_data": [{
                    "type": "button",
                    "request_description": "Button to navigate to the Signup / Login page",
                    "identifier_type": "XPath",
                    "identifier_tracking": "//a[contains(text(), 'Signup / Login')]"
                },{
                    "type": "button",
                    "request_description": "Button to navigate to the Signup / Login page",
                    "identifier_type": "XPath",
                    "identifier_tracking": "//*[@id='header']/div[2]/div/div/div[2]/div[1]/ul/li[1]/a"
                }]
            }
        ```

    - Refinement Prompt: 精煉/驗證元素
        - 修復問題如下：
            - selector重複(同一個按鈕給兩條xpath)
            - selector不夠穩定或不精準
            - 步驟與Element對應關係不清楚
        - 範例Outout(Refined JSON with precise UI element mappings, optimized for E2E test execution.):
            ```json
            {
                "step": "Click on 'Signup / Login' button",
                "extracted_data": [{
                    "type": "button",
                    "request_description": "Button to navigate to the Signup / Login page",
                    "identifier_type": "XPath",
                    "identifier_tracking": "//a[contains(text(), 'Signup / Login')]"
                }]
            }
        ```
        - 可觀察與最一開始Extraction Prompt的Json移除掉重複的XPath
        
**注意：**
- 請注意「先抽取、再驗證精煉」來提升selector品質，並且保持**一次只處理一頁**
- 建議用XPath