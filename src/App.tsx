import React, { useState } from 'react';
import { IntlProvider } from 'react-intl';
import 'leaflet/dist/leaflet.css';
import { markers as initialMarkers } from './data/markers';
import { Messages } from './i18n/types';
import jaMessages from './i18n/messages/ja';
import enMessages from './i18n/messages/en';
import { useMarkers } from './hooks/useMarkers';
import MapView from './components/map/MapView';
import { MarkerData } from './types';

const messages: Record<string, Messages> = {
  ja: jaMessages,
  en: enMessages
};

const App: React.FC = () => {
  const [locale, setLocale] = useState<'ja' | 'en'>('en');
  const {
    markers,
    selectedMarker,
    setSelectedMarker,
    addMarker,
    editMarker,
    deleteMarker
  } = useMarkers(initialMarkers);

  return (
    <IntlProvider messages={messages[locale]} locale={locale}>
      <div style={{ height: "100vh", width: "100%" }}>
        <div style={{ position: 'absolute', right: 60, top: 16, zIndex: 1000 }}>
          <select
            value={locale}
            onChange={(e) => setLocale(e.target.value as 'ja' | 'en')}
            style={{ padding: '5px' }}>
            <option value="ja">日本語</option>
            <option value="en">English</option>
          </select>
        </div>
        <MapView
          markers={markers}
          selectedMarker={selectedMarker}
          onMarkerSelect={setSelectedMarker}
          onMarkerAdd={addMarker}
          onMarkerDelete={deleteMarker}
          onMarkerEdit={(updatedMarker) => {
            const oldMarker = markers.find(marker => marker.id === updatedMarker.id);
            if (oldMarker) {
              editMarker(oldMarker, updatedMarker);
            }
          }}
        />
      </div>
    </IntlProvider>
  );
};

export default App;
