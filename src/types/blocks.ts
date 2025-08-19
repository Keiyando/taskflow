import type { BlockId, PageId, Timestamp } from './index';

/**
 * All supported block types in the editor
 * Each type defines the structure and behavior of a block
 */
export type BlockType =
  | 'text' // Plain text content
  | 'task' // Checkbox with task properties
  | 'heading1' // Level 1 heading
  | 'heading2' // Level 2 heading
  | 'heading3' // Level 3 heading
  | 'bullet' // Bulleted list item
  | 'number' // Numbered list item
  | 'toggle' // Collapsible content block
  | 'code' // Code block with syntax highlighting
  | 'quote' // Blockquote
  | 'divider' // Horizontal rule/separator
  | 'page' // Link to another page
  | 'database' // Embedded database view
  | 'embed'; // External content embed

/**
 * Content structure for a block including text and formatting
 */
export interface BlockContent {
  /** Plain text content of the block */
  text: string;

  /** Optional HTML representation (for rich content) */
  html?: string;

  /** Array of text formatting annotations */
  annotations: TextAnnotation[];
}

/**
 * Text annotation for rich formatting within block content
 */
export interface TextAnnotation {
  /** Start position of the annotation in the text */
  start: number;

  /** End position of the annotation in the text */
  end: number;

  /** Type of formatting to apply */
  type:
    | 'bold'
    | 'italic'
    | 'underline'
    | 'strikethrough'
    | 'code'
    | 'link'
    | 'color'
    | 'background';

  /** Additional value for certain annotation types (e.g., URL for links, hex color for colors) */
  value?: string;
}

/**
 * Core block interface representing a single content block in the editor
 * Blocks form a hierarchical tree structure within pages
 */
export interface Block {
  /** Unique identifier for the block */
  id: BlockId;

  /** Type of block determining its behavior and rendering */
  type: BlockType;

  /** Content and formatting of the block */
  content: BlockContent;

  /** Array of child block IDs */
  children: BlockId[];

  /** Parent block ID (null for root-level blocks) */
  parentId: BlockId | null;

  /** Page that contains this block */
  pageId: PageId;

  // Hierarchy properties
  /** Order among siblings for consistent positioning */
  order: number;

  /** Indentation level (0-based) */
  indent: number;

  // State properties
  /** Whether the block is expanded (for collapsible blocks) */
  isExpanded: boolean;

  /** Whether the block is currently selected */
  isSelected: boolean;

  /** Whether the block currently has focus */
  isFocused: boolean;

  // Metadata
  /** Timestamp when the block was created */
  createdAt: Timestamp;

  /** Timestamp when the block was last updated */
  updatedAt: Timestamp;

  /** User ID who created the block (optional) */
  createdBy?: string;

  /** User ID who last edited the block (optional) */
  lastEditedBy?: string;

  /** Block-type specific properties */
  properties: BlockProperties;
}

/**
 * Properties specific to different block types
 * Only relevant properties are set based on the block type
 */
export interface BlockProperties {
  // Task properties
  checked?: boolean;
  priority?: 'urgent' | 'high' | 'medium' | 'low';
  dueDate?: Timestamp;
  reminder?: Timestamp;
  recurring?: RecurringRule;
  estimatedMinutes?: number;
  actualMinutes?: number;
  assignee?: string;

  // Heading properties
  collapsed?: boolean;

  // Code block properties
  language?: string;
  filename?: string;

  // Toggle properties
  summary?: string;

  // Page link properties
  linkedPageId?: PageId;

  // Database properties
  databaseId?: string;
  viewType?: 'table' | 'board' | 'calendar' | 'gallery';

  // Common properties
  tags?: string[];
  color?: string;
  backgroundColor?: string;
  width?: 'full' | 'half' | 'third';
}

/**
 * Rules for recurring tasks
 */
export interface RecurringRule {
  /** How often the task repeats */
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';

  /** Interval between repetitions (e.g., every 2 weeks) */
  interval: number;

  /** Optional end date for the recurrence */
  endDate?: Timestamp;

  /** Days of the week for weekly recurrence (0-6, Sunday-Saturday) */
  daysOfWeek?: number[];

  /** Day of the month for monthly/yearly recurrence */
  dayOfMonth?: number;
}

/**
 * Parameters for creating a new block
 */
export interface CreateBlockParams {
  /** Type of block to create */
  type: BlockType;

  /** Initial text content (optional) */
  content?: string;

  /** Parent block ID for nested blocks (optional) */
  parentId?: BlockId;

  /** Block ID to insert after (for positioning) */
  afterBlockId?: BlockId;

  /** Initial block properties (optional) */
  properties?: Partial<BlockProperties>;

  /** Page to create the block in (uses current page if not specified) */
  pageId?: PageId;
}

/**
 * Parameters for updating an existing block
 */
export interface UpdateBlockParams {
  /** Content updates (optional) */
  content?: Partial<BlockContent>;

  /** Property updates (optional) */
  properties?: Partial<BlockProperties>;

  /** New parent ID for moving blocks (optional) */
  parentId?: BlockId;

  /** New order among siblings (optional) */
  order?: number;

  /** New indentation level (optional) */
  indent?: number;
}

/**
 * Selection state representing which blocks are currently selected
 */
export interface Selection {
  /** Type of selection */
  type: 'none' | 'single' | 'multiple' | 'range';

  /** Array of selected block IDs */
  blockIds: BlockId[];

  /** Anchor block for range selections (optional) */
  anchorBlockId?: BlockId;

  /** Focus block for range selections (optional) */
  focusBlockId?: BlockId;

  /** Text selection within a specific block (optional) */
  textSelection?: {
    /** Block containing the text selection */
    blockId: BlockId;

    /** Start position of text selection */
    start: number;

    /** End position of text selection */
    end: number;
  };
}
