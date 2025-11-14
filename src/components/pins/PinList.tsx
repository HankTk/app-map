import React, { useState } from 'react';
import { MarkerData } from '../../types';
import MarkerDialog from '../dialogs/MarkerDialog';
import { FormattedMessage } from 'react-intl';
import styles from './styles/PinList.module.css';

interface PinListProps {
  markers: MarkerData[];
  selectedMarker: MarkerData | null;
  onMarkerSelect: (marker: MarkerData) => void;
  onMarkerAdd: (marker: MarkerData) => void;
  onMarkerEdit: (marker: MarkerData) => void;
  onMarkerDelete: (marker: MarkerData) => void;
}

const PinList: React.FC<PinListProps> = ({
  markers,
  selectedMarker,
  onMarkerSelect,
  onMarkerAdd,
  onMarkerEdit,
  onMarkerDelete
}) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<'add' | 'edit'>('edit');
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [markerToEdit, setMarkerToEdit] = useState<MarkerData | null>(null);
  const [markerToDelete, setMarkerToDelete] = useState<MarkerData | null>(null);

  const handleEditClick = (marker: MarkerData) => {
    setMarkerToEdit(marker);
    setDialogMode('edit');
    setIsDialogOpen(true);
  };

  const handleAddClick = () => {
    setMarkerToEdit(null);
    setDialogMode('add');
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (marker: MarkerData) => {
    setMarkerToDelete(marker);
    setIsConfirmOpen(true);
  };

  const handleDialogSubmit = (updatedMarker: MarkerData) => {
    if (dialogMode === 'edit') {
      onMarkerEdit(updatedMarker);
    } else {
      onMarkerAdd(updatedMarker);
    }
    setIsDialogOpen(false);
  };

  const handleConfirmDelete = () => {
    if (markerToDelete) {
      onMarkerDelete(markerToDelete);
    }
    setIsConfirmOpen(false);
  };

  return (
    <div className={styles.pinList}>
      <div className={styles.header}>
        <h2>
          <FormattedMessage id="app.title" defaultMessage="Pin List" />
        </h2>
        <button className={styles.addButton} onClick={handleAddClick}>
          <FormattedMessage id="app.addButton" defaultMessage="Add Marker" />
        </button>
      </div>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {markers.map(marker => (
          <li
            key={marker.id}
            className={`${styles.pinItem} ${selectedMarker?.id === marker.id ? styles.selected : ''}`}
            onClick={() => onMarkerSelect(marker)}
          >
            <div className={styles.pinContent}>
              <strong>{marker.title}</strong>
              <p>{marker.description}</p>
            </div>
            <div className={styles.buttonGroup}>
              <button className={styles.editButton} onClick={(e) => { e.stopPropagation(); handleEditClick(marker); }}>
                <FormattedMessage id="button.edit" defaultMessage="Edit" />
              </button>
              <button className={styles.deleteButton} onClick={(e) => { e.stopPropagation(); handleDeleteClick(marker); }}>
                <FormattedMessage id="button.delete" defaultMessage="Delete" />
              </button>
            </div>
          </li>
        ))}
      </ul>
      {isDialogOpen && (
        <MarkerDialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          onSubmit={handleDialogSubmit}
          initialData={markerToEdit}
          mode={dialogMode}
        />
      )}
      {isConfirmOpen && (
        <div style={{
          position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          backgroundColor: 'white', padding: '20px', boxShadow: '0 0 10px rgba(0,0,0,0.5)', zIndex: 1000
        }}>
          <p>
            <FormattedMessage id="dialog.confirmDelete" defaultMessage="Are you sure you want to delete this marker?" />
          </p>
          <div className={styles.buttonGroup}>
            <button className={styles.confirmButton} onClick={handleConfirmDelete}>
              <FormattedMessage id="dialog.yes" defaultMessage="Yes" />
            </button>
            <button className={styles.cancelButton} onClick={() => setIsConfirmOpen(false)}>
              <FormattedMessage id="dialog.no" defaultMessage="No" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PinList;
