import {
  FileTreeNode,
  OfficialResource,
  Part,
  ProjectBlueprint,
  Segment,
  WeekPlan,
} from '../types/curriculum';

export const MY_APP_TREE: FileTreeNode[] = [
  {
    name: 'my-app',
    path: 'my-app',
    type: 'folder',
    description: 'Root folder of your newly generated React + Vite project.',
    children: [
      {
        name: 'node_modules',
        path: 'my-app/node_modules',
        type: 'folder',
        description:
          'Installed packages and dependencies downloaded by npm install. Never edit files inside this folder manually.',
      },
      {
        name: 'public',
        path: 'my-app/public',
        type: 'folder',
        description:
          'Static assets (favicons, robots.txt, raw files) served directly from the root URL.',
      },
      {
        name: 'src',
        path: 'my-app/src',
        type: 'folder',
        description: 'Your application source code: components, styles, and entry point.',
        children: [
          {
            name: 'assets',
            path: 'my-app/src/assets',
            type: 'folder',
            description: 'Images, logos, and media imported directly into React components.',
          },
          {
            name: 'App.jsx',
            path: 'my-app/src/App.jsx',
            type: 'file',
            description: 'Main application component where your UI starts.',
            code: `function App() {\n  return (\n    <div>\n      <h1>My First React Application</h1>\n      <p>Learning React with Vite.</p>\n      <button>Click Me</button>\n    </div>\n  )\n}\n\nexport default App`,
          },
          {
            name: 'App.css',
            path: 'my-app/src/App.css',
            type: 'file',
            description: 'Component-specific styles imported by App.jsx.',
            code: `#root {\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 2rem;\n  text-align: center;\n}`,
          },
          {
            name: 'index.css',
            path: 'my-app/src/index.css',
            type: 'file',
            description: 'Global stylesheet applied across the entire app.',
            code: `@import "tailwindcss";\n\nbody {\n  margin: 0;\n  font-family: Arial, sans-serif;\n}`,
          },
          {
            name: 'main.jsx',
            path: 'my-app/src/main.jsx',
            type: 'file',
            description: 'React entry point that mounts <App /> inside #root in index.html.',
            code: `import { StrictMode } from 'react'\nimport { createRoot } from 'react-dom/client'\nimport './index.css'\nimport App from './App.jsx'\n\ncreateRoot(document.getElementById('root')).render(\n  <StrictMode>\n    <App />\n  </StrictMode>,\n)`,
          },
        ],
      },
      {
        name: 'index.html',
        path: 'my-app/index.html',
        type: 'file',
        description: 'Main HTML entry page containing <div id="root"></div>.',
        code: `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>Vite + React</title>\n  </head>\n  <body>\n    <div id="root"></div>\n    <script type="module" src="/src/main.tsx"></script>\n  </body>\n</html>`,
      },
      {
        name: 'package.json',
        path: 'my-app/package.json',
        type: 'file',
        description: 'Project metadata, installed dependencies, and npm scripts.',
        code: `{\n  "name": "my-app",\n  "private": true,\n  "version": "0.0.0",\n  "type": "module",\n  "scripts": {\n    "dev": "vite",\n    "build": "vite build",\n    "lint": "eslint .",\n    "preview": "vite preview"\n  },\n  "dependencies": {\n    "react": "^19.0.0",\n    "react-dom": "^19.0.0"\n  }\n}`,
      },
      {
        name: 'package-lock.json',
        path: 'my-app/package-lock.json',
        type: 'file',
        description: 'Exact dependency lockfile so installs stay consistent across machines.',
      },
      {
        name: 'vite.config.js',
        path: 'my-app/vite.config.js',
        type: 'file',
        description: 'Vite configuration file where plugins like React and Tailwind are registered.',
        code: `import { defineConfig } from 'vite'\nimport react from '@vitejs/plugin-react'\n\nexport default defineConfig({\n  plugins: [react()],\n})`,
      },
      {
        name: 'eslint.config.js',
        path: 'my-app/eslint.config.js',
        type: 'file',
        description: 'Linting rules that catch JavaScript and React bugs early.',
      },
      {
        name: '.gitignore',
        path: 'my-app/.gitignore',
        type: 'file',
        description: 'Lists folders like node_modules and dist that Git should not upload.',
        code: `node_modules\ndist\n.env\n.env.local`,
      },
    ],
  },
];

