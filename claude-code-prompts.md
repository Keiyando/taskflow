# Claude Code用 チケット別依頼プロンプト集

## 使用方法

1. 各チケット開始時に該当するプロンプトをコピー
2. Claude Codeに貼り付けて実行
3. 完了後 `/clear` でキャッシュをクリア
4. 次のチケットへ進む

---

## Phase 1: コア機能（Week 1）

### Ticket #001: プロジェクトセットアップ

```
TaskFlowプロジェクトの初期セットアップを行います。

以下の要件で開発環境を構築してください：
- Vite + React 18.3 + TypeScript 5.5のセットアップ
- Tailwind CSS 3.4とshadcn/uiの設定
- Zustand、Immer、react-hotkeys-hookのインストール
- ESLint/Prettierの設定
- プロジェクト構造（src/app, features, components, hooks, stores, types, utils）の作成

CLAUDE.mdの内容に従って、適切なディレクトリ構造とツール設定を行ってください。
開発サーバーが起動し、基本的なReactコンポーネントが表示されることを確認してください。
```

### Ticket #002: 基本型定義とデータモデル

```
ブロックシステムの基本的な型定義を実装します。

仕様書に基づいて以下の型定義を作成してください：
- Block、Page、Database関連のインターフェース
- BlockType、PropertyTypeなどのenum
- EditorState、Selection、HistoryStateの型定義
- CreateBlockParams、UpdateBlockParamsなどのユーティリティ型

すべての型はsrc/types配下に適切に配置し、JSDocコメントを付与してください。
型の相互参照が正しく解決されることを確認してください。
```

### Ticket #003: Zustandストア実装

```
状態管理のためのZustandストアを実装します。

以下のストアを作成してください：
1. BlockStore（src/stores/block.store.ts）
   - ブロックCRUD操作
   - ページ管理
   - 選択状態管理
   - Undo/Redo機能

2. UIStore（src/stores/ui.store.ts）
   - サイドバー状態
   - コマンドパレット状態
   - テーマ設定

Immerを使用してイミュータブルな更新を実装し、DevToolsで状態変更が確認できるようにしてください。
```

### Ticket #004: ブロックエディタコア実装

```
ブロックエディタの中核コンポーネントを実装します。

以下のコンポーネントを作成してください：
1. BlockEditor（src/features/editor/components/BlockEditor.tsx）
   - メインエディタコンテナ
   - ブロックリストのレンダリング

2. BlockRenderer（src/features/blocks/components/BlockRenderer.tsx）
   - ブロックタイプ別レンダリング
   - インデント表示

3. InlineEditor（src/features/editor/components/InlineEditor.tsx）
   - ContentEditable実装
   - テキスト編集機能

Enterで新規ブロック作成、矢印キーでブロック間移動が動作することを確認してください。
```

### Ticket #005: ブロックタイプ実装

```
各種ブロックタイプのコンポーネントを実装します。

src/features/blocks/components配下に以下を作成：
- TextBlock: プレーンテキスト編集
- TaskBlock: チェックボックス付きタスク
- HeadingBlock: H1〜H3の見出し（#記法対応）
- BulletListBlock: 箇条書き（-記法対応）
- NumberListBlock: 番号付きリスト
- ToggleBlock: 折りたたみ可能なブロック
- CodeBlock: コードブロック

マークダウン記法の自動変換（#、-、[]など）が機能することを確認してください。
```

### Ticket #006: キーボードショートカット実装

```
キーボードショートカットシステムを実装します。

react-hotkeys-hookを使用して以下を実装：
- ナビゲーション: Arrow keys、Home/End
- ブロック操作: Enter、Backspace、Tab/Shift+Tab
- 変換: Cmd/Ctrl+Shift+[1-6]でブロックタイプ変換
- 編集: Cmd/Ctrl+Z（Undo）、Cmd/Ctrl+Shift+Z（Redo）
- グローバル: Cmd/Ctrl+K（コマンドパレット）、/（コマンドメニュー）

src/hooks/useKeyboardShortcuts.tsとして実装し、OSごとの差異を適切に処理してください。
```

