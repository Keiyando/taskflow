# 仕様書 - TaskFlow (アウトライナー型)

## 1. アーキテクチャ概要

### 1.1 システム構成

```
taskflow/
├── src/
│   ├── app/                    # アプリケーションエントリー
│   ├── features/               # 機能別モジュール
│   │   ├── editor/            # ブロックエディタ
│   │   ├── blocks/            # ブロックタイプ定義
│   │   ├── pages/             # ページ管理
│   │   ├── database/          # データベース機能
│   │   └── search/            # 検索機能
│   ├── components/            # 共通コンポーネント
│   ├── hooks/                 # カスタムフック
│   ├── stores/                # Zustand stores
│   ├── types/                 # 型定義
│   └── utils/                 # ユーティリティ
```

### 1.2 データフロー

```mermaid
graph TD
    A[Block Editor] --> B[Block Store]
    B --> C[IndexedDB]
    B --> D[History Manager]
    D --> E[Undo/Redo Stack]
    B --> F[Selection Manager]
    F --> A
    G[Command Palette] --> B
```

## 2. コアデータモデル

### 2.1 ブロックモデル

```typescript
// ブロックの基本型
interface Block {
  id: string; // UUID
  type: BlockType; // ブロックタイプ
  content: BlockContent; // コンテンツ
  children: string[]; // 子ブロックのID配列
  parentId: string | null; // 親ブロックID
  pageId: string; // 所属ページID

  // 位置情報
  order: number; // 同階層での順序
  indent: number; // インデントレベル（0から開始）

  // 状態
  isExpanded: boolean; // 子要素の展開状態
  isSelected: boolean; // 選択状態
  isFocused: boolean; // フォーカス状態

  // メタデータ
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string; // 将来の拡張用
  lastEditedBy?: string; // 将来の拡張用

  // ブロック固有のプロパティ
  properties: BlockProperties;
}

// ブロックタイプ
type BlockType =
  | 'text' // テキスト
  | 'task' // タスク
  | 'heading1' // 見出し1
  | 'heading2' // 見出し2
  | 'heading3' // 見出し3
  | 'bullet' // 箇条書き
  | 'number' // 番号付きリスト
  | 'toggle' // トグルリスト
  | 'code' // コードブロック
  | 'quote' // 引用
  | 'divider' // 区切り線
  | 'page' // ページリンク
  | 'database' // インラインDB
  | 'embed'; // 埋め込み

// ブロックコンテンツ
interface BlockContent {
  text: string; // プレーンテキスト
  html?: string; // リッチテキストHTML
  annotations: TextAnnotation[]; // テキスト装飾
}

// テキスト装飾
interface TextAnnotation {
  start: number; // 開始位置
  end: number; // 終了位置
  type:
    | 'bold'
    | 'italic'
    | 'underline'
    | 'strikethrough'
    | 'code'
    | 'link'
    | 'color'
    | 'background';
  value?: string; // リンクURL、カラーコードなど
}

// ブロックプロパティ（タイプ別）
interface BlockProperties {
  // タスク用
  checked?: boolean;
  priority?: 'urgent' | 'high' | 'medium' | 'low';
  dueDate?: Date;
  reminder?: Date;
  recurring?: RecurringRule;
  estimatedMinutes?: number;
  actualMinutes?: number;
  assignee?: string;

  // 見出し用
  collapsed?: boolean;

  // コードブロック用
  language?: string;
  filename?: string;

  // トグル用
  summary?: string;

  // ページリンク用
  linkedPageId?: string;

  // データベース用
  databaseId?: string;
  viewType?: 'table' | 'board' | 'calendar' | 'gallery';

  // 共通
  tags?: string[];
  color?: string;
  backgroundColor?: string;
  width?: 'full' | 'half' | 'third';
}

// 繰り返しルール
interface RecurringRule {
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  interval: number;
  endDate?: Date;
  daysOfWeek?: number[]; // 0-6 (日-土)
  dayOfMonth?: number;
}
```

