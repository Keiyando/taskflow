# UI/UXデザインガイドライン - TaskFlow (アウトライナー型)

## 1. デザイン原則

### 1.1 コアフィロソフィー

**「思考の速度でタスクを管理する」**

- **Frictionless**: 思考を妨げない、摩擦のない入力体験
- **Fluid**: ブロック間をシームレスに移動する流体的なUI
- **Focused**: 現在の作業に集中できる環境
- **Flexible**: あらゆる思考パターンに適応する柔軟性
- **Fast**: ネイティブアプリ並みの反応速度

### 1.2 デザインの方向性

```
「最高のアウトライナーは、ユーザーが"アウトライナーを使っている"と
意識しないもの。思考がそのまま構造化される体験を提供する」
```

## 2. インタラクションモデル

### 2.1 ブロックの基本操作

#### 入力フロー

```
クリック → 編集モード → タイピング → Enter/Esc → 確定/キャンセル
```

#### キーボード中心の設計

- **すべての操作がキーボードで完結**
- マウスは補助的な役割
- ショートカットの一貫性と予測可能性

#### ブロック間の移動

```
↑/↓: 上下移動
←/→: 階層移動（親子間）
Tab/Shift+Tab: インデント操作
Cmd+↑/↓: ブロックの順序変更
```

### 2.2 選択モデル

#### 選択の種類

1. **カーソル選択**: 単一ブロックにフォーカス
2. **範囲選択**: Shiftキーで複数ブロック
3. **不連続選択**: Cmd+クリックで個別選択
4. **全選択**: Cmd+Aですべて選択

#### ビジュアルフィードバック

- フォーカス: 左端に青い縦線
- 選択: 薄い青背景
- ホバー: グレーの背景
- ドラッグ中: 半透明 + シャドウ

## 3. ビジュアルデザイン

### 3.1 カラーシステム

```scss
// アウトライナー専用カラー
--editor-background: #ffffff;
--editor-surface: #fafafa;
--block-hover: rgba(0, 0, 0, 0.03);
--block-selected: rgba(91, 91, 214, 0.08);
--block-focused: #5b5bd6;

// インデントガイド
--indent-line: rgba(0, 0, 0, 0.06);
--indent-line-active: rgba(91, 91, 214, 0.3);

// ブロックタイプ別アクセント
--task-accent: #5b5bd6;
--heading-accent: #1a1a1a;
--quote-accent: #6b7280;
--code-accent: #10b981;

// ダークモード
--dark-editor-background: #0a0a0a;
--dark-editor-surface: #141414;
--dark-block-hover: rgba(255, 255, 255, 0.04);
--dark-block-selected: rgba(91, 91, 214, 0.15);
```

### 3.2 タイポグラフィ

```scss
// エディタ専用フォント設定
--editor-font: 'Inter', -apple-system, sans-serif;
--editor-font-size: 15px; // 読みやすさ重視
--editor-line-height: 1.6; // 十分な行間

// ブロックタイプ別サイズ
--heading1-size: 28px;
--heading2-size: 22px;
--heading3-size: 18px;
--text-size: 15px;
--code-font: 'JetBrains Mono', monospace;
--code-size: 13px;
```

### 3.3 スペーシング

```scss
// ブロック間隔
--block-padding-y: 2px; // 上下の最小間隔
--block-padding-x: 0; // 左右は階層で制御
--indent-width: 24px; // インデント幅

// ブロック内部
--block-content-padding: 4px 0;
--checkbox-margin: 8px;
--handle-width: 24px; // ドラッグハンドル幅
```

## 4. ブロックコンポーネント設計

### 4.1 ブロック構造

```html
<div class="block" data-block-id="..." data-type="task" data-indent="1">
  <!-- ドラッグハンドル -->
  <div class="block-handle">⋮⋮</div>

  <!-- インデントガイド -->
  <div class="indent-guides">
    <div class="indent-line"></div>
  </div>

  <!-- ブロックコンテンツ -->
  <div class="block-content">
    <!-- タスクの場合 -->
    <input type="checkbox" class="task-checkbox" />

    <!-- エディタブル領域 -->
    <div class="block-editor" contenteditable>タスクのテキスト</div>

    <!-- ブロックアクション -->
    <div class="block-actions">
      <button class="action-menu">⋯</button>
    </div>
  </div>

  <!-- 子ブロック -->
  <div class="block-children">
    <!-- 再帰的にブロックを配置 -->
  </div>
</div>
```

### 4.2 ブロックタイプ別スタイル

#### タスクブロック

