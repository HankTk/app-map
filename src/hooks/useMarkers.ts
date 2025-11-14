import { useState } from 'react';
import { MarkerData } from '../types';

export const useMarkers = (initialMarkers: MarkerData[]) => {

  const [markers, setMarkers] = useState<MarkerData[]>(initialMarkers);
  const [selectedMarker, setSelectedMarker] = useState<MarkerData | null>(null);

  const addMarker = (newMarker: MarkerData) => {
    setMarkers([...markers, newMarker]);
  };

  const editMarker = (oldMarker: MarkerData, newMarker: MarkerData) => {
    setMarkers(markers.map(marker => 
      marker === oldMarker ? newMarker : marker
    ));
    if (selectedMarker === oldMarker) {
      setSelectedMarker(newMarker);
    }
  };

  const deleteMarker = (markerToDelete: MarkerData) => {
    setMarkers(markers.filter(marker => marker !== markerToDelete));
    if (selectedMarker === markerToDelete) {
      setSelectedMarker(null);
    }
  };

  return {
    markers,
    selectedMarker,
    setSelectedMarker,
    addMarker,
    editMarker,
    deleteMarker
  };

}; 