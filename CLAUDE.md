# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**TaskFlow** - A block-based outliner application inspired by Notion, focusing on seamless task management and note-taking integration.

### Core Philosophy

"Manage tasks at the speed of thought" - Creating a frictionless environment where ideas naturally transform into structured tasks.

### Key Features

- Block-based editor with infinite hierarchical nesting
- Task management with GTD methodology integration
- Page system with bidirectional linking
- Inline databases with multiple views
- Full-text search with incremental results
- Template system for reusable structures
- PWA capabilities with complete offline support
- Keyboard-first design with extensive shortcuts

### Tech Stack

- **Frontend Framework**: React 18.3+ with TypeScript 5.5+
- **Build Tool**: Vite 5+
- **Styling**: Tailwind CSS 3.4+ / shadcn/ui
- **State Management**: Zustand + Immer
- **Editor Core**: ContentEditable (considering ProseMirror/Slate.js)
- **Virtualization**: react-window
- **Drag & Drop**: @dnd-kit
- **Keyboard Shortcuts**: react-hotkeys-hook
- **Data Persistence**: IndexedDB with Dexie.js

## Quick Start

### Initial Setup (Ticket #001)

```bash
# Create Vite project with React TypeScript template
npm create vite@latest . -- --template react-ts

# Install core dependencies
npm install zustand immer react-hotkeys-hook
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
npm install react-window react-window-infinite-loader

# Install dev dependencies
npm install -D @types/react @types/react-dom
npm install -D tailwindcss postcss autoprefixer @tailwindcss/typography
npm install -D eslint prettier eslint-config-prettier
npm install -D @typescript-eslint/parser @typescript-eslint/eslint-plugin

# Initialize Tailwind CSS
npx tailwindcss init -p

# Initialize shadcn/ui
npx shadcn-ui@latest init
```

### Development Commands

```bash
npm run dev          # Start development server (http://localhost:5173)
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run format       # Format with Prettier
npm run type-check   # TypeScript type checking
```

### 🔥 Current Development Status

- **Development Server**: ✅ Running at http://localhost:5173
- **Ticket #001**: ✅ Complete - Project setup finished
- **Next**: Ready for Ticket #002 (Data Models & Types)

**Note**: Development server is continuously running - no need to restart unless specified.

### Testing Setup (Ticket #019)

```bash
# Testing dependencies
npm install -D vitest @vitest/ui
npm install -D @testing-library/react @testing-library/jest-dom @testing-library/user-event
npm install -D @playwright/test

# Run tests
npm run test         # Unit tests with Vitest
npm run test:ui      # Vitest UI
npm run test:e2e     # E2E tests with Playwright
npm run test:coverage # Coverage report
```

### Database & Persistence (Ticket #014)

```bash
# IndexedDB wrapper
npm install dexie

# Import/Export utilities
npm install papaparse file-saver jszip
```

## Architecture

### Directory Structure

```
taskflow/
├── src/
│   ├── app/                    # Application entry & routing
│   │   ├── App.tsx            # Main app component
│   │   ├── router.tsx         # Route definitions
│   │   └── providers.tsx      # Context providers
│   │
│   ├── features/              # Feature-based modules
│   │   ├── editor/           # Block editor core
│   │   │   ├── components/
│   │   │   │   ├── BlockEditor.tsx
│   │   │   │   ├── InlineEditor.tsx
│   │   │   │   └── CommandMenu.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useEditorState.ts
│   │   │   └── utils/
│   │   │       └── markdown-parser.ts
│   │   │
│   │   ├── blocks/           # Block implementations
│   │   │   ├── components/
│   │   │   │   ├── TextBlock.tsx
│   │   │   │   ├── TaskBlock.tsx
│   │   │   │   ├── HeadingBlock.tsx
│   │   │   │   └── DatabaseBlock.tsx
│   │   │   └── utils/
│   │   │       └── block-transforms.ts
│   │   │
│   │   ├── pages/            # Page management
│   │   ├── database/         # Database features
│   │   ├── search/           # Search functionality
│   │   ├── tasks/            # Task views
│   │   ├── templates/        # Template system
│   │   └── import-export/    # Data I/O
│   │
│   ├── components/           # Shared components
│   │   ├── ui/              # shadcn/ui components
│   │   ├── layouts/         # Layout components
│   │   ├── Sidebar.tsx      # Navigation sidebar
│   │   └── CommandPalette.tsx
│   │
│   ├── hooks/               # Shared hooks
│   │   ├── useKeyboardShortcuts.ts
│   │   ├── useAutoSave.ts
│   │   └── useLocalStorage.ts
│   │
│   ├── stores/              # Zustand stores
│   │   ├── block.store.ts   # Block & page state
│   │   ├── ui.store.ts      # UI state
│   │   └── settings.store.ts
│   │
│   ├── types/               # TypeScript definitions
│   │   ├── blocks.ts
│   │   ├── pages.ts
│   │   ├── database.ts
│   │   └── index.ts
│   │
│   └── utils/               # Utilities
│       ├── db/
│       │   ├── schema.ts    # IndexedDB schema
│       │   └── operations.ts
│       ├── hierarchy.ts     # Block tree operations
│       ├── shortcuts.ts     # Keyboard mappings
│       └── helpers.ts       # General utilities
│
├── public/                  # Static assets
├── docs/                    # Documentation
│   ├── ticket-*.md         # Development tickets
│   └── guides/             # User & dev guides
└── tests/                   # Test files
    ├── unit/
    ├── integration/
    └── e2e/
```