### Ticket #007: インデント・階層管理

```
ブロックの階層構造とインデント操作を実装します。

以下の機能を実装してください：
- 無限階層のネスト構造（10階層以上をサポート）
- Tab/Shift+Tabでのインデント操作
- インデントガイドラインの表示
- 折りたたみ/展開機能（トグルアイコン付き）
- @dnd-kitを使用したドラッグ&ドロップでの階層変更

src/features/editor/utils/hierarchy.tsに階層管理ロジックを実装してください。
```

### Ticket #008: コマンドメニュー実装

```
スラッシュコマンド（/）メニューを実装します。

以下の機能を持つCommandMenuコンポーネントを作成：
- /キー入力でフローティングメニュー表示
- リアルタイム検索とフィルタリング
- キーボードナビゲーション（矢印キー、Enter選択）
- ブロックタイプのアイコン付き表示
- 最近使用した項目の優先表示

src/features/editor/components/CommandMenu.tsxとして実装し、
カーソル位置にメニューが表示されることを確認してください。
```

### Ticket #009: ページシステム基礎

```
ページ管理システムを実装します。

以下の機能を実装：
1. ページCRUD操作（作成、削除、複製、編集）
2. サイドバーページリスト（src/components/Sidebar.tsx）
3. ページナビゲーション機能
4. [[ページ名]]記法でのページリンク作成
5. バックリンクの自動生成
6. Cmd/Ctrl+Pでのクイックページ切り替え

ページ間の移動がスムーズに動作することを確認してください。
```

---

## Phase 2: タスク機能（Week 1）

### Ticket #010: タスク管理機能

```
タスクブロックの高度な管理機能を実装します。

TaskBlockコンポーネントを拡張して以下を追加：
- 優先度設定（urgent/high/medium/low）
- 期限設定（日付ピッカー）
- 繰り返しタスク設定
- タスクフィルター機能
- カレンダービュー（src/features/tasks/views/CalendarView.tsx）
- タスク統計ダッシュボード

完了したタスクに取り消し線が入り、フィルターが正しく機能することを確認してください。
```

### Ticket #011: 検索機能

```
全文検索システムを実装します。

以下の機能を実装：
1. グローバル検索（Cmd/Ctrl+K）
2. インクリメンタル検索エンジン
3. 検索結果のハイライト表示
4. フィルター機能（ページ、ブロックタイプ、日付範囲）
5. 検索履歴の保存

src/features/search配下に実装し、1000ブロックでも200ms以内に
検索結果が表示されることを確認してください。
Fuseやlunrなどのライブラリ使用を検討してください。
```

---

## Phase 3: 高度な機能（Week 1）

### Ticket #012: データベース機能

```
インラインデータベース機能を実装します。

以下を実装：
1. DatabaseBlockコンポーネント（src/features/database/components/DatabaseBlock.tsx）
2. テーブル、ボード、ギャラリービューの切り替え
3. プロパティタイプ（テキスト、数値、選択、日付など）
4. フィルター・ソート・グループ化機能
5. インライン編集

Notionのデータベース機能を参考に、使いやすいUIを実装してください。
```

### Ticket #013: テンプレート機能

```
テンプレートシステムを実装します。

以下の機能を実装：
1. ページ/ブロックのテンプレート化
2. テンプレートギャラリー（src/features/templates/components/TemplateGallery.tsx）
3. プリセットテンプレート（議事録、週次レビューなど）
4. 定期タスクの自動生成
5. 変数置換機能（{{date}}など）

テンプレートからページが正しく生成されることを確認してください。
```

### Ticket #014: データ永続化

```
IndexedDBを使用したローカルストレージを実装します。

以下を実装：
1. IndexedDBスキーマ定義（src/utils/db.ts）
2. 自動保存機能（変更後即座に保存）
3. データのロード・保存・削除
4. バックアップ・リストア機能
5. ストレージ使用量の表示

Dexie.jsの使用を推奨します。
ブラウザを閉じてもデータが保持されることを確認してください。
```

