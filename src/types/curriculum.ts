export type LabMode =
  | 'roadmap'
  | 'terminal'
  | 'vscode'
  | 'file-tree'
  | 'code-preview'
  | 'website-builder'
  | 'responsive'
  | 'styling-compare'
  | 'router-api'
  | 'checklist';

export interface TableData {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface TerminalStep {
  promptDir: string;
  command: string;
  output: string[];
  interactivePrompts?: {
    question: string;
    choices: string[];
    selected: string;
  }[];
  opensBrowserUrl?: string;
}

export interface FileTreeNode {
  name: string;
  path: string;
  type: 'folder' | 'file';
  description: string;
  code?: string;
  children?: FileTreeNode[];
}

export interface Segment {
  id: string;
  code: string; // e.g. "2.1"
  title: string;
  summary: string;
  labMode: LabMode;
  explanation: string[];
  callout?: {
    title: string;
    body: string;
    tone?: 'info' | 'tip' | 'warning';
  };
  bullets?: string[];
  table?: TableData;
  secondaryTable?: TableData;
  terminalSteps?: TerminalStep[];
  shellHint?: string[];
  codeSnippet?: {
    filename: string;
    language: 'jsx' | 'tsx' | 'css' | 'json' | 'js' | 'bash';
    code: string;
    editable?: boolean;
    previewType?:
      | 'first-edit'
      | 'main-render'
      | 'header-comp'
      | 'props-cards'
      | 'usestate-counter'
      | 'useeffect-log'
      | 'vscode-settings'
      | 'tailwind-demo'
      | 'mui-demo'
      | 'form-zod'
      | 'vitest-run'
      | 'jsx-rules'
      | 'lists-filter'
      | 'conditional-events'
      | 'tailwind-grid'
      | 'context-api'
      | 'env-vars';
  };
  fileTree?: FileTreeNode[];
  websiteBuilderDefaultStep?: number;
  routerApiVariant?: 'router' | 'api';
  checklistVariant?: 'roadmap' | 'concepts' | 'six-week' | 'projects' | 'lesson-1';
}

export interface Section {
  id: string;
  number: string;
  title: string;
  partId: string;
  segments: Segment[];
}

export interface Part {
  id: string;
  label: string; // e.g. "Part 1"
  title: string;
  sections: Section[];
}

export interface WeekPlan {
  week: number;
  title: string;
  subtitle: string;
  tasks: string[];
}

export interface ProjectBlueprint {
  id: number;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  summary: string;
  features: string[];
  skills: string[];
  recommendedPartId: string;
  starterCommand: string;
  estimatedTime: string;
}

export interface OfficialResource {
  subject: string;
  label: string;
  url: string;
  note: string;
}
