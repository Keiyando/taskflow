import type { DatabaseId, Timestamp } from './index';

/**
 * Core database interface representing a structured data collection
 */
export interface Database {
  /** Unique identifier for the database */
  id: DatabaseId;

  /** Display name of the database */
  name: string;

  // Schema
  /** Array of property definitions (columns) */
  properties: DatabaseProperty[];

  // Data
  /** Array of data items (rows) */
  items: DatabaseItem[];

  // Views
  /** Array of view configurations */
  views: DatabaseView[];

  /** Currently active view ID */
  currentViewId: string;
}

/**
 * All supported property types in database columns
 */
export type PropertyType =
  | 'text' // Plain text input
  | 'number' // Numeric values
  | 'select' // Single choice from options
  | 'multiSelect' // Multiple choices from options
  | 'date' // Date/datetime values
  | 'checkbox' // Boolean checkbox
  | 'url' // URL validation
  | 'email' // Email validation
  | 'phone' // Phone number validation
  | 'formula' // Calculated values
  | 'relation' // Link to other database items
  | 'rollup'; // Aggregated values from relations

/**
 * Definition of a database property/column
 */
export interface DatabaseProperty {
  /** Unique identifier for the property */
  id: string;

  /** Display name of the property */
  name: string;

  /** Type of data this property holds */
  type: PropertyType;

  /** Type-specific configuration options */
  options?: PropertyOptions;

  /** Whether this property is required */
  required: boolean;

  /** Whether this property serves as the item title */
  isTitle: boolean;
}

/**
 * Configuration options for different property types
 */
export interface PropertyOptions {
  // Select/MultiSelect options
  /** Available options for select/multi-select properties */
  selectOptions?: SelectOption[];

  // Number formatting
  /** Number display format */
  numberFormat?: 'number' | 'currency' | 'percent';

  // Date formatting
  /** Date display format */
  dateFormat?: 'relative' | 'date' | 'datetime';

  // Formula expression
  /** Formula expression for calculated values */
  formula?: string;

  // Relation target
  /** Target database for relation properties */
  relationTarget?: DatabaseId;

  // Rollup configuration
  /** Property to aggregate in rollup */
  rollupProperty?: string;

  /** Aggregation function for rollup */
  rollupFunction?: 'count' | 'sum' | 'avg' | 'min' | 'max';
}

/**
 * Option for select and multi-select properties
 */
export interface SelectOption {
  /** Unique identifier for the option */
  id: string;

  /** Display name of the option */
  name: string;

  /** Color for visual distinction */
  color: string;
}

/**
 * Individual item/row in a database
 */
export interface DatabaseItem {
  /** Unique identifier for the item */
  id: string;

  /** Property values keyed by property ID */
  properties: Record<string, unknown>;

  /** Timestamp when the item was created */
  createdAt: Timestamp;

  /** Timestamp when the item was last updated */
  updatedAt: Timestamp;
}

/**
 * Supported database view types
 */
export type ViewType = 'table' | 'board' | 'calendar' | 'gallery' | 'list';

/**
 * Database view configuration for displaying data
 */
export interface DatabaseView {
  /** Unique identifier for the view */
  id: string;

  /** Display name of the view */
  name: string;

  /** Type of view (table, board, etc.) */
  type: ViewType;

  // Filtering and sorting
  /** Filter configuration for the view */
  filter: FilterGroup;

  /** Sorting rules for the view */
  sort: SortRule[];

  /** Property ID to group items by (optional) */
  groupBy?: string;

  // Display settings
  /** Array of hidden property IDs */
  hiddenProperties: string[];

  /** Custom order of properties */
  propertyOrder: string[];

  /** Row height setting */
  rowHeight: 'compact' | 'medium' | 'tall';

  // Board-specific settings
  /** Property to use for board columns */
  boardGroupProperty?: string;

  // Calendar-specific settings
  /** Property to use for calendar dates */
  calendarDateProperty?: string;
}

/**
 * Group of filter conditions with logical operator
 */
export interface FilterGroup {
  /** Logical operator combining conditions */
  operator: 'and' | 'or';

  /** Array of filter conditions */
  conditions: FilterCondition[];
}

/**
 * Individual filter condition
 */
export interface FilterCondition {
  /** Property ID to filter on */
  property: string;

  /** Comparison operator */
  operator: FilterOperator;

  /** Value to compare against */
  value: unknown;
}

/**
 * Available filter operators for database queries
 */
export type FilterOperator =
  | 'equals'
  | 'not_equals'
  | 'contains'
  | 'not_contains'
  | 'starts_with'
  | 'ends_with'
  | 'is_empty'
  | 'is_not_empty'
  | 'greater_than'
  | 'less_than'
  | 'greater_than_or_equal'
  | 'less_than_or_equal'
  | 'before'
  | 'after'
  | 'on_or_before'
  | 'on_or_after';

/**
 * Sorting rule for database views
 */
export interface SortRule {
  /** Property ID to sort by */
  property: string;

  /** Sort direction */
  direction: 'asc' | 'desc';
}
