# Ticket #002: 基本型定義とデータモデル

## 📋 概要

ブロックシステムの基本的な型定義とデータモデルの実装

## 🎯 目標

- Blockインターフェースの定義
- Pageインターフェースの定義
- エディタ状態の型定義
- ユーティリティ型の作成

## ✅ タスク

### Block型定義

- [ ] Block基本インターフェース作成
- [ ] BlockType enum定義
- [ ] BlockContent型定義
- [ ] TextAnnotation型定義
- [ ] BlockProperties型定義
- [ ] RecurringRule型定義

### Page型定義

- [ ] Pageインターフェース作成
- [ ] PageSettings型定義
- [ ] ページリレーション型定義

### エディタ状態型定義

- [ ] EditorState型定義
- [ ] Selection型定義
- [ ] HistoryState型定義
- [ ] EditorSnapshot型定義

### ユーティリティ型

- [ ] CreateBlockParams型定義
- [ ] UpdateBlockParams型定義
- [ ] BlockAction enum定義
- [ ] FilterGroup型定義
- [ ] SortRule型定義

## 📝 受け入れ条件

- すべての型がTypeScriptで正しく定義されている
- 型の相互参照が正しく解決される
- JSDocコメントが付与されている
- 型のexportが適切に行われている

## 🔗 関連チケット

- 前: #001 (プロジェクトセットアップ)
- 次: #003 (Zustandストア実装)

## 📅 期限

Phase 1 - Day 1-2

## 🏷️ ラベル

- types
- data-model
- priority-high

## 💬 メモ

- 将来の拡張性を考慮した設計にする
- 型の命名規則を統一する
