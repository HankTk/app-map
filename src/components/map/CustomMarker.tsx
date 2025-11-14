import React from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { MarkerData } from '../../types';
import { MAP_CONFIG } from '../../constants/mapConfig';

interface CustomMarkerProps {
  marker: MarkerData;
  isSelected: boolean;
  onClick: () => void;
}

const CustomMarker: React.FC<CustomMarkerProps> = ({
  marker,
  isSelected,
  onClick
}) => {
  return (
    <Marker 
      position={marker.position}
      icon={isSelected ? MAP_CONFIG.selectedIcon : MAP_CONFIG.defaultIcon}
      eventHandlers={{ click: onClick }}
    >
      <Popup>
        <h3>{marker.title}</h3>
        <p>{marker.description}</p>
      </Popup>
    </Marker>
  );
};

export default CustomMarker; 