### 2.2 ページモデル

```typescript
interface Page {
  id: string;
  title: string;
  emoji?: string; // ページアイコン
  coverImage?: string; // カバー画像

  // ブロック管理
  rootBlockIds: string[]; // ルートレベルのブロックID
  blocks: Map<string, Block>; // ブロックマップ（高速アクセス用）

  // メタデータ
  createdAt: Date;
  updatedAt: Date;
  lastViewedAt: Date;

  // ページ設定
  settings: PageSettings;

  // リレーション
  parentPageId?: string; // 親ページ
  linkedPageIds: string[]; // リンクされているページ
  backlinks: string[]; // このページへのバックリンク

  // ステータス
  isTemplate: boolean;
  isArchived: boolean;
  isFavorite: boolean;
  isPinned: boolean;
}

interface PageSettings {
  font: 'default' | 'serif' | 'mono';
  fontSize: 'small' | 'medium' | 'large';
  fullWidth: boolean;
  showTableOfContents: boolean;
  showBacklinks: boolean;
  lock: boolean; // 編集ロック
}
```

### 2.3 データベースモデル

```typescript
interface Database {
  id: string;
  name: string;

  // スキーマ定義
  properties: DatabaseProperty[];

  // データ
  items: DatabaseItem[];

  // ビュー設定
  views: DatabaseView[];
  currentViewId: string;
}

interface DatabaseProperty {
  id: string;
  name: string;
  type: PropertyType;
  options?: PropertyOptions;
  required: boolean;
  isTitle: boolean; // タイトル列かどうか
}

type PropertyType =
  | 'text'
  | 'number'
  | 'select'
  | 'multiSelect'
  | 'date'
  | 'checkbox'
  | 'url'
  | 'email'
  | 'phone'
  | 'formula'
  | 'relation'
  | 'rollup';

interface DatabaseItem {
  id: string;
  properties: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

interface DatabaseView {
  id: string;
  name: string;
  type: 'table' | 'board' | 'calendar' | 'gallery' | 'list';

  // ビュー設定
  filter: FilterGroup;
  sort: SortRule[];
  groupBy?: string; // プロパティID

  // 表示設定
  hiddenProperties: string[];
  propertyOrder: string[];
  rowHeight: 'compact' | 'medium' | 'tall';
}
```

### 2.4 エディタ状態モデル

```typescript
interface EditorState {
  // 現在のページ
  currentPageId: string;
  currentPage: Page;

  // 選択状態
  selection: Selection;

  // 編集状態
  editingBlockId: string | null;
  isTyping: boolean;

  // 表示状態
  focusedBlockId: string | null;
  expandedBlocks: Set<string>;

  // 履歴
  history: HistoryState;

  // コマンドパレット
  commandPalette: CommandPaletteState;
}

interface Selection {
  type: 'none' | 'single' | 'multiple' | 'range';
  blockIds: string[];
  anchorBlockId?: string; // 範囲選択の開始点
  focusBlockId?: string; // 範囲選択の終了点

  // テキスト選択
  textSelection?: {
    blockId: string;
    start: number;
    end: number;
  };
}

interface HistoryState {
  past: EditorSnapshot[];
  future: EditorSnapshot[];
  canUndo: boolean;
  canRedo: boolean;
}

interface EditorSnapshot {
  timestamp: Date;
  blocks: Map<string, Block>;
  selection: Selection;
  description?: string; // "タスクを追加" など
}
```

## 3. ストア設計（Zustand）

### 3.1 ブロックストア

