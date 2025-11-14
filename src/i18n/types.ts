import { MessageFormatElement } from 'react-intl';

export type MessageValue = string | MessageFormatElement[];

export type Messages = Record<string, string> | Record<string, MessageFormatElement[]>;

export interface MessageKeys {
  'app.title': MessageValue;
  'app.addButton': MessageValue;
  'dialog.add.title': MessageValue;
  'dialog.edit.title': MessageValue;
  'dialog.label.title': MessageValue;
  'dialog.label.description': MessageValue;
  'dialog.label.latitude': MessageValue;
  'dialog.label.longitude': MessageValue;
  'dialog.button.add': MessageValue;
  'dialog.button.update': MessageValue;
  'dialog.button.cancel': MessageValue;
  'button.edit': MessageValue;
  'button.delete': MessageValue;
} 