```scss
.block[data-type='task'] {
  .task-checkbox {
    width: 16px;
    height: 16px;
    border-radius: 4px; // Notion風の角丸
    border: 2px solid var(--color-border);

    &:checked {
      background: var(--task-accent);
      border-color: var(--task-accent);
      // チェックマークアニメーション
    }
  }

  &.completed .block-editor {
    text-decoration: line-through;
    opacity: 0.5;
  }
}
```

#### 見出しブロック

```scss
.block[data-type='heading1'] {
  .block-editor {
    font-size: var(--heading1-size);
    font-weight: 700;
    margin: 16px 0 8px 0;
  }

  // 折りたたみインジケーター
  &.has-children::before {
    content: '▶';
    transition: transform 0.2s;
  }

  &.expanded::before {
    transform: rotate(90deg);
  }
}
```

#### トグルブロック

```scss
.block[data-type='toggle'] {
  .toggle-arrow {
    transition: transform 0.15s ease;
  }

  &.collapsed {
    .toggle-arrow {
      transform: rotate(0deg);
    }
    .block-children {
      display: none;
    }
  }

  &.expanded {
    .toggle-arrow {
      transform: rotate(90deg);
    }
  }
}
```

### 4.3 インデント表示

```scss
// インデントガイドライン
.indent-guides {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;

  .indent-line {
    position: absolute;
    width: 1px;
    background: var(--indent-line);
    left: calc(var(--indent-width) * var(--level));

    &.active {
      background: var(--indent-line-active);
    }
  }
}

// 階層別の左マージン
.block[data-indent='0'] {
  margin-left: 0;
}
.block[data-indent='1'] {
  margin-left: 24px;
}
.block[data-indent='2'] {
  margin-left: 48px;
}
.block[data-indent='3'] {
  margin-left: 72px;
}
// ... 無限階層対応
```

## 5. インタラクションパターン

### 5.1 コマンドメニュー（/コマンド）

```scss
.command-menu {
  position: absolute;
  background: white;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  padding: 4px;
  min-width: 200px;

  .command-item {
    padding: 8px 12px;
    border-radius: 4px;
    display: flex;
    align-items: center;
    gap: 8px;

    &:hover,
    &.selected {
      background: var(--block-hover);
    }

    .command-icon {
      width: 16px;
      height: 16px;
      opacity: 0.6;
    }

    .command-shortcut {
      margin-left: auto;
      font-size: 11px;
      color: var(--color-text-tertiary);
    }
  }
}
```

### 5.2 ドラッグ&ドロップ

```scss
// ドラッグ中の表示
.block.dragging {
  opacity: 0.5;
  transform: rotate(2deg);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

// ドロップターゲット
.drop-indicator {
  height: 2px;
  background: var(--block-focused);
  margin: 2px 0;
  border-radius: 1px;

  &.nested {
    margin-left: var(--indent-width);
  }
}

// ドラッグハンドル
.block-handle {
  opacity: 0;
  cursor: grab;
  transition: opacity 0.15s;

  .block:hover & {
    opacity: 0.3;
  }

  &:hover {
    opacity: 0.6;
  }

  &:active {
    cursor: grabbing;
  }
}
```

### 5.3 インライン編集

```scss
.block-editor {
  outline: none;
  min-height: 1.6em;
  position: relative;

  // プレースホルダー
  &:empty::before {
    content: attr(data-placeholder);
    color: var(--color-text-tertiary);
    pointer-events: none;
  }

  // フォーカス時
  &:focus {
    // 左端にアクセントライン
    &::after {
      content: '';
      position: absolute;
      left: -12px;
      top: 0;
      bottom: 0;
      width: 2px;
      background: var(--block-focused);
    }
  }
}
```

## 6. アニメーション仕様

### 6.1 基本設定

```scss
// イージング関数
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);

// デュレーション
--duration-instant: 100ms;
--duration-fast: 150ms;
--duration-normal: 200ms;
--duration-slow: 300ms;
```

### 6.2 ブロックアニメーション

```scss
// 新規ブロック追加
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

// ブロック削除
@keyframes fadeOut {
  to {
    opacity: 0;
    transform: scale(0.95);
    height: 0;
  }
}

// インデント変更
.block {
  transition: margin-left var(--duration-fast) var(--ease-out);
}
```

## 7. レスポンシブ対応

### 7.1 ブレークポイント

```scss
// モバイルファースト
$mobile: 0px; // < 640px
$tablet: 640px; // 640px - 1024px
$desktop: 1024px; // > 1024px

// エディタ幅の調整
.editor-container {
  max-width: 900px; // 読みやすい最大幅
  margin: 0 auto;
  padding: 32px 24px;

  @media (max-width: $tablet) {
    padding: 24px 16px;
  }

  @media (max-width: $mobile) {
    padding: 16px 12px;
  }
}
```

### 7.2 タッチ対応

