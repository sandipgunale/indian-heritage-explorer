// /components/MapComponent.tsx
// I've replaced the placeholder with a fully functional, interactive map using Leaflet.js.
// It now displays markers for each fort and allows users to interact with them.

import React, { useEffect, useRef } from 'react';
import { Fort } from '../types';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet icon issue with bundlers like Webpack/Vite
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;


interface MapComponentProps {
  forts: Fort[];
  onFortSelect: (fort: Fort) => void;
}

const MapComponent: React.FC<MapComponentProps> = ({ forts, onFortSelect }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    // Initialize the map only once
    if (mapContainerRef.current && !mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current).setView([20.5937, 78.9629], 5); // Centered on India

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapRef.current);
    }

    // Clear existing markers before adding new ones
    if (mapRef.current) {
        mapRef.current.eachLayer((layer) => {
            if (layer instanceof L.Marker) {
                mapRef.current?.removeLayer(layer);
            }
        });
    }

    // Add markers for each fort
    forts.forEach(fort => {
      const coords = fort.coordinates;
      // **FIX:** Added a robust check to ensure coordinates are valid before creating a marker.
      if (mapRef.current && Array.isArray(coords) && coords.length === 2 && typeof coords[0] === 'number' && typeof coords[1] === 'number') {
        const marker = L.marker([coords[0], coords[1]]).addTo(mapRef.current);
        
        // Create popup content
        const popupContent = `
          <div class="font-sans">
            <h3 class="font-bold text-lg mb-1">${fort.name}</h3>
            <p class="text-gray-600">${fort.location}</p>
            <button id="popup-btn-${fort.id}" class="mt-2 text-orange-600 font-semibold hover:underline">View Details</button>
          </div>
        `;
        
        marker.bindPopup(popupContent);

        // Add event listener for the button inside the popup
        marker.on('popupopen', () => {
            const btn = document.getElementById(`popup-btn-${fort.id}`);
            if (btn) {
                btn.onclick = () => onFortSelect(fort);
            }
        });
      }
    });

  }, [forts, onFortSelect]);

  return <div ref={mapContainerRef} className="h-[500px] w-full rounded-lg z-0" />;
};

export default MapComponent;
