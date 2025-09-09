import React from 'react';
import { Marker, Popup, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';

// Icon definitions (Declared only once)
const greenIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});
const yellowIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-yellow.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});
const orangeIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});
const redIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});

const getIcon = (magnitude) => {
  if (magnitude > 5) return redIcon;
  if (magnitude > 4) return orangeIcon;
  if (magnitude > 3) return yellowIcon;
  return greenIcon;
};

export const Legend = () => (
    <div className="legend">
        <h4>Magnitude</h4>
        <div><img src={redIcon.options.iconUrl} alt="red icon" /> &gt; 5 </div>
        <div><img src={orangeIcon.options.iconUrl} alt="orange icon" /> 4 - 5 </div>
        <div><img src={yellowIcon.options.iconUrl} alt="yellow icon" /> 3 - 4 </div>
        <div><img src={greenIcon.options.iconUrl} alt="green icon" /> &lt; 3 </div>
    </div>
);

// This component handles the markers and their events
const MapContents = ({ earthquakes }) => {
  const map = useMap();

  return (
    <>
      {earthquakes.map(earthquake => {
        const { geometry, properties, id } = earthquake;
        const position = [geometry.coordinates[1], geometry.coordinates[0]];

        return (
          <Marker
            key={id}
            position={position}
            icon={getIcon(properties.mag)}
            eventHandlers={{
              dblclick: () => {
                map.flyTo(position, 10);
              },
            }}
          >
            <Tooltip sticky>Magnitude: {properties.mag.toFixed(2)}</Tooltip>
            <Popup>
              <b>Location:</b> {properties.place} <br />
              <b>Magnitude:</b> {properties.mag.toFixed(2)} <br />
              <b>Time:</b> {new Date(properties.time).toLocaleString()}
            </Popup>
          </Marker>
        );
      })}
    </>
  );
};

export default MapContents;