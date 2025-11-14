import React, { useState, useEffect, useCallback } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { MarkerData } from '../../types';
import PinList from '../pins/PinList';

interface MapViewProps {
  markers: MarkerData[];
  selectedMarker: MarkerData | null;
  onMarkerSelect: (marker: MarkerData) => void;
  onMarkerAdd: (marker: MarkerData) => void;
  onMarkerEdit: (marker: MarkerData) => void;
  onMarkerDelete: (marker: MarkerData) => void;
}

const MapView: React.FC<MapViewProps> = ({
  markers,
  selectedMarker,
  onMarkerSelect,
  onMarkerAdd,
  onMarkerEdit,
  onMarkerDelete
}) => {
  const googleMapsApiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

  if (!googleMapsApiKey) {
    throw new Error('Google Maps API key is not defined in environment variables');
  }

  const [mapCenter, setMapCenter] = useState<{ lat: number; lng: number }>({ lat: 35.681236, lng: 139.767125 });
  const [hoveredMarker, setHoveredMarker] = useState<MarkerData | null>(null);

  useEffect(() => {
    if (selectedMarker) {
      setMapCenter({ lat: selectedMarker.latitude, lng: selectedMarker.longitude });
    }
  }, [selectedMarker]);

  const debounce = (func: Function, delay: number) => {
    let timeoutId: NodeJS.Timeout;
    return (...args: any[]) => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  const debouncedSetHoveredMarker = useCallback(debounce(setHoveredMarker, 200), []);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <PinList
        markers={markers}
        selectedMarker={selectedMarker}
        onMarkerSelect={onMarkerSelect}
        onMarkerAdd={onMarkerAdd}
        onMarkerEdit={onMarkerEdit}
        onMarkerDelete={onMarkerDelete}
      />
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <LoadScript googleMapsApiKey={googleMapsApiKey}>
          <GoogleMap
            mapContainerStyle={{ height: "100%", width: "100%" }}
            center={mapCenter}
            zoom={10}
          >
            {markers.map(marker => (
              <Marker
                key={marker.id}
                position={{ lat: marker.latitude, lng: marker.longitude }}
                onClick={() => onMarkerSelect(marker)}
                onMouseOver={() => debouncedSetHoveredMarker(marker)}
                onMouseOut={() => setHoveredMarker(null)}
              />
            ))}
            {hoveredMarker && (
              <InfoWindow
                position={{ lat: hoveredMarker.latitude, lng: hoveredMarker.longitude }}
                onCloseClick={() => setHoveredMarker(null)}
              >
                <div>{hoveredMarker.description}</div>
              </InfoWindow>
            )}
          </GoogleMap>
        </LoadScript>
      </div>
    </div>
  );
};

export default MapView; 