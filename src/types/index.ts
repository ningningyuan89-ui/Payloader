/** Bilingual text: either a plain string (treated as zh) or { zh, en } object */
export type I18nText = string | { zh: string; en: string };

export interface PayloadItem {
  id: string;
  name: I18nText;
  description: I18nText;
  category: I18nText;
  subCategory?: I18nText;
  tags: string[];
  prerequisites?: I18nText[];
  execution: PayloadExecution[];
  analysis?: I18nText;
  opsecTips?: I18nText[];
  wafBypass?: PayloadExecution[];
  edrBypass?: PayloadExecution[];
  references?: string[];
  tutorial?: TutorialContent;
}

export interface PayloadExecution {
  title: I18nText;
  command: string;
  syntaxBreakdown?: SyntaxPart[];
  description?: I18nText;
  platform?: 'windows' | 'linux' | 'all';
  requiresAdmin?: boolean;
}

export interface SyntaxPart {
  part: string;
  explanation: I18nText;
  type?: 'command' | 'parameter' | 'value' | 'operator' | 'variable' | 'header' | 'technique' | 'format' | 'function' | 'keyword' | 'encoding' | 'method' | 'domain' | 'tag' | 'path' | 'json' | 'concept' | 'char' | 'tool-mode';
}

export interface TutorialContent {
  overview: I18nText;
  vulnerability: I18nText;
  exploitation: I18nText;
  mitigation: I18nText;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface ToolCommand {
  id: string;
  name: I18nText;
  description: I18nText;
  category: I18nText;
  commands: ToolCommandItem[];
  installation?: I18nText;
  references?: string[];
}

export interface ToolCommandItem {
  name: I18nText;
  command: string;
  description: I18nText;
  syntaxBreakdown?: SyntaxPart[];
  examples?: I18nText[];
  platform?: 'windows' | 'linux' | 'all';
}

export interface NavItem {
  id: string;
  name: I18nText;
  icon?: string;
  children?: NavItem[];
  payloadId?: string;
  toolId?: string;
}

export interface GlobalVariable {
  key: string;
  value: string;
  description: I18nText;
}

export interface TreeNode {
  id: string;
  name: I18nText;
  children?: TreeNode[];
  isExpanded?: boolean;
  isSelected?: boolean;
  payloadId?: string;
  toolId?: string;
  icon?: string;
}

// === 新增：动态管理类型（追加到原有文件末尾）===
export interface Category {
  id: string;
  name: string;
  nameEn: string;
  description?: string;
  descriptionEn?: string;
  parentId?: string;
  type: 'web' | 'intranet' | 'tool';
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface PayloadExecution {
  title: string;
  command: string;
  description?: string;
  platform?: string;
}

export interface AttackChainStep {
  step: number;
  title: string;
  description: string;
  command?: string;
}

export interface Category {
  id: string;
  name: string;
  nameEn: string;
  description?: string;
  descriptionEn?: string;
  parentId?: string;
  type: 'web' | 'intranet' | 'tool';
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface PayloadExecution {
  title: string;
  command: string;
  description?: string;
  platform?: string;
}

export interface AttackChainStep {
  step: number;
  title: string;
  description: string;
  command?: string;
}

export interface Tutorial {
  overview: I18nText;
  principle: I18nText;
  exploit: I18nText;
  defense: I18nText;
}

export interface ManagedPayload {
  id: string;
  categoryId: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  mainPayload: string;
  executionCommands: PayloadExecution[];
  attackChain?: AttackChainStep[];
  analysis?: I18nText;
  tutorial?: Tutorial;
  tags: string[];
  prerequisites?: I18nText[];
  middleware?: string[];
  components?: string[];
  difficulty?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  status: 'draft' | 'published';
  createdAt: Date;
  updatedAt: Date;
  isCustom: boolean;
}