```typescript
interface BlockStore {
  // State
  pages: Map<string, Page>;
  currentPageId: string | null;
  selection: Selection;
  editingBlockId: string | null;

  // Block Actions
  createBlock: (params: CreateBlockParams) => string;
  updateBlock: (id: string, updates: Partial<Block>) => void;
  deleteBlock: (id: string) => void;

  // Block Movement
  moveBlock: (
    blockId: string,
    targetId: string,
    position: 'before' | 'after' | 'inside'
  ) => void;
  indentBlock: (blockId: string) => void;
  outdentBlock: (blockId: string) => void;

  // Block Transform
  transformBlock: (blockId: string, newType: BlockType) => void;
  mergeBlocks: (blockIds: string[]) => void;
  splitBlock: (blockId: string, position: number) => string;

  // Selection
  selectBlock: (blockId: string, multi?: boolean) => void;
  selectRange: (startId: string, endId: string) => void;
  clearSelection: () => void;

  // Page Actions
  createPage: (title?: string, templateId?: string) => string;
  updatePage: (id: string, updates: Partial<Page>) => void;
  deletePage: (id: string) => void;

  // Navigation
  navigateToPage: (pageId: string) => void;
  navigateToBlock: (blockId: string) => void;

  // History
  undo: () => void;
  redo: () => void;

  // Persistence
  save: () => Promise<void>;
  load: () => Promise<void>;

  // Search
  searchBlocks: (query: string, options?: SearchOptions) => SearchResult[];
}

interface CreateBlockParams {
  type: BlockType;
  content?: string;
  parentId?: string;
  afterBlockId?: string;
  properties?: Partial<BlockProperties>;
  pageId?: string;
}
```

### 3.2 UIストア

```typescript
interface UIStore {
  // Sidebar
  sidebarOpen: boolean;
  sidebarWidth: number;

  // Command Palette
  commandPaletteOpen: boolean;
  commandPaletteMode: 'search' | 'create' | 'navigate';

  // Modals
  activeModal: ModalType | null;
  modalProps: any;

  // Preferences
  theme: 'light' | 'dark' | 'system';
  fontSize: 'small' | 'medium' | 'large';
  fontFamily: 'default' | 'serif' | 'mono';
  reducedMotion: boolean;

  // Actions
  toggleSidebar: () => void;
  setSidebarWidth: (width: number) => void;
  openCommandPalette: (mode?: string) => void;
  closeCommandPalette: () => void;
  openModal: (type: ModalType, props?: any) => void;
  closeModal: () => void;
  setTheme: (theme: string) => void;
}
```

## 4. コンポーネント仕様

### 4.1 エディタコンポーネント

```typescript
// BlockEditor.tsx - メインエディタ
interface BlockEditorProps {
  pageId: string;
  readOnly?: boolean;
  onBlockChange?: (block: Block) => void;
  onSelectionChange?: (selection: Selection) => void;
}

// BlockRenderer.tsx - ブロック描画
interface BlockRendererProps {
  block: Block;
  isSelected: boolean;
  isEditing: boolean;
  depth: number;
  onEdit: () => void;
  onDelete: () => void;
  onIndent: () => void;
  onOutdent: () => void;
}

// BlockHandle.tsx - ドラッグハンドル
interface BlockHandleProps {
  blockId: string;
  onDragStart: () => void;
  onDragEnd: () => void;
  showMenu: boolean;
}

// InlineEditor.tsx - インライン編集
interface InlineEditorProps {
  block: Block;
  onSave: (content: string) => void;
  onCancel: () => void;
  onKeyDown: (e: KeyboardEvent) => void;
  autoFocus?: boolean;
}
```

### 4.2 ブロックタイプコンポーネント

```typescript
// TaskBlock.tsx
interface TaskBlockProps {
  block: Block;
  checked: boolean;
  onToggle: () => void;
  onPriorityChange: (priority: string) => void;
  onDueDateChange: (date: Date) => void;
}

// HeadingBlock.tsx
interface HeadingBlockProps {
  block: Block;
  level: 1 | 2 | 3;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

// DatabaseBlock.tsx
interface DatabaseBlockProps {
  block: Block;
  database: Database;
  view: DatabaseView;
  onViewChange: (viewId: string) => void;
  onItemClick: (itemId: string) => void;
}

// ToggleBlock.tsx
interface ToggleBlockProps {
  block: Block;
  expanded: boolean;
  onToggle: () => void;
  summary: string;
}
```

