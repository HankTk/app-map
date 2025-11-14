import { Messages, MessageKeys } from '../types';

// Japanese translations for the application
const messages: Messages & MessageKeys = {
  // App title
  'app.title': 'ピン一覧',
  // Add button text
  'app.addButton': '＋ 新規追加',
  // Dialog titles
  'dialog.add.title': '新しいマーカーを追加',
  'dialog.edit.title': 'マーカーを編集',
  // Form labels
  'dialog.label.title': 'タイトル',
  'dialog.label.description': '説明',
  'dialog.label.latitude': '緯度',
  'dialog.label.longitude': '経度',
  // Button texts
  'dialog.button.add': '追加',
  'dialog.button.update': '更新',
  'dialog.button.cancel': 'キャンセル',
  'button.edit': '編集',
  'button.delete': '削除'
};

export default messages; 