```scss
// タッチデバイス向け調整
@media (hover: none) {
  .block {
    // タップターゲットを大きく
    min-height: 44px;

    // ハンドルを常に表示
    .block-handle {
      opacity: 0.3;
    }
  }

  // 長押しでコンテキストメニュー
  .block-content {
    -webkit-touch-callout: none;
    -webkit-user-select: none;
  }
}
```

## 8. アクセシビリティ

### 8.1 キーボードナビゲーション

```typescript
// フォーカス管理
const KeyboardNavigation = {
  // 基本移動
  ArrowUp: 'focusPreviousBlock',
  ArrowDown: 'focusNextBlock',
  Home: 'focusFirstBlock',
  End: 'focusLastBlock',

  // ページ単位移動
  PageUp: 'scrollPageUp',
  PageDown: 'scrollPageDown',

  // 編集モード切り替え
  Enter: 'enterEditMode',
  Escape: 'exitEditMode',
  F2: 'toggleEditMode',
};
```

### 8.2 スクリーンリーダー対応

```html
<!-- ARIA属性 -->
<div
  class="block"
  role="treeitem"
  aria-level="2"
  aria-expanded="true"
  aria-selected="false"
  aria-label="タスク: デザインレビュー"
>
  <div
    class="block-editor"
    role="textbox"
    aria-multiline="true"
    aria-placeholder="テキストを入力..."
    contenteditable="true"
  ></div>
</div>
```

## 9. パフォーマンス最適化UI

### 9.1 仮想スクロール

```scss
// ビューポート外のブロックを非表示
.block-virtual-container {
  height: var(--total-height);
  position: relative;

  .block-virtual-window {
    position: absolute;
    top: var(--window-top);
    left: 0;
    right: 0;
  }

  // スケルトンローディング
  .block-skeleton {
    height: 24px;
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    animation: shimmer 2s infinite;
  }
}
```

### 9.2 プログレッシブレンダリング

```typescript
// 段階的な表示
const RenderPriority = {
  immediate: ['text', 'task'], // 即座に表示
  deferred: ['database', 'embed'], // 遅延表示
  lazy: ['image', 'video'], // 遅延読み込み
};
```

## 10. 特徴的なUIパターン

### 10.1 ブレッドクラムバー

```scss
.breadcrumb-bar {
  display: flex;
  align-items: center;
  padding: 8px 0;
  font-size: 13px;
  color: var(--color-text-secondary);

  .breadcrumb-item {
    &::after {
      content: '/';
      margin: 0 8px;
      opacity: 0.3;
    }

    &:last-child::after {
      display: none;
    }

    &:hover {
      color: var(--color-text-primary);
      text-decoration: underline;
    }
  }
}
```

### 10.2 サイドバーツリー

```scss
.sidebar-tree {
  .tree-item {
    padding: 4px 8px;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
      background: var(--block-hover);
    }

    &.active {
      background: var(--block-selected);
      font-weight: 500;
    }

    .tree-arrow {
      display: inline-block;
      transition: transform 0.15s;
    }

    &.collapsed .tree-arrow {
      transform: rotate(-90deg);
    }
  }
}
```

### 10.3 フローティングツールバー

```scss
.floating-toolbar {
  position: fixed;
  background: white;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 2px;

  .toolbar-button {
    width: 28px;
    height: 28px;
    border-radius: 4px;

    &:hover {
      background: var(--block-hover);
    }

    &.active {
      background: var(--block-selected);
      color: var(--block-focused);
    }
  }
}
```

## 11. ダークモード

### 11.1 カラー調整

```scss
[data-theme='dark'] {
  --editor-background: #0a0a0a;
  --editor-surface: #141414;
  --block-hover: rgba(255, 255, 255, 0.04);
  --block-selected: rgba(91, 91, 214, 0.15);
  --indent-line: rgba(255, 255, 255, 0.06);

  // シャドウを光彩に
  .command-menu {
    box-shadow: 0 0 24px rgba(91, 91, 214, 0.2);
  }
}
```

## 12. 実装チェックリスト

### 必須要件

- [ ] Enter/Tabキーでの直感的な操作
- [ ] 10階層以上のネストが可能
- [ ] 1000ブロックでも60fps維持
- [ ] すべての操作がキーボードで完結
- [ ] Undo/Redoが瞬時に動作
- [ ] ドラッグ&ドロップがスムーズ
- [ ] マークダウン記法の自動認識
- [ ] /コマンドメニューの実装

### 推奨要件

- [ ] オフライン完全対応
- [ ] 音声入力対応
- [ ] モバイルジェスチャー対応
- [ ] AIアシスタント統合

---

**デザイン哲学**: 「最高のアウトライナーは透明な思考の拡張。ユーザーの思考がそのまま構造化され、管理される体験を提供する」
