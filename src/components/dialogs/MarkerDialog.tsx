import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import { MarkerData } from '../../types';
import styles from './styles/MarkerDialog.module.css';

interface MarkerDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (marker: { position: [number, number]; title: string; description: string; latitude: number; longitude: number; id: string;}) => void;
  initialData?: MarkerData | null;
  mode: 'add' | 'edit';
}

const MarkerDialog: React.FC<MarkerDialogProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  mode
}) => {
  const intl = useIntl();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description);
      setLat(String(initialData.position[0]));
      setLng(String(initialData.position[1]));
    } else {
      setTitle('');
      setDescription('');
      setLat('');
      setLng('');
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
/*
    const markerData: { position: [number, number]; title: string; description: string; latitude: string; longitude: string; } = {
      position: [Number(lat), Number(lng)],
      title,
      description,
      lat,
      lng
    };
*/
    const markerData: MarkerData = {
      position: [Number(lat), Number(lng)],
      title: title,
      description: description,
      latitude: Number(lat),
      longitude: Number(lng),
      id: ''
    };
    onSubmit(markerData);
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.dialog}>
        <h2>
          {intl.formatMessage({
            id: mode === 'add' ? 'dialog.add.title' : 'dialog.edit.title'
          })}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label>{intl.formatMessage({ id: 'dialog.label.title' })}:</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label>{intl.formatMessage({ id: 'dialog.label.description' })}:</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label>{intl.formatMessage({ id: 'dialog.label.latitude' })}:</label>
            <input
              type="number"
              step="any"
              value={lat}
              onChange={(e) => setLat(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label>{intl.formatMessage({ id: 'dialog.label.longitude' })}:</label>
            <input
              type="number"
              step="any"
              value={lng}
              onChange={(e) => setLng(e.target.value)}
              required
            />
          </div>
          <div className={styles.buttons}>
            <button type="submit">
              {intl.formatMessage({
                id: mode === 'add' ? 'dialog.button.add' : 'dialog.button.update'
              })}
            </button>
            <button type="button" onClick={onClose}>
              {intl.formatMessage({ id: 'dialog.button.cancel' })}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MarkerDialog;
