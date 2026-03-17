'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, useMap, useMapEvents, ZoomControl, LayersControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Next.js/Leaflet
// This is necessary because Leaflet's default icon paths are not compatible with Webpack/Next.js out of the box
const iconRetinaUrl = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png';
const iconUrl = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png';
const shadowUrl = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png';

L.Icon.Default.mergeOptions({
    iconRetinaUrl,
    iconUrl,
    shadowUrl,
});

export type Category = 'attraction' | 'event' | 'food' | 'sport' | 'culture' | 'park';

export interface MarkerData {
    id: string;
    lat: number;
    lng: number;
    type: Category;
    name: string;
}

interface MapProps {
    center: [number, number];
    onCenterChange?: (lat: number, lng: number) => void;
    markers?: MarkerData[];
    onMarkerClick?: (id: string) => void;
}

function MapController({ center, onCenterChange }: { center: [number, number], onCenterChange?: (lat: number, lng: number) => void }) {
    const map = useMap();

    // Fly to center when prop changes
    useEffect(() => {
        if (center && !isNaN(center[0]) && !isNaN(center[1])) {
            map.flyTo(center, 13, { duration: 1.5 });
        }
    }, [center, map]);

    // Handle map movement
    useMapEvents({
        moveend: () => {
            const newCenter = map.getCenter();
            if (onCenterChange) {
                onCenterChange(newCenter.lat, newCenter.lng);
            }
        }
    });

    return null;
}

// Function to get proper icon html based on category
const getIconHtml = (type: Category) => {
    let color = '#3b82f6'; // blue
    let icon = '📍';

    if (type === 'event' || type === 'culture') { color = '#8b5cf6'; icon = '🎭'; }
    if (type === 'attraction') { color = '#ef4444'; icon = '📸'; }
    if (type === 'food') { color = '#f59e0b'; icon = '🍔'; }
    if (type === 'sport') { color = '#10b981'; icon = '⚽'; }
    if (type === 'park') { color = '#22c55e'; icon = '🌲'; }

    return `
        <div style="
            background-color: white; 
            border: 3px solid ${color}; 
            border-radius: 50%;
            width: 36px;
            height: 36px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.2);
            position: relative;
        ">
            ${icon}
            <div style="
                position: absolute;
                bottom: -6px;
                left: 50%;
                transform: translateX(-50%);
                width: 0;
                height: 0;
                border-left: 6px solid transparent;
                border-right: 6px solid transparent;
                border-top: 6px solid ${color};
            "></div>
        </div>
    `;
};

// Instead of react-leaflet Marker since Next.js sometimes struggles with its internals
import { Marker, Tooltip, Circle } from 'react-leaflet';

export default function Map({ center, onCenterChange, markers = [], onMarkerClick }: MapProps) {
    return (
        <MapContainer
            center={center}
            zoom={13}
            scrollWheelZoom={true}
            style={{ height: '100%', width: '100%', background: '#f0f0f0' }}
            zoomControl={false}
        >
            <ZoomControl position="bottomright" />

            <LayersControl position="topright">
                <LayersControl.BaseLayer checked name="Modern (Voyager)">
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    />
                </LayersControl.BaseLayer>
                <LayersControl.BaseLayer name="Light (Positron)">
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                    />
                </LayersControl.BaseLayer>
            </LayersControl>

            <MapController center={center} onCenterChange={onCenterChange} />
            
            {/* User Center Circle */}
            <Marker position={center} zIndexOffset={100} icon={L.divIcon({
                 html: `<div style="background:#ef4444;width:18px;height:18px;border-radius:50%;border:3px solid white;box-shadow:0 0 10px rgba(0,0,0,0.5);"></div>`,
                 className: 'center-dot',
                 iconSize: [18, 18],
                 iconAnchor: [9, 9]
            })}>
                <Tooltip direction="top" offset={[0, -10]} opacity={1}>
                    <strong>Search Center</strong>
                </Tooltip>
            </Marker>
            
            {/* Draw 10km Radius circle */}
            <Circle 
                center={center} 
                pathOptions={{ fillColor: 'rgb(59, 130, 246)', color: 'rgb(59, 130, 246)', opacity: 0.1, fillOpacity: 0.05, weight: 2 }} 
                radius={10000} 
            />

            {/* Render Category Markers */}
            {markers.map((marker) => {
                const icon = L.divIcon({
                    html: getIconHtml(marker.type),
                    className: 'custom-div-icon',
                    iconSize: [36, 42],
                    iconAnchor: [18, 42],
                    tooltipAnchor: [0, -42]
                });

                return (
                    <Marker 
                        key={marker.id} 
                        position={[marker.lat, marker.lng]} 
                        icon={icon}
                        eventHandlers={{
                            click: () => {
                                if (onMarkerClick) onMarkerClick(marker.id);
                            }
                        }}
                    >
                        <Tooltip direction="top" offset={[0, -42]} opacity={1} permanent={false}>
                            <strong>{marker.name}</strong>
                        </Tooltip>
                    </Marker>
                );
            })}
        </MapContainer>
    );
}