## Core Data Models

### Block Structure

```typescript
interface Block {
  id: string; // UUID
  type: BlockType; // 'text' | 'task' | 'heading' | etc.
  content: BlockContent; // Text content with annotations
  children: string[]; // Child block IDs
  parentId: string | null; // Parent block ID
  pageId: string; // Owning page

  // Hierarchy
  order: number; // Sibling order
  indent: number; // Indentation level (0-based)

  // State
  isExpanded: boolean; // For collapsible blocks
  isSelected: boolean;
  isFocused: boolean;

  // Metadata
  createdAt: Date;
  updatedAt: Date;

  // Type-specific properties
  properties: BlockProperties;
}

// Task-specific properties
interface TaskProperties {
  checked?: boolean;
  priority?: 'urgent' | 'high' | 'medium' | 'low';
  dueDate?: Date;
  reminder?: Date;
  recurring?: RecurringRule;
  estimatedMinutes?: number;
  tags?: string[];
}
```

### State Management (Zustand)

```typescript
interface BlockStore {
  // State
  pages: Map<string, Page>;
  currentPageId: string | null;
  selection: Selection;

  // Block Operations
  createBlock: (params: CreateBlockParams) => string;
  updateBlock: (id: string, updates: Partial<Block>) => void;
  deleteBlock: (id: string) => void;
  moveBlock: (
    blockId: string,
    targetId: string,
    position: 'before' | 'after' | 'inside'
  ) => void;

  // History
  undo: () => void;
  redo: () => void;

  // Persistence
  save: () => Promise<void>;
  load: () => Promise<void>;
}
```

## Development Workflow

### Ticket-Based Development

This project follows a structured 21-ticket approach across 4 phases:

1. **Phase 1** (Core - Week 1): Tickets #001-009
   - Project setup, type definitions, stores
   - Block editor core, block types
   - Keyboard shortcuts, hierarchy management
   - Command menu, page system

2. **Phase 2** (Tasks - Week 1): Tickets #010-011
   - Task management features
   - Search functionality

3. **Phase 3** (Advanced - Week 1): Tickets #012-015
   - Database functionality
   - Template system
   - Data persistence
   - Import/Export

4. **Phase 4** (Polish - 3 Days): Tickets #016-021
   - Performance optimization
   - PWA features
   - UI polish
   - Testing, documentation, deployment

### Working with Tickets

```bash
# Start a new ticket
1. Check dependencies from previous tickets
2. Reference docs/ticket-XXX-*.md for requirements
3. Use specific prompt from claude-code-prompts.md
4. Use /clear between tickets to reset context

# After completing a ticket
1. Verify all acceptance criteria
2. Run tests if applicable
3. Commit with conventional message
4. Move to next ticket
```

## Implementation Guidelines

### Keyboard Shortcuts

```typescript
const shortcuts = {
  // Navigation
  ArrowUp: 'focusPreviousBlock',
  ArrowDown: 'focusNextBlock',
  Tab: 'indentBlock',
  'Shift+Tab': 'outdentBlock',

  // Block Operations
  Enter: 'createNewBlock',
  Backspace: 'deleteOrMerge',
  'Cmd+D': 'duplicateBlock',

  // Transformations
  'Cmd+Shift+1': 'transformToHeading1',
  'Cmd+Shift+4': 'transformToTask',

  // Global
  'Cmd+K': 'openCommandPalette',
  'Cmd+P': 'quickPageSwitch',
  '/': 'openBlockMenu',
};
```

### Markdown Shortcuts

````typescript
const markdownPatterns = {
  '# ': 'heading1',
  '## ': 'heading2',
  '- ': 'bullet',
  '[] ': 'task',
  '[x] ': 'taskChecked',
  '```': 'code',
};
````

### Block Operations Pattern

```typescript
// Creating a new block
const createBlock = (params: CreateBlockParams): string => {
  const id = generateId();
  const block: Block = {
    id,
    type: params.type || 'text',
    content: { text: params.content || '' },
    children: [],
    parentId: params.parentId,
    indent: calculateIndent(params.parentId),
    order: calculateOrder(params.afterBlockId),
    properties: getDefaultProperties(params.type),
  };

  // Add to store with Immer
  store.addBlock(block);

  // Update parent if exists
  if (params.parentId) {
    store.updateBlockChildren(params.parentId, id);
  }

  return id;
};
```

## Performance Requirements