### 4.3 UI補助コンポーネント

```typescript
// CommandPalette.tsx
interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'search' | 'create' | 'navigate';
  onCommand: (command: Command) => void;
}

// BreadCrumbs.tsx
interface BreadCrumbsProps {
  path: PagePath[];
  onNavigate: (pageId: string) => void;
  showBlockPath?: boolean;
}

// BlockMenu.tsx
interface BlockMenuProps {
  blockId: string;
  position: { x: number; y: number };
  onAction: (action: BlockAction) => void;
  onClose: () => void;
}

// BacklinksPanel.tsx
interface BacklinksPanelProps {
  pageId: string;
  backlinks: Backlink[];
  onNavigate: (pageId: string, blockId?: string) => void;
}
```

## 5. キーボードショートカット仕様

### 5.1 エディタ操作

```typescript
const editorShortcuts = {
  // Navigation
  ArrowUp: 'focusPreviousBlock',
  ArrowDown: 'focusNextBlock',
  ArrowLeft: 'focusParentBlock',
  ArrowRight: 'focusFirstChildBlock',

  // Block Operations
  Enter: 'createNewBlock',
  'Shift+Enter': 'createNewBlockWithoutBreak',
  Backspace: 'deleteBlockOrMerge',
  Delete: 'deleteForward',

  // Indentation
  Tab: 'indentBlock',
  'Shift+Tab': 'outdentBlock',

  // Selection
  'Cmd+A': 'selectAll',
  'Shift+ArrowUp': 'extendSelectionUp',
  'Shift+ArrowDown': 'extendSelectionDown',

  // Transform
  'Cmd+Shift+1': 'transformToHeading1',
  'Cmd+Shift+2': 'transformToHeading2',
  'Cmd+Shift+3': 'transformToHeading3',
  'Cmd+Shift+4': 'transformToTask',
  'Cmd+Shift+5': 'transformToBullet',
  'Cmd+Shift+6': 'transformToNumber',

  // History
  'Cmd+Z': 'undo',
  'Cmd+Shift+Z': 'redo',

  // Page Operations
  'Cmd+N': 'createNewPage',
  'Cmd+K': 'openCommandPalette',
  'Cmd+P': 'quickPageSwitch',
  'Cmd+/': 'toggleBlockComment',

  // Copy/Paste
  'Cmd+C': 'copyBlocks',
  'Cmd+X': 'cutBlocks',
  'Cmd+V': 'pasteBlocks',
  'Cmd+D': 'duplicateBlocks',
};
```

### 5.2 マークダウンショートカット

````typescript
const markdownShortcuts = {
  '# ': 'heading1',
  '## ': 'heading2',
  '### ': 'heading3',
  '- ': 'bullet',
  '* ': 'bullet',
  '1. ': 'number',
  '[] ': 'task',
  '[x] ': 'taskChecked',
  '> ': 'quote',
  '```': 'code',
  '---': 'divider',
  '[[': 'pageLink',
  '/': 'commandMenu',
};
````

## 6. パフォーマンス最適化

### 6.1 仮想化戦略

```typescript
// 大量ブロックの仮想スクロール
interface VirtualizedBlockList {
  blocks: Block[];
  viewportHeight: number;
  blockHeight: number | ((block: Block) => number);
  overscan: number; // ビューポート外の余裕

  // 計算結果
  visibleRange: { start: number; end: number };
  offsetY: number;
  totalHeight: number;
}

// レンダリング最適化
const RenderOptimization = {
  // Memo化
  memoizeBlockComponents: true,
  memoizeSelectionState: true,

  // バッチ更新
  batchDOMUpdates: true,
  debounceTime: 16, // 60fps

  // 遅延読み込み
  lazyLoadImages: true,
  lazyLoadEmbeds: true,
  lazyLoadDatabases: true,
};
```

