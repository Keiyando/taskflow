/**
 * Type definitions for the TaskFlow block-based outliner application
 *
 * This module exports all type definitions used throughout the application,
 * including blocks, pages, databases, and editor state management.
 */

// Export all types from individual modules
export * from './blocks';
export * from './pages';
export * from './database';
export * from './editor';

/**
 * Common utility types
 */

/** Generic string-based identifier type */
export type ID = string;

/** Timestamp type for all date/time values */
export type Timestamp = Date;

/**
 * Brand types for type safety - prevents mixing different ID types
 */

/** Type-safe identifier for blocks */
export type BlockId = ID & { readonly brand: unique symbol };

/** Type-safe identifier for pages */
export type PageId = ID & { readonly brand: unique symbol };

/** Type-safe identifier for databases */
export type DatabaseId = ID & { readonly brand: unique symbol };

/**
 * Helper functions for ID generation and type casting
 */

/** Convert string to BlockId with type safety */
export const createBlockId = (id: string): BlockId => id as BlockId;

/** Convert string to PageId with type safety */
export const createPageId = (id: string): PageId => id as PageId;

/** Convert string to DatabaseId with type safety */
export const createDatabaseId = (id: string): DatabaseId => id as DatabaseId;
