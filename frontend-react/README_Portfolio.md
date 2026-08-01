# Cloud Portfolio Webpage Creation 
## AWS (Dynamo DB + Lambda Functions + API Gateway) and React.js for Frontend
This webpage is developed using above tect stack.

### AWS
1. Create a AWS account (840535248857) with Root and IAM user
   1. Sign-In URL: https://840535248857.signin.aws.amazon.com/console
   2. Root User: shivakumar.pamu@gmail.com and assign MFA authenticator
   3. IAM User: shiva_16141310
   4. IAM Role for LAMBDA Execution: PortfolioLambdaExecutionRole 
      1. Policies assigned to this role:
         1. AmazonDynamoDBFullAccess
         2. AmazonS3FullAccess
         3. AmazonSESFullAccess
         4. AWSLambda_FullAccess
2. Login with IAM user and create
   1. DynamoDB tables
      1. user_profile
      2. projects
   2. Lambda functions and do the deploy & testing in AWS portal
      1. getProfiles - [python code snippet](./aws_scripts/lambda_func_getProfiles.py)
      2. getProjects - [python code snippet](./aws_scripts/lambda_func_getProjects.py)
   3. API Gateway
      1. getProfiles - API
         1. Resources - Under API, resources to be created
            1. getProfiles - Resources
               1. GET - method
                  1. Method Response - Properties
                     1. Access-Control-Allow-Origin
                     2. Access-Control-Allow-Headers
                     3. Access-Control-Allow-Methods
                  2. Integrated Response - Header Properties
                     1. '*'
                     2. 'Content-Type'
                     3. 'GET,OPTIONS'
      2. getProjects - API --> above steps to be repeated
      3. Post creation of API resources, click on DeployAPI to get the API Endpoint
      4. API Endpoints: These URL's will be configured in FrontEnd to interact with <strong>Serverless</strong> API endpoints
         1. https://0p7grjuglk.execute-api.ap-southeast-1.amazonaws.com/Prod/getProfiles
         2. https://0p7grjuglk.execute-api.ap-southeast-1.amazonaws.com/Prod/getProjects

### Frontend Development - React.js
- Create Project using => npx create-vite@latest frontend-react
    cd frontend-react
- Install dependencies
    npm install axios react-router-dom
    npm install -D tailwindcss
    npx tailwindcss
- <strong>Project structure to be created as below </strong>
```
frontend-react/
│
├── public/
│   └── index.html
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SkillCard.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Rating.jsx
│   │   └── VisitorCounter.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   └── Contact.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── context/
│   │   └── AppContext.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── package.json
└── tailwind.config.js
```
- <strong>Project Structure for Admin login </strong>
```
src/
│
├── admin/
│   ├── pages/
│   │   ├── AdminLogin.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ProjectsAdmin.jsx
│   │   ├── ContactsAdmin.jsx
│   │
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Topbar.jsx
│   │   └── ProtectedRoute.jsx
│
├── services/
│   └── api.js  (extend existing)
```
- Axios Router configured in <strong>api.js</strong> to consume the AWS endpoints.
