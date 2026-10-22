---
sidebar_position: 2
pagination_prev: intro
pagination_next: development/how-to-contribute
---

# How to use?

## Build the site

For a local validation build, run:

```bash
npm run build
```

This uses `http://localhost:3000/` and `/` as local defaults. For a production build, set the real deployment origin and base path first, then run:

```bash
npm run build:production
```

PowerShell example (replace the origin and base path with the values for the actual deployment):

```powershell
$env:DOCUSAURUS_URL = 'https://your-real-domain.example'
$env:DOCUSAURUS_BASE_URL = '/'
npm run build:production
```

Do not publish a build made with the local defaults. `npm run deploy` also requires the production URL and base path.

## How to Run CNC-Knowledgebase locally?

Make sure you have write access to the repository. If you do not have access, please contact the administrator.

Repository link: https://github.com/nikulcnc9-bit/cnc-knowledgebase

1. Clone this repository to your local computer.
2. Navigate to the `cnc-knowledgebase` directory.
3. Run `npm install` to install all dependencies.
4. After installation is complete, run `npm start` to start the development server.
5. Open your browser and go to `http://localhost:3000/` to view the website.

If you are unable to run the website, please contact the Dev Manager.