### 6.2 データ構造最適化

```typescript
// ブロックツリーの効率的な操作
class BlockTree {
  private blocks: Map<string, Block>;
  private childrenMap: Map<string, string[]>;
  private parentMap: Map<string, string>;

  // O(1) アクセス
  getBlock(id: string): Block | undefined;

  // O(1) 親子関係
  getChildren(id: string): Block[];
  getParent(id: string): Block | undefined;

  // O(log n) 順序操作
  insertAfter(blockId: string, newBlock: Block): void;
  moveBlock(blockId: string, targetId: string): void;

  // 効率的な走査
  traverse(callback: (block: Block, depth: number) => void): void;

  // 差分検出
  diff(other: BlockTree): BlockDiff[];
}
```

## 7. データ永続化

### 7.1 IndexedDB スキーマ

```typescript
const DB_NAME = 'TaskFlowDB';
const DB_VERSION = 2;

interface TaskFlowDatabase {
  pages: {
    key: string; // pageId
    value: Page;
    indexes: {
      'by-title': string;
      'by-updated': Date;
      'by-parent': string;
    };
  };

  blocks: {
    key: string; // blockId
    value: Block;
    indexes: {
      'by-page': string;
      'by-type': BlockType;
      'by-parent': string;
      'by-updated': Date;
    };
  };

  databases: {
    key: string; // databaseId
    value: Database;
    indexes: {
      'by-name': string;
    };
  };

  media: {
    key: string; // mediaId
    value: MediaObject;
    indexes: {
      'by-page': string;
      'by-type': string;
    };
  };

  settings: {
    key: string;
    value: any;
  };
}

interface MediaObject {
  id: string;
  type: 'image' | 'file' | 'video';
  name: string;
  size: number;
  url: string; // blob URL or data URI
  pageId: string;
  uploadedAt: Date;
}
```

### 7.2 同期戦略

```typescript
interface SyncStrategy {
  // ローカル変更の追跡
  trackLocalChanges: boolean;

  // 自動保存
  autoSave: boolean;
  autoSaveDelay: number; // ミリ秒

  // 競合解決
  conflictResolution: 'local-first' | 'remote-first' | 'manual';

  // バックアップ
  backupEnabled: boolean;
  backupInterval: number; // 時間
  maxBackups: number;

  // エクスポート
  exportFormats: ('json' | 'markdown' | 'notion')[];
}
```

## 8. エラーハンドリング

### 8.1 エラー型定義

```typescript
class BlockError extends Error {
  constructor(
    message: string,
    public blockId: string,
    public operation: string,
    public details?: any
  ) {
    super(message);
    this.name = 'BlockError';
  }
}

class PageError extends Error {
  constructor(
    message: string,
    public pageId: string,
    public operation: string
  ) {
    super(message);
    this.name = 'PageError';
  }
}

class SyncError extends Error {
  constructor(
    message: string,
    public conflicts: Conflict[]
  ) {
    super(message);
    this.name = 'SyncError';
  }
}
```

### 8.2 エラーリカバリー

```typescript
interface ErrorRecovery {
  // 自動リカバリー
  autoRecover: boolean;
  maxRetries: number;
  retryDelay: number;

  // スナップショット
  createSnapshot: () => Promise<Snapshot>;
  restoreSnapshot: (snapshot: Snapshot) => Promise<void>;

  // 破損データの修復
  repairCorruptedBlock: (blockId: string) => Promise<Block>;
  repairCorruptedPage: (pageId: string) => Promise<Page>;

  // ユーザー通知
  notifyUser: (error: Error, severity: 'low' | 'medium' | 'high') => void;
}
```

---

**バージョン**: 2.0.0（アウトライナー型）
**最終更新日**: 2024年12月
**次のステップ**: UI/UXガイドラインの策定と実装開始
