import type { PageId, BlockId, Timestamp } from './index';
import type { Block } from './blocks';

/**
 * Core page interface representing a document/page in the application
 * Pages contain blocks and maintain their own metadata and settings
 */
export interface Page {
  /** Unique identifier for the page */
  id: PageId;

  /** Display title of the page */
  title: string;

  /** Optional emoji icon for the page */
  emoji?: string;

  /** Optional cover image URL */
  coverImage?: string;

  // Block management
  /** Array of root-level block IDs */
  rootBlockIds: BlockId[];

  /** Map of all blocks contained in this page */
  blocks: Map<BlockId, Block>;

  // Metadata
  /** Timestamp when the page was created */
  createdAt: Timestamp;

  /** Timestamp when the page was last updated */
  updatedAt: Timestamp;

  /** Timestamp when the page was last viewed */
  lastViewedAt: Timestamp;

  // Page settings
  /** Display and behavior settings for the page */
  settings: PageSettings;

  // Relations
  /** Parent page ID for hierarchical organization */
  parentPageId?: PageId;

  /** Array of pages linked from this page */
  linkedPageIds: PageId[];

  /** Array of pages that link to this page */
  backlinks: PageId[];

  // Status
  /** Whether this page serves as a template */
  isTemplate: boolean;

  /** Whether the page is archived */
  isArchived: boolean;

  /** Whether the page is marked as favorite */
  isFavorite: boolean;

  /** Whether the page is pinned to navigation */
  isPinned: boolean;
}

/**
 * Configuration settings for page display and behavior
 */
export interface PageSettings {
  /** Font family for the page content */
  font: 'default' | 'serif' | 'mono';

  /** Font size setting */
  fontSize: 'small' | 'medium' | 'large';

  /** Whether to use full width layout */
  fullWidth: boolean;

  /** Whether to show table of contents */
  showTableOfContents: boolean;

  /** Whether to show backlinks section */
  showBacklinks: boolean;

  /** Whether the page is locked for editing */
  lock: boolean;
}

/**
 * Parameters for creating a new page
 */
export interface CreatePageParams {
  /** Initial title for the page (optional) */
  title?: string;

  /** Template page to copy structure from (optional) */
  templateId?: PageId;

  /** Parent page for hierarchical organization (optional) */
  parentPageId?: PageId;

  /** Emoji icon for the page (optional) */
  emoji?: string;
}

/**
 * Represents a single step in a page navigation path
 */
export interface PagePath {
  /** Page identifier */
  pageId: PageId;

  /** Page title */
  title: string;

  /** Page emoji icon (optional) */
  emoji?: string;
}

/**
 * Information about a backlink to this page from another page
 */
export interface Backlink {
  /** Source page containing the link */
  pageId: PageId;

  /** Block containing the link */
  blockId: BlockId;

  /** Surrounding text context */
  context: string;

  /** Title of the source page */
  title: string;
}