export const CURRICULUM_PARTS: Part[] = [
  {
    id: 'part-0',
    label: 'Overview',
    title: 'Recommended Learning Roadmap',
    sections: [
      {
        id: 'sec-1',
        number: '01',
        title: 'Recommended Learning Roadmap',
        partId: 'part-0',
        segments: [
          {
            id: 'seg-1-1',
            code: '1.1',
            title: 'Why Order Matters for Absolute Beginners',
            summary:
              'Understand the adjusted 10-phase sequence before installing packages or styling frameworks.',
            labMode: 'roadmap',
            checklistVariant: 'roadmap',
            explanation: [
              'Your original idea started right at Vite CLI commands, then jumped into VS Code, GUI components, responsiveness, Tailwind CSS, and Material UI.',
              'That sequence works even better with one crucial adjustment: before diving into React components and Tailwind or MUI, get comfortable with your Windows CLI environment, how a Vite project is structured, HTML/CSS basics, and how React manages data with props and state.',
            ],
            callout: {
              title: 'Core Rule Before Frameworks',
              body: 'Learn CSS fundamentals before depending on Tailwind or Material UI. Styling frameworks make complete sense once you understand layout, spacing, and selectors.',
              tone: 'tip',
            },
            bullets: [
              'Start entirely in Windows Command Prompt (CMD) or PowerShell to build terminal confidence.',
              'Move into VS Code only after verifying Node.js, npm, and your first running Vite server.',
              'Build a simple multi-section business site before attempting dashboards or complex state libraries.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'part-1',
    label: 'Part 1',
    title: 'Prepare Windows using CLI',
    sections: [
      {
        id: 'sec-2',
        number: '02',
        title: 'Install Node.js and npm',
        partId: 'part-1',
        segments: [
          {
            id: 'seg-2-1',
            code: '2.1',
            title: 'Verify Node.js, npm, and npx on Windows',
            summary:
              'Check your JavaScript runtime and package manager from CMD or PowerShell.',
            labMode: 'terminal',
            explanation: [
              'React + Vite development requires Node.js, the JavaScript runtime that executes development tooling outside the browser. npm (Node Package Manager) comes bundled with Node.js automatically.',
              'Always prefer the latest Node.js LTS (Long Term Support) release for a beginner learning environment rather than the experimental Current release.',
            ],
            callout: {
              title: 'Command Not Recognized?',
              body: 'If Windows reports that node or npm is not recognized, close and reopen your terminal or verify that Node.js was added to your Windows PATH during installation.',
              tone: 'warning',
            },
            terminalSteps: [
              {
                promptDir: 'C:\\Users\\Beginner>',
                command: 'node --version',
                output: ['v22.14.0'],
              },
              {
                promptDir: 'C:\\Users\\Beginner>',
                command: 'npm --version',
                output: ['10.9.2'],
              },
              {
                promptDir: 'C:\\Users\\Beginner>',
                command: 'npx --version',
                output: ['10.9.2'],
              },
            ],
            shellHint: ['node --version', 'npm --version', 'npx --version'],
          },
          {
            id: 'seg-2-2',
            code: '2.2',
            title: 'Understand Core CLI Commands',
            summary:
              'Learn what node, npm, npx, and npm create actually do behind the scenes.',
            labMode: 'terminal',
            explanation: [
              'Before generating a project, know the four commands you will run every single day as a React developer.',
            ],
            table: {
              title: 'Essential Runtime & Package Commands',
              headers: ['Command', 'Purpose'],
              rows: [
                ['node', 'Executes JavaScript outside the browser'],
                ['npm', 'Installs and manages project packages'],
                ['npx', 'Executes package commands without requiring a global install'],
                ['npm create', "Creates a project using a package's project generator"],
              ],
            },
            terminalSteps: [
              {
                promptDir: 'C:\\Users\\Beginner>',
                command: 'node -e "console.log(\'Node runs JS outside the browser!\')"',
                output: ['Node runs JS outside the browser!'],
              },
            ],
            shellHint: ['node --version', 'npm --version'],
          },
        ],
      },
      {
        id: 'sec-3',
        number: '03',
        title: 'Ways to Create a Vite Project',
        partId: 'part-1',
        segments: [
          {
            id: 'seg-3-a',
            code: '3A',
            title: 'Method A — Interactive Prompt-Based Creation',
            summary:
              'Best method for beginners: Vite walks you through project name, framework, and language.',
            labMode: 'terminal',
            explanation: [
              'Running npm create vite@latest without flags launches an interactive CLI wizard.',
              'Use arrow keys and Enter to select your project name (my-app), framework (React), and variant (JavaScript or TypeScript).',
            ],
            terminalSteps: [
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop>',
                command: 'npm create vite@latest',
                interactivePrompts: [
                  {
                    question: '◇ Project name:',
                    choices: ['my-app', 'react-learning-app'],
                    selected: 'my-app',
                  },
                  {
                    question: '◇ Select a framework:',
                    choices: ['Vanilla', 'Vue', 'React', 'Preact', 'Lit', 'Svelte'],
                    selected: 'React',
                  },
                  {
                    question: '◇ Select a variant:',
                    choices: ['TypeScript', 'TypeScript + SWC', 'JavaScript', 'JavaScript + SWC'],
                    selected: 'JavaScript',
                  },
                ],
                output: [
                  'Scaffolding project in C:\\Users\\Beginner\\Desktop\\my-app...',
                  '',
                  'Done. Now run:',
                  '',
                  '  cd my-app',
                  '  npm install',
                  '  npm run dev',
                ],
              },
            ],
            shellHint: ['npm create vite@latest'],
          },
          {
            id: 'seg-3-bc',
            code: '3B–C',
            title: 'Methods B & C — Direct JS and TypeScript Commands',
            summary:
              'Skip interactive prompts by passing the --template flag directly for react or react-ts.',
            labMode: 'terminal',
            explanation: [
              'Once you know which template you want, pass -- --template react for JavaScript (Method B) or -- --template react-ts for TypeScript (Method C).',
              'Notice the double dash (--) before --template: it tells npm to forward the --template argument straight to Vite.',
            ],
            callout: {
              title: 'Beginner Recommendation',
              body: 'Start with --template react (JavaScript) while learning JSX, props, and state. Once comfortable, switch to --template react-ts for TypeScript safety.',
              tone: 'info',
            },
            terminalSteps: [
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop>',
                command: 'npm create vite@latest my-app -- --template react',
                output: [
                  'Scaffolding project in C:\\Users\\Beginner\\Desktop\\my-app...',
                  'Done. Template: react (JavaScript)',
                ],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop>',
                command: 'npm create vite@latest my-ts-app -- --template react-ts',
                output: [
                  'Scaffolding project in C:\\Users\\Beginner\\Desktop\\my-ts-app...',
                  'Done. Template: react-ts (TypeScript)',
                ],
              },
            ],
            shellHint: [
              'npm create vite@latest my-app -- --template react',
              'npm create vite@latest my-app -- --template react-ts',
            ],
          },
          {
            id: 'seg-3-def',
            code: '3D–F',
            title: 'Methods D, E & F — Templates, Current Folder & Custom Names',
            summary:
              'Explore SWC / Compiler templates, scaffolding inside the current directory (.), and custom project names.',
            labMode: 'terminal',
            explanation: [
              'Vite provides multiple React templates including SWC (a fast Rust-based compiler alternative) and react-compiler templates in newer Vite releases.',
              'Use a dot (.) as the project name to scaffold directly inside an existing empty folder, or supply descriptive names like student-portal or company-website.',
            ],
            table: {
              title: 'Available React Templates in Vite',
              headers: ['Template', 'Description'],
              rows: [
                ['react', 'React + JavaScript (recommended starting point)'],
                ['react-ts', 'React + TypeScript'],
                ['react-swc', 'React + JavaScript + SWC fast compiler'],
                ['react-swc-ts', 'React + TypeScript + SWC fast compiler'],
                ['react-compiler', 'React + JavaScript + React Compiler (newer Vite)'],
              ],
            },
            terminalSteps: [
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\empty-folder>',
                command: 'npm create vite@latest . -- --template react',
                output: ['Scaffolding project in current directory (.)...', 'Done.'],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop>',
                command: 'npm create vite@latest student-portal -- --template react',
                output: ['Scaffolding project in student-portal...', 'Done.'],
              },
            ],
            shellHint: [
              'npm create vite@latest . -- --template react',
              'npm create vite@latest student-portal -- --template react',
            ],
          },
          {
            id: 'seg-3-ghi',
            code: '3G–I',
            title: 'Methods G, H & I — npm init, Non-Interactive & Other Managers',
            summary:
              'Alternative initializer syntax, automation flags, and Yarn / pnpm / Bun / Deno equivalents.',
            labMode: 'terminal',
            explanation: [
              'You can also invoke npm init vite@latest, pass --no-interactive for automated scripts, or use alternative package managers like Yarn, pnpm, Bun, or Deno.',
              'As a beginner, stick with npm—you do not need to install extra package managers.',
            ],
            table: {
              title: 'Other Package Managers Supported by Vite',
              headers: ['Package Manager', 'Interactive Creation Command'],
              rows: [
                ['npm', 'npm create vite@latest'],
                ['Yarn', 'yarn create vite'],
                ['pnpm', 'pnpm create vite'],
                ['Bun', 'bun create vite'],
                ['Deno', 'deno init --npm vite'],
              ],
            },
            terminalSteps: [
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop>',
                command: 'npm init vite@latest my-app -- --template react --no-interactive',
                output: [
                  'Initialized Vite project non-interactively with template: react.',
                  'Ready for npm install.',
                ],
              },
            ],
            shellHint: ['npm init vite@latest my-app -- --template react'],
          },
        ],
      },
      {
        id: 'sec-4',
        number: '04',
        title: 'Navigate, Run & Understand package.json',
        partId: 'part-1',
        segments: [
          {
            id: 'seg-4-1',
            code: '4.0',
            title: 'First Milestone: Navigate, Install & Start Vite Server',
            summary:
              'Run cd Desktop, scaffold my-app, install dependencies, and open http://localhost:5173/.',
            labMode: 'terminal',
            explanation: [
              'Creating the project folder is only step one. You must enter the project directory, run npm install to download React and Vite into node_modules, and run npm run dev to start the local development server.',
              'Watch the terminal simulation run all commands and launch the live Vite + React page on localhost:5173!',
            ],
            terminalSteps: [
              {
                promptDir: 'C:\\Users\\Beginner>',
                command: 'cd Desktop',
                output: [],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop>',
                command: 'npm create vite@latest my-app -- --template react',
                output: ['Scaffolding project in C:\\Users\\Beginner\\Desktop\\my-app...', 'Done.'],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop>',
                command: 'cd my-app',
                output: [],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'npm install',
                output: [
                  'added 178 packages, and audited 179 packages in 4s',
                  'found 0 vulnerabilities',
                ],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'npm run dev',
                output: [
                  '  VITE v6.2.0  ready in 214 ms',
                  '',
                  '  ➜  Local:   http://localhost:5173/',
                  '  ➜  Network: use --host to expose',
                ],
                opensBrowserUrl: 'http://localhost:5173/',
              },
            ],
            shellHint: ['cd my-app', 'npm install', 'npm run dev'],
          },
          {
            id: 'seg-4-2',
            code: '4.1',
            title: 'Important Daily CLI Commands',
            summary:
              'Master directory navigation, package installation, removal, listing, and build scripts.',
            labMode: 'terminal',
            explanation: [
              'These commands become your daily workflow in Windows CMD, PowerShell, and VS Code.',
              'Try installing and removing lucide-react or listing files with dir in the terminal below.',
            ],
            table: {
              title: 'Daily CLI Workflow Reference',
              headers: ['Command', 'What It Does'],
              rows: [
                ['cd my-app', 'Enter project directory'],
                ['cd ..', 'Go one directory backward'],
                ['dir', 'List files and folders (Windows)'],
                ['mkdir components', 'Create a new directory'],
                ['code .', 'Open current directory in VS Code'],
                ['npm install', 'Install all dependencies from package.json'],
                ['npm run dev', 'Start local development server'],
                ['npm run build', 'Create optimized production build in dist/'],
                ['npm run preview', 'Preview production build locally'],
                ['npm install package-name', 'Install a runtime package (e.g. lucide-react)'],
                ['npm install -D package-name', 'Install a development dependency'],
                ['npm uninstall package-name', 'Remove a package'],
                ['npm update', 'Update dependencies within allowed ranges'],
                ['npm list', 'List installed packages'],
                ['npm run', 'List available project scripts'],
              ],
            },
            terminalSteps: [
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'npm install lucide-react',
                output: ['added 1 package, and audited 180 packages in 1s'],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'npm uninstall lucide-react',
                output: ['removed 1 package in 420ms'],
              },
            ],
            shellHint: ['dir', 'mkdir components', 'npm install lucide-react', 'npm list'],
          },
          {
            id: 'seg-4-3',
            code: '4.2',
            title: 'Understand package.json & Local Install Rule',
            summary:
              'See how scripts in package.json map to npm run commands, and why packages stay local.',
            labMode: 'code-preview',
            explanation: [
              'package.json stores project metadata, dependencies, and runnable scripts such as dev, build, lint, and preview.',
              'Important rule: Do not install packages globally unless you have a specific reason. Most React project dependencies should live locally inside each project.',
            ],
            codeSnippet: {
              filename: 'package.json',
              language: 'json',
              code: `{
  "name": "my-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}`,
              previewType: 'main-render',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'part-2',
    label: 'Part 2',
    title: 'Prepare VS Code',
    sections: [
      {
        id: 'sec-5',
        number: '05',
        title: 'Install & Configure VS Code',
        partId: 'part-2',
        segments: [
          {
            id: 'seg-5-1',
            code: '5.1',
            title: 'Open Project & Recommended VS Code Extensions',
            summary:
              'Launch VS Code from CLI with code . and install the 7 React-friendly extensions.',
            labMode: 'vscode',
            explanation: [
              'Once Visual Studio Code is installed, run code . from inside your project folder (or use File -> Open Folder -> Select my-app if code is not recognized).',
              'Press Ctrl + Shift + X to open the Extensions Marketplace. React works without extensions, but these 7 make writing JSX, Tailwind, and imports dramatically smoother.',
            ],
            table: {
              title: '7 Recommended VS Code Extensions',
              headers: ['Extension', 'Publisher', 'Purpose', 'Priority'],
              rows: [
                ['1. ESLint', 'Microsoft', 'Detects JS and React coding problems', 'Essential'],
                ['2. Prettier - Code formatter', 'Prettier', 'Automatically formats code cleanly', 'Essential'],
                ['3. ES7+ React/Redux/React-Native snippets', 'dsznajder', 'Component boilerplate shortcuts (e.g. rfce)', 'Recommended'],
                ['4. Tailwind CSS IntelliSense', 'Tailwind Labs', 'Autocomplete & previews for Tailwind classes', 'Recommended'],
                ['5. Auto Rename Tag', 'Jun Han', 'Updates paired HTML/JSX closing tags', 'Helpful'],
                ['6. Path Intellisense', 'Christian Kohler', 'Autocompletes file paths and imports', 'Helpful'],
                ['7. Material Icon Theme', 'Philipp Kief', 'Clear visual icons for files and folders', 'Optional'],
              ],
            },
          },
          {
            id: 'seg-5-2',
            code: '5.2',
            title: 'Configure User Settings (JSON)',
            summary:
              'Add formatOnSave, 2-space tabs, Emmet JSX support, and autoSave via Ctrl + Shift + P.',
            labMode: 'code-preview',
            explanation: [
              'Press Ctrl + Shift + P to open the Command Palette, search for "Preferences: Open User Settings (JSON)", and merge these settings.',
              'Watch the live simulation type out settings.json and automatically format messy JSX on save!',
            ],
            callout: {
              title: 'ESLint + Prettier Note',
              body: 'In larger projects, align ESLint and Prettier rules so they do not fight over formatting preferences.',
              tone: 'info',
            },
            codeSnippet: {
              filename: 'settings.json',
              language: 'json',
              code: `{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.tabSize": 2,
  "editor.wordWrap": "on",
  "files.autoSave": "afterDelay",
  "files.autoSaveDelay": 1000,
  "emmet.includeLanguages": {
    "javascript": "javascriptreact"
  },
  "javascript.updateImportsOnFileMove.enabled": "always"
}`,
              previewType: 'vscode-settings',
            },
          },
          {
            id: 'seg-5-3',
            code: '5.3–5.4',
            title: 'Integrated Terminal & Essential Shortcuts',
            summary:
              'Run npm run dev inside VS Code with Ctrl + ` and memorize the 9 core editing shortcuts.',
            labMode: 'terminal',
            explanation: [
              'Press Ctrl + ` (backtick) inside VS Code to toggle the integrated terminal. Choose PowerShell or Command Prompt and run npm run dev without leaving your editor.',
            ],
            table: {
              title: '5.4 Useful VS Code Shortcuts',
              headers: ['Shortcut', 'Purpose'],
              rows: [
                ['Ctrl + P', 'Find and open any file quickly'],
                ['Ctrl + Shift + P', 'Open Command Palette'],
                ['Ctrl + `', 'Open / toggle integrated terminal'],
                ['Ctrl + /', 'Comment or uncomment line'],
                ['Alt + Shift + F', 'Format document immediately'],
                ['Shift + Alt + Down', 'Duplicate current line downward'],
                ['Alt + Up / Down', 'Move line up or down'],
                ['Ctrl + D', 'Select next matching occurrence'],
                ['Ctrl + Shift + F', 'Search across entire project'],
              ],
            },
            terminalSteps: [
              {
                promptDir: 'PS C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'npm run dev',
                output: [
                  '  VITE v6.2.0  ready in 189 ms',
                  '  ➜  Local:   http://localhost:5173/',
                ],
                opensBrowserUrl: 'http://localhost:5173/',
              },
            ],
            shellHint: ['npm run dev', 'npm run build'],
          },
        ],
      },
    ],
  },
  {
    id: 'part-3',
    label: 'Part 3',
    title: 'React + Vite Project Structure',
    sections: [
      {
        id: 'sec-6',
        number: '06',
        title: 'Explore Your First React Application',
        partId: 'part-3',
        segments: [
          {
            id: 'seg-6-1',
            code: '6.1',
            title: 'Project Folder Tree & Key File Responsibilities',
            summary:
              'Click any folder or file in my-app/ to inspect its exact role and code.',
            labMode: 'file-tree',
            explanation: [
              'A freshly generated React + Vite project separates static files (public/), source code (src/), configuration (vite.config.js, eslint.config.js), and packages (node_modules/).',
              'Click any file in the interactive explorer to inspect its contents and purpose.',
            ],
            fileTree: MY_APP_TREE,
            table: {
              title: 'Most Important Files at a Glance',
              headers: ['File', 'Responsibility'],
              rows: [
                ['index.html', 'Main HTML document with #root container'],
                ['main.jsx', 'Connects React to the HTML page'],
                ['App.jsx', 'Main application component'],
                ['App.css', 'Application-specific styles'],
                ['index.css', 'Global CSS styles'],
                ['vite.config.js', 'Vite build and plugin configuration'],
                ['package.json', 'Project dependencies and npm scripts'],
              ],
            },
          },
          {
            id: 'seg-6-2',
            code: '6.2',
            title: 'How React Renders the Application (main.jsx)',
            summary:
              'Trace the 5-step boot chain from index.html to createRoot() and <App />.',
            labMode: 'code-preview',
            explanation: [
              'Open src/main.jsx to see how React attaches to your HTML page:',
              '1. Browser loads index.html -> 2. main.jsx executes -> 3. React finds the HTML element with ID root -> 4. React renders <App /> inside that element -> 5. Your website becomes visible.',
            ],
            codeSnippet: {
              filename: 'src/main.jsx',
              language: 'jsx',
              code: `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)`,
              previewType: 'main-render',
            },
          },
          {
            id: 'seg-6-3',
            code: '6.3',
            title: 'Second Milestone: Your First Edit & Hot Module Replacement',
            summary:
              'Edit src/App.jsx and watch the browser update instantaneously via HMR.',
            labMode: 'code-preview',
            explanation: [
              'Replace the template contents of src/App.jsx and save. Vite uses Hot Module Replacement (HMR) so your browser reflects your edits without even losing page state.',
              'Try clicking "Edit Live" and changing the <h1> text or button label to watch HMR update the preview as you type!',
            ],
            codeSnippet: {
              filename: 'src/App.jsx',
              language: 'jsx',
              editable: true,
              code: `function App() {
  return (
    <div>
      <h1>My First React Application</h1>
      <p>Learning React with Vite.</p>
      <button>Click Me</button>
    </div>
  )
}

export default App`,
              previewType: 'first-edit',
            },
          },
          {
            id: 'seg-6-4',
            code: '6.4',
            title: 'JSX Rules & Common Beginner Mistakes',
            summary:
              'Fix the 3 classic beginner syntax errors: className vs class, self-closing tags, and single root Fragments.',
            labMode: 'code-preview',
            explanation: [
              'JSX looks like HTML, but it compiles to JavaScript. Because class is a reserved JavaScript keyword, JSX uses className instead.',
              'Every component must return a single root parent element (or an empty Fragment <>...</>), and void tags like <input /> or <img /> must always include a closing slash.',
            ],
            callout: {
              title: 'Quick Debugging Tip',
              body: 'If Vite shows a red error overlay in the browser, read the very first line and filename—90% of early JSX errors are an unclosed tag or missing Fragment.',
              tone: 'tip',
            },
            codeSnippet: {
              filename: 'src/App.jsx',
              language: 'jsx',
              code: `function App() {
  return (
    <>
      <h1 className="title">Hello React</h1>
      <input type="text" placeholder="Your name" />
    </>
  )
}`,
              previewType: 'jsx-rules',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'part-4',
    label: 'Part 4',
    title: 'Learn React Fundamentals',
    sections: [
      {
        id: 'sec-7',
        number: '07',
        title: 'Core React Concepts & Hooks',
        partId: 'part-4',
        segments: [
          {
            id: 'seg-7-0',
            code: '7.0',
            title: '14 Concepts to Learn in Order',
            summary:
              'Follow this progressive 14-step checklist before jumping into large applications.',
            labMode: 'checklist',
            checklistVariant: 'concepts',
            explanation: [
              'Do not jump straight into complex applications or memorize hooks without understanding why they exist. Master these 14 building blocks sequentially.',
            ],
            table: {
              title: '14 Essential Frontend & React Concepts',
              headers: ['No.', 'Concept', 'What You Should Understand'],
              rows: [
                ['1', 'HTML', 'Elements, headings, paragraphs, forms'],
                ['2', 'CSS', 'Selectors, classes, colors, spacing'],
                ['3', 'JavaScript', 'Variables, functions, arrays, objects'],
                ['4', 'ES6+', 'Arrow functions, destructuring, map, filter'],
                ['5', 'JSX', 'Writing HTML-like syntax inside JavaScript'],
                ['6', 'Components', 'Breaking a website into reusable parts'],
                ['7', 'Props', 'Passing data between components'],
                ['8', 'State', 'Managing changing application data'],
                ['9', 'Events', 'Click, change, submit and other events'],
                ['10', 'Hooks', 'useState, useEffect, useRef, useMemo'],
                ['11', 'Conditional rendering', 'Showing UI elements based on conditions'],
                ['12', 'Lists', 'Rendering arrays using map()'],
                ['13', 'Forms', 'Controlled inputs and form handling'],
                ['14', 'Context', 'Sharing data across components'],
              ],
            },
          },
          {
            id: 'seg-7-1',
            code: '7.1',
            title: 'Component Composition (Header + App)',
            summary:
              'Split a page into Header, HeroSection, Services, About, Contact, and Footer components.',
            labMode: 'code-preview',
            explanation: [
              'Instead of stuffing every line into App.jsx, create a src/components/ folder and compose small, focused components together.',
              'Here Header.jsx renders the brand title and navigation links, and App.jsx imports and renders <Header />.',
            ],
            codeSnippet: {
              filename: 'src/components/Header.jsx',
              language: 'jsx',
              editable: true,
              code: `function Header() {
  return (
    <header>
      <h2>My Company</h2>
      <nav>
        <a href="/">Home</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

export default Header`,
              previewType: 'header-comp',
            },
          },
          {
            id: 'seg-7-2',
            code: '7.2',
            title: 'Props — Reusable Components with Different Data',
            summary:
              'Pass title and description props into ServiceCard so one component powers many cards.',
            labMode: 'code-preview',
            explanation: [
              'Props let you write a component once and reuse it with different inputs—just like arguments to a JavaScript function.',
              'Watch ServiceCard type out or edit the prop values live to see both cards update immediately.',
            ],
            codeSnippet: {
              filename: 'src/components/ServiceCard.jsx',
              language: 'jsx',
              editable: true,
              code: `function ServiceCard({ title, description }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

// Usage in App.jsx:
// <ServiceCard title="Web Development" description="Building modern websites." />
// <ServiceCard title="AI Training" description="Learning practical AI applications." />`,
              previewType: 'props-cards',
            },
          },
          {
            id: 'seg-7-3',
            code: '7.3',
            title: 'useState — Interactive Component Memory',
            summary:
              'Store changing values like a counter and trigger React UI re-renders on click.',
            labMode: 'code-preview',
            explanation: [
              'State allows components to remember information and update the UI when data changes.',
              'When the Increase button is clicked, setCount updates count and React automatically re-renders the new number.',
            ],
            codeSnippet: {
              filename: 'src/App.jsx',
              language: 'jsx',
              editable: true,
              code: `import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Counter: {count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  )
}

export default App`,
              previewType: 'usestate-counter',
            },
          },
          {
            id: 'seg-7-4',
            code: '7.4',
            title: 'useEffect — Mount, External Sync & Cleanup',
            summary:
              'Synchronize a component with external systems like APIs, timers, or event listeners.',
            labMode: 'code-preview',
            explanation: [
              "Don't memorize hooks without understanding why they are needed. Learn useState first, then useEffect.",
              'With an empty dependency array [], useEffect runs once when the component mounts, and its returned cleanup function runs when the component unmounts.',
            ],
            codeSnippet: {
              filename: 'src/App.jsx',
              language: 'jsx',
              code: `import { useEffect } from 'react'

function App() {
  useEffect(() => {
    console.log('Component mounted')

    return () => {
      console.log('Component cleanup')
    }
  }, [])

  return <h1>Learning useEffect</h1>
}

export default App`,
              previewType: 'useeffect-log',
            },
          },
          {
            id: 'seg-7-5',
            code: '7.5',
            title: 'Lists, Keys & Live Filtering (map & filter)',
            summary:
              'Render dynamic arrays with .map(), provide unique key props, and filter items as the user types.',
            labMode: 'code-preview',
            explanation: [
              'Real websites rarely hardcode every list item. Store items in a JavaScript array, filter them with .filter(), and render each item with .map().',
              'Always give the outermost element returned inside .map() a unique key prop so React tracks insertions and updates accurately.',
            ],
            codeSnippet: {
              filename: 'src/components/StudentList.jsx',
              language: 'jsx',
              code: `const [students, setStudents] = useState(['Aarav', 'Diya', 'Kabir'])
const [query, setQuery] = useState('')

const filtered = students.filter(s =>
  s.toLowerCase().includes(query.toLowerCase())
)

return filtered.map((name, index) => (
  <p key={index}>{name}</p>
))`,
              previewType: 'lists-filter',
            },
          },
          {
            id: 'seg-7-6',
            code: '7.6',
            title: 'Conditional Rendering & Event Handling',
            summary:
              'Show or hide UI dynamically with ternary (? :), logical AND (&&), and onClick handlers.',
            labMode: 'code-preview',
            explanation: [
              'Use ternary expressions (condition ? <A /> : <B />) when choosing between two views, such as logged-in vs guest states.',
              'Use logical AND (showTip && <Tip />) when you only want to render something if a condition is true.',
            ],
            codeSnippet: {
              filename: 'src/components/LoginStatus.jsx',
              language: 'jsx',
              code: `function LoginStatus({ isLoggedIn, showTips }) {
  return (
    <div>
      <h2>{isLoggedIn ? 'Welcome back!' : 'Please sign in'}</h2>
      {showTips && <p>Tip: Keep components small.</p>}
    </div>
  )
}`,
              previewType: 'conditional-events',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'part-5',
    label: 'Part 5',
    title: 'Build Your First Complete Website',
    sections: [
      {
        id: 'sec-8',
        number: '08',
        title: 'Add GUI Components Sequentially',
        partId: 'part-5',
        segments: [
          {
            id: 'seg-8-1',
            code: '8.1–8.8',
            title: 'Sequential Website Builder (Steps 1 to 8)',
            summary:
              'Watch an Educational Training Website assemble piece by piece from Header to Footer.',
            labMode: 'website-builder',
            websiteBuilderDefaultStep: 1,
            explanation: [
              'Create a basic business or educational training website before attempting a complex admin dashboard.',
              'Click "Next Step" or select any step (1 through 8) to watch each GUI section type into code and appear inside the live preview!',
            ],
            bullets: [
              'Step 1: Header & Navigation (Logo, site name, links, Login/Register, mobile menu)',
              'Step 2: Hero Section (Main heading, supporting text, search/CTA buttons, banner)',
              'Step 3: Introduction Section (About organization, mission & vision, Read More)',
              'Step 4: Services / Courses Cards (Icon/image, title, description, duration, Learn More)',
              'Step 5: Statistics Section (Students, courses, trainers, successful projects)',
              'Step 6: Testimonials (Student photo, name, feedback, star rating)',
              'Step 7: Contact Section (Name, email, phone, subject, message, submit)',
              'Step 8: Footer (Company info, quick links, social links, contact, copyright)',
            ],
          },
          {
            id: 'seg-8-2',
            code: '8.9',
            title: 'Step 9 — Refactor into Reusable Components & Sections',
            summary:
              'Organize growing files into src/components/ and src/sections/ for clean scalability.',
            labMode: 'website-builder',
            websiteBuilderDefaultStep: 9,
            explanation: [
              'Once your sections work, extract repeated UI pieces (Button.jsx, Card.jsx, SectionTitle.jsx, Container.jsx) into src/components/ and page bands (Hero.jsx, About.jsx, Courses.jsx, Testimonials.jsx, Contact.jsx) into src/sections/.',
              'This keeps App.jsx clean, readable, and effortless to maintain.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'part-6',
    label: 'Part 6',
    title: 'Responsive Design',
    sections: [
      {
        id: 'sec-9',
        number: '09',
        title: 'Make Your Website Responsive',
        partId: 'part-6',
        segments: [
          {
            id: 'seg-9-1',
            code: '9.1',
            title: 'Desktop, Tablet, Mobile & Core CSS Concepts',
            summary:
              'Build desktop layouts first while keeping mobile stacking in mind using Flexbox, Grid, and relative units.',
            labMode: 'responsive',
            explanation: [
              'Responsive design should be introduced right after your basic desktop layout works—while keeping mobile layouts in mind from the start.',
              'Test across Desktop (large screens), Tablet (medium screens), and Mobile (small screens) using Flexbox, CSS Grid, media queries, %, rem, vw, max-width/min-width, responsive images, mobile navigation, and responsive typography.',
            ],
          },
          {
            id: 'seg-9-2',
            code: '9.2–9.3',
            title: 'Media Queries Live Lab & Chrome F12 Device Toolbar',
            summary:
              'Drag the viewport width slider from 1200px to 768px to 480px and watch CSS Grid columns adapt.',
            labMode: 'responsive',
            explanation: [
              'In Chrome or Edge: 1. Open your website -> 2. Press F12 -> 3. Click Toggle Device Toolbar -> 4. Select mobile and tablet presets -> 5. Check whether any layout overflows or breaks.',
              'Watch the media query CSS rules type out and use the interactive width slider to see .cards shift from 3 columns to 2 columns (@768px) to 1 column (@480px).',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'part-7',
    label: 'Part 7',
    title: 'Styling with CSS, Tailwind & MUI',
    sections: [
      {
        id: 'sec-10',
        number: '10',
        title: 'Understand the Three Styling Approaches',
        partId: 'part-7',
        segments: [
          {
            id: 'seg-10-1',
            code: '10.0',
            title: 'Traditional CSS vs Tailwind CSS vs Material UI',
            summary:
              'Compare how the same UI component is written and rendered across all three approaches.',
            labMode: 'styling-compare',
            explanation: [
              'Each styling approach serves a distinct purpose: Traditional CSS teaches core browser styling; Tailwind CSS speeds up custom UI directly in JSX; Material UI gives ready-made accessible enterprise components.',
              'Switch between the three tabs in the interactive stage to watch each approach type out and render live!',
            ],
          },
        ],
      },
      {
        id: 'sec-11',
        number: '11',
        title: 'Install and Configure Tailwind CSS v4',
        partId: 'part-7',
        segments: [
          {
            id: 'seg-11-1',
            code: '11.0',
            title: 'Tailwind CSS v4 Vite Integration (5 Steps)',
            summary:
              'Install tailwindcss + @tailwindcss/vite, register the Vite plugin, and add @import "tailwindcss";.',
            labMode: 'code-preview',
            explanation: [
              'Follow the modern Tailwind CSS v4 Vite integration. Do not mix it with older Tailwind v3 tutorials that require tailwind.config.js and @tailwind directives.',
              'Step 1: npm install tailwindcss @tailwindcss/vite -> Step 2: Add tailwindcss() in vite.config.js -> Step 3: @import "tailwindcss"; in src/index.css -> Step 4: Style JSX with className -> Step 5: npm run dev.',
            ],
            codeSnippet: {
              filename: 'src/App.jsx',
              language: 'jsx',
              editable: true,
              code: `function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-blue-600">
        Welcome to React + Tailwind
      </h1>
      <p className="mt-4 text-gray-700">
        Learning modern frontend development.
      </p>
      <button className="mt-5 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">
        Get Started
      </button>
    </div>
  )
}

export default App`,
              previewType: 'tailwind-demo',
            },
          },
          {
            id: 'seg-11-2',
            code: '11.1',
            title: 'Important Tailwind Concepts & Responsive Grid',
            summary:
              'Master Colors, Spacing, Typography, Flexbox, Grid, Borders, Sizing, Breakpoints, and Hover states.',
            labMode: 'styling-compare',
            explanation: [
              'Learn Tailwind utility categories progressively instead of memorizing every class at once.',
            ],
            table: {
              title: '11.1 Essential Tailwind Utility Categories',
              headers: ['Category', 'Example Classes'],
              rows: [
                ['Colors', 'bg-blue-500, text-white'],
                ['Spacing', 'p-4, m-4, mt-6'],
                ['Typography', 'text-xl, font-bold'],
                ['Flexbox', 'flex, items-center, justify-between'],
                ['Grid', 'grid, grid-cols-3'],
                ['Borders', 'border, rounded-lg'],
                ['Sizing', 'w-full, max-w-6xl'],
                ['Responsive', 'sm:, md:, lg:, xl:'],
                ['Hover', 'hover:bg-blue-700'],
              ],
            },
          },
          {
            id: 'seg-11-3',
            code: '11.2',
            title: 'Responsive Tailwind Grid Live Sandbox',
            summary:
              'Combine grid-cols-1, sm:grid-cols-2, and lg:grid-cols-3 to build mobile-first card grids.',
            labMode: 'code-preview',
            explanation: [
              'Tailwind uses mobile-first prefixes: unprefixed classes apply to mobile, sm: applies from 640px upward, and lg: applies from 1024px upward.',
              'Switch between Base, sm:, and lg: in the Live Result panel to watch the card grid adapt.',
            ],
            codeSnippet: {
              filename: 'src/components/CourseGrid.jsx',
              language: 'jsx',
              code: `<div className="
  grid
  grid-cols-1
  sm:grid-cols-2
  lg:grid-cols-3
  gap-6
">
  {/* Cards */}
</div>`,
              previewType: 'tailwind-grid',
            },
          },
        ],
      },
      {
        id: 'sec-12',
        number: '12–13',
        title: 'Material UI (MUI) & Decision Guide',
        partId: 'part-7',
        segments: [
          {
            id: 'seg-12-1',
            code: '12.0',
            title: 'Install & Build Your First MUI Component',
            summary:
              'Install @mui/material with Emotion, add @mui/icons-material, and render a Card + Button.',
            labMode: 'code-preview',
            explanation: [
              'MUI shines for admin dashboards, enterprise apps, data-entry forms, tables, dialogs, and navigation systems.',
              'Install with: npm install @mui/material @emotion/react @emotion/styled and optionally npm install @mui/icons-material.',
            ],
            codeSnippet: {
              filename: 'src/App.jsx',
              language: 'jsx',
              code: `import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'

function App() {
  return (
    <div style={{ padding: '30px' }}>
      <Card sx={{ maxWidth: 400 }}>
        <CardContent>
          <Typography variant="h5" component="div">
            My First MUI Card
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Learning Material UI with React.
          </Typography>
          <Button variant="contained" sx={{ mt: 2 }}>
            Learn More
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default App`,
              previewType: 'mui-demo',
            },
          },
          {
            id: 'seg-13-1',
            code: '13.0',
            title: 'Tailwind CSS vs MUI: Which Should You Use?',
            summary:
              'Compare customization, forms, dashboards, and learning curve—learn Tailwind first, then MUI.',
            labMode: 'styling-compare',
            explanation: [
              'Learn Tailwind first, then MUI. Use Tailwind for modern custom websites and MUI when you want ready-made Material Design tables, dialogs, and enterprise forms fast.',
              'Choose one consistent styling strategy per project rather than mixing Tailwind utilities onto MUI components without understanding CSS precedence.',
            ],
            table: {
              title: 'Tailwind CSS vs Material UI Comparison',
              headers: ['Feature', 'Tailwind CSS', 'MUI'],
              rows: [
                ['Main purpose', 'Utility-first styling', 'Ready-made components'],
                ['Custom designs', 'Excellent', 'Good'],
                ['Admin dashboards', 'Excellent', 'Excellent'],
                ['Forms', 'Build / customize', 'Ready-made'],
                ['Responsive layouts', 'Excellent', 'Supported'],
                ['Learning curve', 'Moderate', 'Moderate'],
                ['Design consistency', 'You establish it', 'Material Design system'],
                ['Customization', 'Very flexible', 'Flexible'],
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'part-8',
    label: 'Part 8',
    title: 'Additional Essential Skills',
    sections: [
      {
        id: 'sec-14',
        number: '14',
        title: 'React Router — Multiple Pages',
        partId: 'part-8',
        segments: [
          {
            id: 'seg-14-1',
            code: '14.0',
            title: 'Multi-Page Navigation, Layouts & Nested Routes',
            summary:
              'Install react-router and navigate between /, /about, and /contact without full page reloads.',
            labMode: 'router-api',
            routerApiVariant: 'router',
            explanation: [
              'Until now we built a single-page layout. Install react-router (npm install react-router) to map URLs like / and /about to dedicated page components using BrowserRouter, Routes, Route, and Link.',
              'Click the links inside the interactive mini-browser to watch React Router match the URL and swap the active page inside MainLayout / <Outlet />!',
            ],
          },
        ],
      },
      {
        id: 'sec-15',
        number: '15',
        title: 'API Integration — Connect React to Backend',
        partId: 'part-8',
        segments: [
          {
            id: 'seg-15-1',
            code: '15.0',
            title: 'Fetch Data with useEffect, Loading & Error States',
            summary:
              'Connect React to Express, Django REST, FastAPI, or ASP.NET APIs using async fetch().',
            labMode: 'router-api',
            routerApiVariant: 'api',
            explanation: [
              'Real-world React apps fetch JSON data from backend APIs. Always manage three states: data (users), loading, and error handling.',
              'Use the live simulator to trigger a successful fetch, test an API failure, or replay the typing sequence of fetchUsers().',
            ],
          },
        ],
      },
      {
        id: 'sec-16',
        number: '16–19',
        title: 'Forms, State, Auth & Key Libraries',
        partId: 'part-8',
        segments: [
          {
            id: 'seg-16-1',
            code: '16.0',
            title: 'Forms & Validation (React Hook Form + Zod)',
            summary:
              'Build login, registration, contact, search, and file upload forms with schema validation.',
            labMode: 'code-preview',
            explanation: [
              'For reliable form inputs and validation rules, install npm install react-hook-form zod.',
              'Try submitting invalid vs valid inputs in the live interactive form preview!',
            ],
            codeSnippet: {
              filename: 'src/components/ContactForm.jsx',
              language: 'jsx',
              code: `import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})`,
              previewType: 'form-zod',
            },
          },
          {
            id: 'seg-17-1',
            code: '17–18',
            title: 'State Management Progression & Auth Security Rule',
            summary:
              'Grow from useState to Context/Zustand/Redux—and never expose secret API keys in frontend env vars.',
            labMode: 'checklist',
            checklistVariant: 'concepts',
            explanation: [
              'Do not start with Redux! Learn React built-in state management first: useState -> useReducer -> Context API -> Zustand -> Redux Toolkit.',
              'When implementing Authentication (login, logout, sessions, access tokens, protected routes, RBAC), follow one ironclad security rule:',
            ],
            callout: {
              title: 'Critical Security Rule',
              body: 'Never put secret API keys, database credentials, or private backend secrets inside React frontend environment variables. All frontend code is visible to users in the browser.',
              tone: 'warning',
            },
            table: {
              title: '17. State Management Progression',
              headers: ['Technology', 'Purpose'],
              rows: [
                ['useState', 'Local component state'],
                ['useReducer', 'More complex local state transitions'],
                ['Context API', 'Share state across components without prop drilling'],
                ['Zustand', 'Lightweight shared global state'],
                ['Redux Toolkit', 'Structured application-wide state'],
              ],
            },
          },
          {
            id: 'seg-17-2',
            code: '17.2',
            title: 'Context API — Share Data Without Prop Drilling',
            summary:
              'Create a React Context Provider so deeply nested components read shared state directly.',
            labMode: 'code-preview',
            explanation: [
              'When multiple distant components need the same data (such as the current user or dark/light theme), passing props down five levels gets messy.',
              'Context API lets a top-level Provider share values with any nested component via useContext().',
            ],
            codeSnippet: {
              filename: 'src/context/ThemeContext.jsx',
              language: 'jsx',
              code: `import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext('light')

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)`,
              previewType: 'context-api',
            },
          },
          {
            id: 'seg-19-1',
            code: '19.0',
            title: 'Essential React Ecosystem Libraries',
            summary:
              'Install specialized libraries only when your project genuinely requires them.',
            labMode: 'terminal',
            explanation: [
              'You do not need to install everything on day one. Keep this reference table handy and install each library when a real feature calls for it.',
            ],
            table: {
              title: '19. Important React Libraries',
              headers: ['Library', 'Use Case', 'Installation Command'],
              rows: [
                ['Lucide React', 'Crisp UI icons', 'npm install lucide-react'],
                ['Axios', 'HTTP requests', 'npm install axios'],
                ['React Hook Form', 'Form state management', 'npm install react-hook-form'],
                ['Zod', 'Schema validation', 'npm install zod'],
                ['Recharts', 'Charts & visualizations', 'npm install recharts'],
                ['TanStack Query', 'Server/API cache & state', 'npm install @tanstack/react-query'],
                ['Zustand', 'Lightweight state store', 'npm install zustand'],
                ['Motion (Framer Motion)', 'UI animations', 'npm install motion'],
                ['date-fns', 'Date formatting & math', 'npm install date-fns'],
              ],
            },
            terminalSteps: [
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'npm install lucide-react react-router',
                output: ['added 6 packages, and audited 186 packages in 2s'],
              },
            ],
            shellHint: ['npm install lucide-react', 'npm install react-hook-form zod'],
          },
        ],
      },
    ],
  },
  {
    id: 'part-9',
    label: 'Part 9',
    title: 'Git, Testing & Deployment',
    sections: [
      {
        id: 'sec-20',
        number: '20',
        title: 'Learn Git and GitHub',
        partId: 'part-9',
        segments: [
          {
            id: 'seg-20-1',
            code: '20.0',
            title: 'Initialize Git & Push Your App to GitHub',
            summary:
              'Track changes with git init, add, commit, branch, and push to your remote repository.',
            labMode: 'terminal',
            explanation: [
              'Install Git for Windows, then practice initializing a repository, staging files, committing snapshots, and pushing to GitHub.',
              'Also learn git pull, git clone, branches, resolving merge conflicts, and .gitignore.',
            ],
            terminalSteps: [
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'git init',
                output: ['Initialized empty Git repository in C:/Users/Beginner/Desktop/my-app/.git/'],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'git status',
                output: ['On branch main', 'Untracked files: index.html, package.json, src/'],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'git add .',
                output: [],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'git commit -m "Initial React application"',
                output: ['[main (root-commit) a1b2c3d] Initial React application', ' 12 files changed'],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'git branch -M main',
                output: [],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'git remote add origin YOUR_GITHUB_REPOSITORY_URL',
                output: [],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'git push -u origin main',
                output: [
                  'Enumerating objects: 15, done.',
                  'To https://github.com/username/my-app.git',
                  ' * [new branch]      main -> main',
                ],
              },
            ],
            shellHint: ['git init', 'git status', 'git add .', 'git commit -m "Initial React application"'],
          },
        ],
      },
      {
        id: 'sec-21',
        number: '21–23',
        title: 'Testing, Production Build & Deployment',
        partId: 'part-9',
        segments: [
          {
            id: 'seg-21-1',
            code: '21.0',
            title: 'Testing & Debugging Toolkit',
            summary:
              'Debug early using Browser DevTools, React DevTools, ESLint, Vitest, and React Testing Library.',
            labMode: 'code-preview',
            explanation: [
              'Do not wait until the end of a project to learn debugging. Combine Browser DevTools, React Developer Tools extension, VS Code debugger, ESLint, Vitest, and React Testing Library.',
              'Install testing tools with: npm install -D vitest jsdom and npm install -D @testing-library/react @testing-library/jest-dom.',
            ],
            codeSnippet: {
              filename: 'src/App.test.jsx',
              language: 'jsx',
              code: `import { render, screen } from '@testing-library/react'
import App from './App'

test('renders main heading', () => {
  render(<App />)
  expect(screen.getByText('My First React Application')).toBeInTheDocument()
})`,
              previewType: 'vitest-run',
            },
          },
          {
            id: 'seg-22-1',
            code: '22–23',
            title: 'Production Build (dist/) & Deployment Platforms',
            summary:
              'Run npm run build, preview with npm run preview, and deploy to Vercel, Netlify, Azure, or GitHub Pages.',
            labMode: 'terminal',
            explanation: [
              'Never deploy the development server! Run npm run build so Vite outputs optimized static bundles into dist/, verify locally with npm run preview, and deploy dist/ to a hosting provider.',
              'Start with Vercel or Netlify for your first deployment, then practice Azure Static Web Apps or GitHub Pages.',
            ],
            table: {
              title: '23. Deployment Platforms for Vite + React',
              headers: ['Platform', 'Best For'],
              rows: [
                ['Vercel', 'Convenient Git-based frontend deployment with instant previews'],
                ['Netlify', 'Simple static website hosting and continuous deployment'],
                ['Azure Static Web Apps', 'Integrating React frontends with Microsoft Azure workflows'],
                ['GitHub Pages', 'Simple static sites (configure Vite base path when needed)'],
              ],
            },
            terminalSteps: [
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'npm run build',
                output: [
                  'vite v6.2.0 building for production...',
                  '✓ 42 modules transformed.',
                  'dist/index.html                  0.46 kB │ gzip: 0.30 kB',
                  'dist/assets/index-B7x9kL2a.js  143.12 kB │ gzip: 46.08 kB',
                  '✓ built in 1.18s',
                ],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\Desktop\\my-app>',
                command: 'npm run preview',
                output: [
                  '  ➜  Local:   http://localhost:4173/',
                  '  ➜  Network: use --host to expose',
                ],
              },
            ],
            shellHint: ['npm run build', 'npm run preview'],
          },
          {
            id: 'seg-22-2',
            code: '22.2',
            title: 'Environment Variables (.env & VITE_* Prefix)',
            summary:
              'Configure public Vite environment variables safely and keep private API keys strictly on the backend.',
            labMode: 'code-preview',
            explanation: [
              'Vite only exposes environment variables starting with VITE_ to your React browser code via import.meta.env.',
              'Never store database passwords, Stripe secret keys, or private AI keys in VITE_ variables—anyone can inspect browser code in DevTools.',
            ],
            codeSnippet: {
              filename: '.env',
              language: 'bash',
              code: `# Public config safe for frontend bundle
VITE_API_URL=https://api.myapp.com

# Private secrets belong ONLY on your backend server
DB_SECRET_KEY=never_put_in_vite_prefix`,
              previewType: 'env-vars',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'part-10',
    label: 'Part 10',
    title: '6-Week Plan, Projects & Lesson 1',
    sections: [
      {
        id: 'sec-24',
        number: '24',
        title: 'Practical 6-Week Learning Plan',
        partId: 'part-10',
        segments: [
          {
            id: 'seg-24-1',
            code: '24.0',
            title: '6-Week Practice Schedule (1–2 Hours/Day)',
            summary:
              'Track your week-by-week progression from CLI setup to a deployed capstone mini-project.',
            labMode: 'checklist',
            checklistVariant: 'six-week',
            explanation: [
              'This curriculum avoids learning too many libraries before mastering React itself. Check off each milestone as you complete it (saved automatically in your browser).',
            ],
          },
        ],
      },
      {
        id: 'sec-25',
        number: '25–26',
        title: 'Suggested Projects & Official Docs',
        partId: 'part-10',
        segments: [
          {
            id: 'seg-25-1',
            code: '25–26',
            title: '11 Progressive Projects & Official Resources',
            summary:
              'Build from a Personal Portfolio and Calculator up to an AI Document Q&A capstone—and bookmark official docs.',
            labMode: 'checklist',
            checklistVariant: 'projects',
            explanation: [
              "Don't learn React only by reading documentation. Build progressively more complex applications, and avoid learning JavaScript, TypeScript, React, Tailwind, MUI, and Redux all at the exact same time.",
            ],
          },
        ],
      },
      {
        id: 'sec-27',
        number: '27',
        title: 'Lesson 1 — Windows CLI Assignment',
        partId: 'part-10',
        segments: [
          {
            id: 'seg-27-1',
            code: '27.0',
            title: 'Hands-On Assignment: Build react-learning-app',
            summary:
              'Complete your first real CLI mission step by step using the exact project name react-learning-app.',
            labMode: 'terminal',
            explanation: [
              'Treat this as a practical course: verify Node and npm on Windows, scaffold react-learning-app using the React JavaScript template, install dependencies, and boot the Vite dev server.',
              'Watch the full sequence type out or type each command yourself inside the interactive Windows terminal!',
            ],
            terminalSteps: [
              {
                promptDir: 'C:\\Users\\Beginner>',
                command: 'node --version',
                output: ['v22.14.0'],
              },
              {
                promptDir: 'C:\\Users\\Beginner>',
                command: 'npm --version',
                output: ['10.9.2'],
              },
              {
                promptDir: 'C:\\Users\\Beginner>',
                command: 'npm create vite@latest react-learning-app -- --template react',
                output: [
                  'Scaffolding project in C:\\Users\\Beginner\\react-learning-app...',
                  'Done. Now run:',
                  '  cd react-learning-app',
                  '  npm install',
                  '  npm run dev',
                ],
              },
              {
                promptDir: 'C:\\Users\\Beginner>',
                command: 'cd react-learning-app',
                output: [],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\react-learning-app>',
                command: 'npm install',
                output: ['added 178 packages in 3.8s'],
              },
              {
                promptDir: 'C:\\Users\\Beginner\\react-learning-app>',
                command: 'npm run dev',
                output: [
                  '  VITE v6.2.0  ready in 195 ms',
                  '  ➜  Local:   http://localhost:5173/',
                ],
                opensBrowserUrl: 'http://localhost:5173/',
              },
            ],
            shellHint: [
              'node --version',
              'npm create vite@latest react-learning-app -- --template react',
              'cd react-learning-app',
              'npm install',
              'npm run dev',
            ],
          },
        ],
      },
    ],
  },
];

export const SIX_WEEK_PLAN: WeekPlan[] = [
  {
    week: 1,
    title: 'Environment & Fundamentals',
    subtitle: 'Foundation',
    tasks: [
      'Install Node.js, npm, and VS Code',
      'Learn Windows CLI commands (cd, dir, mkdir, code .)',
      'Create React + Vite projects',
      'Understand project structure (src, public, main.jsx, App.jsx)',
      'Learn HTML, CSS, and JavaScript essentials',
      'Understand JSX and basic components',
    ],
  },
  {
    week: 2,
    title: 'React Fundamentals',
    subtitle: 'Core Mechanics',
    tasks: [
      'Components and component composition',
      'Props and state',
      'useState and useEffect',
      'Events and conditional rendering',
      'Arrays, lists (map), and controlled forms',
      'Build a simple calculator and student list',
    ],
  },
  {
    week: 3,
    title: 'Build a Complete Website',
    subtitle: 'Sequential GUI Assembly',
    tasks: [
      'Header and navigation',
      'Hero section',
      'Cards and image galleries',
      'About and services sections',
      'Contact form',
      'Footer',
      'Refactor into reusable components',
    ],
  },
  {
    week: 4,
    title: 'Responsive Design & Styling',
    subtitle: 'Layout & Frameworks',
    tasks: [
      'CSS Flexbox and Grid',
      'Responsive media queries',
      'Mobile-first design workflow',
      'Tailwind CSS v4',
      'Material UI (MUI)',
      'Icons (Lucide) and smooth animations',
    ],
  },
  {
    week: 5,
    title: 'Functional Applications',
    subtitle: 'Routing, Data & Auth',
    tasks: [
      'React Router multi-page navigation',
      'API integration with fetch()',
      'Forms and validation (React Hook Form + Zod)',
      'Loading and error handling states',
      'Authentication fundamentals and protected routes',
      'State management progression (Context / Zustand)',
    ],
  },
  {
    week: 6,
    title: 'Professional Development',
    subtitle: 'Ship to Production',
    tasks: [
      'Git and GitHub workflow',
      'Testing and debugging (DevTools, ESLint, Vitest)',
      'Environment variables & frontend security rules',
      'Production build (npm run build)',
      'Deploy to Vercel, Netlify, or Azure',
      'Build and launch a complete mini-project',
    ],
  },
];

export const PRACTICAL_PROJECTS: ProjectBlueprint[] = [
  {
    id: 1,
    title: 'Personal Portfolio',
    level: 'Beginner',
    summary: 'Clean developer site showcasing your bio, skills, and starter projects.',
    features: ['Header, hero, and footer', 'About section', 'Skills & project cards', 'Responsive layout'],
    skills: ['JSX', 'Components', 'CSS Grid / Tailwind'],
    recommendedPartId: 'part-5',
    starterCommand: 'npm create vite@latest my-portfolio -- --template react',
    estimatedTime: '3–4 hours',
  },
  {
    id: 2,
    title: 'Task Management App',
    level: 'Beginner',
    summary: 'Interactive Kanban/todo organizer with persistent local tasks.',
    features: ['Add and delete tasks', 'Update task status', 'useState state updates', 'localStorage persistence'],
    skills: ['useState', 'Arrays & map()', 'Events'],
    recommendedPartId: 'part-4',
    starterCommand: 'npm create vite@latest task-manager -- --template react',
    estimatedTime: '4–5 hours',
  },
  {
    id: 3,
    title: 'Interactive Calculator & Unit Converter',
    level: 'Beginner',
    summary: 'Build a clean calculator keypad and currency/temperature converter from Week 2.',
    features: ['Button grid layout', 'useState display & history', 'Keyboard input support', 'Clear & backspace actions'],
    skills: ['useState', 'Event Handlers', 'CSS Grid'],
    recommendedPartId: 'part-4',
    starterCommand: 'npm create vite@latest react-calculator -- --template react',
    estimatedTime: '2–3 hours',
  },
  {
    id: 4,
    title: 'Student Directory & Attendance Tracker',
    level: 'Beginner',
    summary: 'Searchable student roster with present/absent toggles and instant counts.',
    features: ['Live search with filter()', 'Render rows with map() & key', 'Add new student form', 'Present/Absent counter'],
    skills: ['Lists & Keys', 'Controlled Inputs', 'Conditional Rendering'],
    recommendedPartId: 'part-4',
    starterCommand: 'npm create vite@latest student-tracker -- --template react',
    estimatedTime: '3–4 hours',
  },
  {
    id: 5,
    title: 'Multi-Page Training & Company Website',
    level: 'Beginner',
    summary: 'Complete 8-section business website refactored into components/ and sections/ with routing.',
    features: ['Sequential 8-step GUI layout', 'Reusable Button & Card components', 'Multi-page React Router nav', 'Mobile hamburger menu'],
    skills: ['Component Composition', 'React Router', 'Tailwind v4'],
    recommendedPartId: 'part-5',
    starterCommand: 'npm create vite@latest company-site -- --template react',
    estimatedTime: '6–8 hours',
  },
  {
    id: 6,
    title: 'Education Portal',
    level: 'Intermediate',
    summary: 'Structured learning portal with course listings, student tables, and multi-page routes.',
    features: ['Dashboard overview', 'Student & course management', 'Forms and data tables', 'MUI and React Router'],
    skills: ['Material UI', 'React Router', 'Reusable Components'],
    recommendedPartId: 'part-7',
    starterCommand: 'npm create vite@latest education-portal -- --template react',
    estimatedTime: '8–10 hours',
  },
  {
    id: 7,
    title: 'Weather & GitHub Profile Finder',
    level: 'Intermediate',
    summary: 'Search public APIs with debounced input, loading skeletons, and error recovery.',
    features: ['Async fetch() in useEffect', 'Loading & empty states', 'Error retry button', 'Recent search history'],
    skills: ['API Integration', 'useEffect', 'Error Handling'],
    recommendedPartId: 'part-8',
    starterCommand: 'npm create vite@latest api-profile-finder -- --template react',
    estimatedTime: '5–6 hours',
  },
  {
    id: 8,
    title: 'E-Commerce Product Store & Cart',
    level: 'Intermediate',
    summary: 'Filterable product catalog with Context/Zustand cart drawer and validated checkout.',
    features: ['Category & price filters', 'Global cart via Context API', 'Checkout form with Zod', 'Quantity & subtotal math'],
    skills: ['Context API / Zustand', 'React Hook Form + Zod', 'Tailwind Grid'],
    recommendedPartId: 'part-8',
    starterCommand: 'npm create vite@latest react-storefront -- --template react',
    estimatedTime: '8–12 hours',
  },
  {
    id: 9,
    title: 'Analytics Dashboard',
    level: 'Intermediate',
    summary: 'Data-driven interface connected to live APIs with filtering and charts.',
    features: ['API integration', 'Charts and reports', 'Search and filters', 'Authentication flow'],
    skills: ['useEffect + fetch', 'Recharts', 'Auth & Security'],
    recommendedPartId: 'part-8',
    starterCommand: 'npm create vite@latest analytics-dashboard -- --template react-ts',
    estimatedTime: '10–12 hours',
  },
  {
    id: 10,
    title: 'Protected Notes & Auth Workspace',
    level: 'Advanced',
    summary: 'Full-stack workspace with login protection, markdown notes, unit tests, and CI deployment.',
    features: ['Protected routes & login state', 'Backend REST API + .env config', 'Vitest component tests', 'Vercel / Netlify deployment'],
    skills: ['Auth & RBAC', 'Vitest', 'Production Build'],
    recommendedPartId: 'part-9',
    starterCommand: 'npm create vite@latest notes-workspace -- --template react-ts',
    estimatedTime: '12–16 hours',
  },
  {
    id: 11,
    title: 'AI Document Q&A Application',
    level: 'Advanced',
    summary: 'Capstone full-stack project combining file upload, backend APIs, and cited chat answers.',
    features: ['React frontend', 'File upload', 'Django / FastAPI backend', 'API-based AI responses & citations'],
    skills: ['Full-Stack APIs', 'Streaming / Async States', 'Production Deployment'],
    recommendedPartId: 'part-9',
    starterCommand: 'npm create vite@latest doc-qa-capstone -- --template react-ts',
    estimatedTime: '15–20 hours',
  },
];

export const OFFICIAL_RESOURCES: OfficialResource[] = [
  { subject: 'React', label: 'React Learn', url: 'https://react.dev/learn', note: 'Official interactive React documentation' },
  { subject: 'Vite', label: 'Vite Guide', url: 'https://vite.dev/guide/', note: 'Project scaffolding, dev server & builds' },
  { subject: 'Node.js', label: 'Download Node.js (LTS)', url: 'https://nodejs.org/', note: 'JavaScript runtime & npm bundle' },
  { subject: 'VS Code', label: 'Download VS Code', url: 'https://code.visualstudio.com/', note: 'Primary code editor' },
  { subject: 'JavaScript', label: 'MDN JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', note: 'Language fundamentals & ES6+' },
  { subject: 'HTML / CSS', label: 'MDN Web Development', url: 'https://developer.mozilla.org/en-US/docs/Learn', note: 'Core web standards, Flexbox & Grid' },
  { subject: 'Tailwind CSS', label: 'Tailwind Docs', url: 'https://tailwindcss.com/docs', note: 'Utility-first styling & v4 setup' },
  { subject: 'MUI', label: 'MUI Getting Started', url: 'https://mui.com/material-ui/getting-started/', note: 'Material UI React components' },
  { subject: 'React Router', label: 'React Router Docs', url: 'https://reactrouter.com/', note: 'Multi-page routing & nested layouts' },
  { subject: 'Git', label: 'Git Documentation', url: 'https://git-scm.com/doc', note: 'Version control & GitHub workflow' },
];

export const ALL_SEGMENTS: { part: Part; sectionId: string; sectionTitle: string; segment: Segment }[] =
  CURRICULUM_PARTS.flatMap((part) =>
    part.sections.flatMap((section) =>
      section.segments.map((segment) => ({
        part,
        sectionId: section.id,
        sectionTitle: section.title,
        segment,
      }))
    )
  );
