import type { BlockId, PageId, Timestamp } from './index';
import type {
  Block,
  Selection,
  CreateBlockParams,
  UpdateBlockParams,
} from './blocks';

/**
 * Editor state interface managing the complete editing context
 */
export interface EditorState {
  /** Currently active page ID */
  currentPageId: PageId | null;

  /** Current block selection state */
  selection: Selection;

  /** Currently focused block ID */
  focusedBlockId: BlockId | null;

  /** Currently editing block ID (when in edit mode) */
  editingBlockId: BlockId | null;

  /** Cursor position within the focused block */
  cursorPosition: number;

  /** Whether the editor is in edit mode */
  isEditing: boolean;

  /** Whether drag operation is in progress */
  isDragging: boolean;

  /** Block being dragged (if any) */
  draggedBlockId: BlockId | null;

  /** Current drag target information */
  dragTarget: DragTarget | null;

  /** Command palette visibility */
  isCommandPaletteOpen: boolean;

  /** Block menu visibility and position */
  blockMenu: BlockMenuState | null;

  /** Clipboard content */
  clipboard: ClipboardContent | null;

  /** Last interaction timestamp for auto-save */
  lastInteractionAt: Timestamp;
}

/**
 * Drag target information for drag and drop operations
 */
export interface DragTarget {
  /** Target block ID */
  blockId: BlockId;

  /** Drop position relative to target */
  position: 'before' | 'after' | 'inside';

  /** Whether the drop is valid */
  isValid: boolean;
}

/**
 * Block menu state for context menus and type selection
 */
export interface BlockMenuState {
  /** Block ID where menu is shown */
  blockId: BlockId;

  /** Menu type */
  type: 'block-type' | 'context' | 'slash-command';

  /** Menu position coordinates */
  position: {
    x: number;
    y: number;
  };

  /** Current search query in menu */
  query: string;

  /** Selected menu item index */
  selectedIndex: number;
}

/**
 * Clipboard content for copy/paste operations
 */
export interface ClipboardContent {
  /** Type of clipboard content */
  type: 'blocks' | 'text' | 'html';

  /** Serialized blocks data */
  blocks?: Block[];

  /** Plain text content */
  text?: string;

  /** HTML content */
  html?: string;

  /** Timestamp when content was copied */
  copiedAt: Timestamp;
}

/**
 * History state for undo/redo functionality
 */
export interface HistoryState {
  /** Stack of previous states */
  undoStack: HistoryEntry[];

  /** Stack of undone states (for redo) */
  redoStack: HistoryEntry[];

  /** Maximum number of entries to keep */
  maxEntries: number;

  /** Current position in history */
  currentPosition: number;

  /** Whether currently applying a history change */
  isApplyingHistory: boolean;
}

/**
 * Single history entry representing a reversible operation
 */
export interface HistoryEntry {
  /** Unique identifier for the entry */
  id: string;

  /** Type of operation performed */
  type: HistoryOperationType;

  /** Timestamp when operation occurred */
  timestamp: Timestamp;

  /** Description of the operation */
  description: string;

  /** Data needed to undo the operation */
  undoData: HistoryOperationData;

  /** Data needed to redo the operation */
  redoData: HistoryOperationData;

  /** Page ID where operation occurred */
  pageId: PageId;

  /** Block IDs affected by the operation */
  affectedBlockIds: BlockId[];
}

/**
 * Types of operations that can be recorded in history
 */
export type HistoryOperationType =
  | 'create-block'
  | 'delete-block'
  | 'update-block'
  | 'move-block'
  | 'indent-block'
  | 'outdent-block'
  | 'transform-block'
  | 'merge-blocks'
  | 'split-block'
  | 'bulk-operation';

/**
 * Data payload for history operations
 */
export interface HistoryOperationData {
  /** Operation type */
  type: HistoryOperationType;

  /** Parameters for create operations */
  createParams?: CreateBlockParams[];

  /** Parameters for update operations */
  updateParams?: Array<{ blockId: BlockId; updates: UpdateBlockParams }>;

  /** Block IDs for delete operations */
  deleteBlockIds?: BlockId[];

  /** Move operation parameters */
  moveParams?: Array<{
    blockId: BlockId;
    oldParentId: BlockId | null;
    newParentId: BlockId | null;
    oldOrder: number;
    newOrder: number;
  }>;

  /** Complete block snapshots for complex operations */
  blockSnapshots?: Block[];

  /** Custom operation data */
  customData?: Record<string, unknown>;
}

/**
 * Search state for text search functionality
 */
export interface SearchState {
  /** Current search query */
  query: string;

  /** Whether search is active */
  isActive: boolean;

  /** Search results */
  results: SearchResult[];

  /** Currently selected result index */
  selectedIndex: number;

  /** Whether case-sensitive search is enabled */
  caseSensitive: boolean;

  /** Whether regex search is enabled */
  useRegex: boolean;

  /** Search scope */
  scope: 'current-page' | 'all-pages' | 'selected-blocks';
}

/**
 * Individual search result
 */
export interface SearchResult {
  /** Block containing the match */
  blockId: BlockId;

  /** Page containing the block */
  pageId: PageId;

  /** Match position in block content */
  start: number;

  /** Match end position */
  end: number;

  /** Context around the match */
  context: string;

  /** Match relevance score */
  score: number;
}

/**
 * Keyboard shortcut context
 */
export interface KeyboardContext {
  /** Currently pressed keys */
  pressedKeys: Set<string>;

  /** Whether any modifier keys are pressed */
  hasModifiers: boolean;

  /** Platform-specific modifier key mapping */
  modifierKey: 'cmd' | 'ctrl';

  /** Current shortcut scope */
  scope: 'global' | 'editor' | 'menu' | 'modal';

  /** Whether shortcuts are temporarily disabled */
  disabled: boolean;
}
