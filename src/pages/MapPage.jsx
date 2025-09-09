import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import MapContents, { Legend } from '../components/MapContents'; // Naye component ko import karein
import { fetchEarthquakeData } from '../services/earthquakeService';
import 'leaflet/dist/leaflet.css';

const MapPage = () => {
    const [allEarthquakes, setAllEarthquakes] = useState([]);
    const [filteredEarthquakes, setFilteredEarthquakes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [minMagnitude, setMinMagnitude] = useState(0);

    useEffect(() => {
        const getData = async () => {
            const data = await fetchEarthquakeData();
            setAllEarthquakes(data);
            setFilteredEarthquakes(data);
            setLoading(false);
        };
        getData();
    }, []);

    useEffect(() => {
        const filtered = allEarthquakes.filter(eq => eq.properties.mag >= minMagnitude);
        setFilteredEarthquakes(filtered);
    }, [minMagnitude, allEarthquakes]);

    if (loading) {
        return <div className="loading-fullscreen">Loading Map...</div>;
    }

    return (
        <div className="map-page-container">
            <div className="filter-container">
                <label htmlFor="magnitude-slider">Filter by minimum magnitude: <strong>{minMagnitude.toFixed(1)}</strong></label>
                <input
                    id="magnitude-slider"
                    type="range" min="0" max="8" step="0.1"
                    value={minMagnitude}
                    onChange={(e) => setMinMagnitude(parseFloat(e.target.value))}
                />
            </div>

            <MapContainer center={[20, 0]} zoom={3} scrollWheelZoom={true} className="leaflet-container">
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                <MapContents earthquakes={filteredEarthquakes} />
                <Legend />
            </MapContainer>
        </div>
    );
};

export default MapPage;