- **Initial Load**: < 1 second
- **Block Operations**: < 50ms response time
- **Search Results**: < 200ms for 1000 blocks
- **Smooth Scrolling**: 60 FPS with 1000+ blocks
- **Memory Usage**: < 100MB for typical document
- **Lighthouse Score**: 90+ for PWA

### Optimization Strategies

- Virtual scrolling with react-window for large lists
- Memoization with React.memo, useMemo, useCallback
- Debouncing for search and auto-save
- Lazy loading for heavy components
- Web Workers for intensive computations

## Testing Strategy

### Unit Tests (Vitest)

- Store actions and selectors
- Utility functions
- Custom hooks
- Block transformations

### Integration Tests

- Block creation and editing flows
- Keyboard navigation
- Data persistence
- Import/export

### E2E Tests (Playwright)

- Complete user workflows
- Cross-browser compatibility
- PWA functionality
- Performance benchmarks

### Coverage Goals

- Minimum 80% code coverage
- 100% coverage for critical paths
- Performance regression tests

## Common Patterns & Solutions

### Virtual Scrolling for Large Documents

```typescript
import { VariableSizeList } from 'react-window';

const VirtualBlockList = ({ blocks, height }) => (
  <VariableSizeList
    height={height}
    itemCount={blocks.length}
    itemSize={getBlockHeight}
    overscanCount={5}
  >
    {({ index, style }) => (
      <BlockRenderer
        block={blocks[index]}
        style={style}
      />
    )}
  </VariableSizeList>
);
```

### Auto-Save with Debouncing

```typescript
const useAutoSave = (data: any, delay = 1000) => {
  const [isSaving, setIsSaving] = useState(false);

  const save = useMemo(
    () =>
      debounce(async data => {
        setIsSaving(true);
        await persistToIndexedDB(data);
        setIsSaving(false);
      }, delay),
    [delay]
  );

  useEffect(() => {
    save(data);
  }, [data, save]);

  return isSaving;
};
```

## Troubleshooting Guide

### Common Issues

#### Slow Rendering with Many Blocks

- ✅ Ensure virtual scrolling is enabled
- ✅ Check React DevTools for unnecessary re-renders
- ✅ Verify memoization is working
- ✅ Use React.memo for block components

#### Lost Focus During Editing

- ✅ Check focus management in useEffect cleanup
- ✅ Ensure selection state is properly maintained
- ✅ Verify ContentEditable isn't being recreated

#### IndexedDB Quota Errors

- ✅ Implement storage quota checking
- ✅ Add cleanup for old data
- ✅ Compress large text content
- ✅ Handle quota exceeded gracefully

#### Keyboard Shortcuts Not Working

- ✅ Check event.preventDefault() calls
- ✅ Verify no conflicting handlers
- ✅ Ensure correct element has focus
- ✅ Test OS-specific key mappings

## Dependencies Rationale

- **Vite**: Lightning fast HMR and optimized builds
- **React 18.3+**: Concurrent features and automatic batching
- **TypeScript 5.5+**: Superior type safety and developer experience
- **Zustand**: Simple yet powerful state management (3KB)
- **Immer**: Immutable updates with mutable syntax
- **Tailwind CSS**: Rapid UI development with design system
- **shadcn/ui**: High-quality, customizable components
- **@dnd-kit**: Accessible drag-and-drop with touch support
- **react-window**: Proven virtualization for performance
- **Dexie.js**: Robust IndexedDB with TypeScript support

## Quality Standards

- ✅ TypeScript strict mode with no `any` types
- ✅ Prettier formatting on commit
- ✅ ESLint with recommended rules
- ✅ Conventional commits
- ✅ Comprehensive JSDoc for complex functions
- ✅ Accessibility (WCAG 2.1 AA)
- ✅ Mobile responsive design
- ✅ Dark mode support

## Common Pitfalls to Avoid

- ❌ Don't store derived state - compute it
- ❌ Don't use native drag API - use @dnd-kit
- ❌ Don't implement custom virtualization - use react-window
- ❌ Don't skip keyboard navigation - it's primary UX
- ❌ Don't ignore TypeScript errors - fix them properly
- ❌ Don't forget IndexedDB transactions
- ❌ Don't implement search from scratch - use Fuse.js
- ❌ Don't skip performance testing with 1000+ blocks

## Resources & References

### Internal Documentation

- `/docs/taskflow-requirements.md` - Full requirements
- `/docs/taskflow-specification.md` - Technical specs
- `/docs/taskflow-ui-guidelines.md` - UI/UX guidelines
- `/docs/ticket-*.md` - Individual ticket details

### External Resources

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [shadcn/ui Components](https://ui.shadcn.com)
- [@dnd-kit Examples](https://dndkit.com)
- [Vite Guide](https://vitejs.dev/guide/)

### Inspiration

- [Notion](https://notion.so) - Block editor patterns
- [Workflowy](https://workflowy.com) - Outliner mechanics
- [Obsidian](https://obsidian.md) - Local-first approach

---

_Project: TaskFlow v2.0.0 (Outliner Type)_
_Last Updated: December 2024_
_Learning Project for Modern Frontend Development_
