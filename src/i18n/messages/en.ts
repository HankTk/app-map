import { Messages, MessageKeys } from '../types';

// English translations for the application
const messages: Messages & MessageKeys = {
  // App title
  'app.title': 'Pin List',
  // Add button text
  'app.addButton': '+ Add New',
  // Dialog titles
  'dialog.add.title': 'Add New Marker',
  'dialog.edit.title': 'Edit Marker',
  // Form labels
  'dialog.label.title': 'Title',
  'dialog.label.description': 'Description',
  'dialog.label.latitude': 'Latitude',
  'dialog.label.longitude': 'Longitude',
  // Button texts
  'dialog.button.add': 'Add',
  'dialog.button.update': 'Update',
  'dialog.button.cancel': 'Cancel',
  'button.edit': 'Edit',
  'button.delete': 'Delete'
};

export default messages; 