### Ticket #015: インポート・エクスポート

```
データのインポート・エクスポート機能を実装します。

以下の形式をサポート：
1. Markdown形式（エクスポート/インポート）
2. JSON形式（完全なデータ構造）
3. HTML形式（エクスポートのみ）

src/features/import-export配下に実装し、
エクスポートしたデータを再インポートできることを確認してください。
```

---

## Phase 4: 最適化（3 Days）

### Ticket #016: パフォーマンス最適化

```
大量ブロックでの最適化を実装します。

以下の最適化を行ってください：
1. react-windowによる仮想スクロール実装
2. React.memo、useMemo、useCallbackの適用
3. 遅延読み込み（画像、重いコンポーネント）
4. デバウンス/スロットル処理
5. Web Workerの活用（検索処理）

1000ブロックで60FPSを維持し、Chrome DevToolsで
パフォーマンスを測定してください。
```

### Ticket #017: PWA対応

```
Progressive Web App機能を実装します。

以下を実装：
1. Service Worker（オフライン対応）
2. manifest.json（インストール可能）
3. プッシュ通知（タスクリマインダー）
4. バックグラウンド同期
5. アプリシェルアーキテクチャ

Workboxの使用を推奨します。
オフラインでも完全に動作することを確認してください。
```

### Ticket #018: UIポリッシュ

```
ユーザー体験を向上させるUI改善を行います。

以下を実装：
1. アニメーション追加（Framer Motion推奨）
2. ダークモード完全対応
3. レスポンシブデザイン（モバイル対応）
4. アクセシビリティ改善（ARIA属性、キーボードナビゲーション）
5. エラー表示・トースト通知の改善

すべてのインタラクションがスムーズで、
A11yチェックツールでエラーがないことを確認してください。
```

### Ticket #019: テスト実装

```
包括的なテストスイートを実装します。

以下のテストを作成：
1. Vitestによる単体テスト（ストア、ユーティリティ）
2. React Testing Libraryによるコンポーネントテスト
3. Playwrightによる E2Eテスト
4. パフォーマンステスト

カバレッジ80%以上を達成し、CI/CDで自動実行されるように設定してください。
```

### Ticket #020: ドキュメント作成

```
プロジェクトドキュメントを完成させます。

以下を作成/更新：
1. README.md（セットアップ手順、機能説明）
2. ユーザーガイド（docs/user-guide.md）
3. 開発者ドキュメント（docs/developer-guide.md）
4. APIリファレンス（TypeDoc使用）
5. CHANGELOG.md

Markdownで統一し、スクリーンショットやGIFを含めて
分かりやすく記述してください。
```

### Ticket #021: デプロイ設定

```
本番環境へのデプロイを設定します。

以下を実装：
1. Vercel/Netlifyへのデプロイ設定
2. GitHub Actionsによる CI/CD パイプライン
3. 環境変数管理
4. ビルド最適化（コード分割、圧縮）
5. Sentryによるエラー監視
6. Lighthouseスコア90以上の達成

自動デプロイが機能し、本番環境で安定動作することを確認してください。
```

---

## 使用上の注意

### 各チケット開始時

1. 前のチケットの実装が完了していることを確認
2. `/clear` でトークンキャッシュをクリア
3. 該当するプロンプトをコピーして使用

### 依存関係の確認

- Ticket #004以降は#001-003の完了が前提
- Ticket #010以降は基本エディタ機能の完了が前提
- Phase 4は基本機能がすべて完了していることが前提

### トラブルシューティング

- エラーが発生した場合は、CLAUDE.mdのトラブルシューティングガイドを参照
- 型エラーの場合は、Ticket #002の型定義を確認
- パフォーマンス問題の場合は、Ticket #016の最適化を先に適用

---

_このプロンプト集は、TaskFlow v2.0.0（アウトライナー型）用です_
