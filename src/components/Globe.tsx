'use client';

import { useEffect, useRef, useState } from 'react';
import { Viewer, CameraFlyTo, Entity, ImageryLayer } from 'resium';
import * as Cesium from 'cesium';
import 'cesium/Build/Cesium/Widgets/widgets.css';

// Set base URL for Cesium assets
(window as any).CESIUM_BASE_URL = '/cesium';

interface GlobeProps {
    center?: [number, number]; // Lat, Lng
    onCenterChange?: (lat: number, lng: number) => void;
}

export default function Globe({ center = [20.5937, 78.9629], onCenterChange }: GlobeProps) {
    const viewerRef = useRef<any>(null);
    const [destination, setDestination] = useState<Cesium.Cartesian3 | null>(null);

    // Fly to new center when prop changes
    useEffect(() => {
        if (center) {
            setDestination(Cesium.Cartesian3.fromDegrees(center[1], center[0], 50000)); // 50km height
        }
    }, [center]);

    // Handle camera movement to update center
    const handleCameraMoveEnd = () => {
        if (viewerRef.current && viewerRef.current.cesiumElement && onCenterChange) {
            const viewer = viewerRef.current.cesiumElement;
            const camera = viewer.camera;

            // Get center of screen
            const windowPosition = new Cesium.Cartesian2(viewer.container.clientWidth / 2, viewer.container.clientHeight / 2);
            const pickRay = camera.getPickRay(windowPosition);
            const intersection = viewer.scene.globe.pick(pickRay, viewer.scene);

            if (intersection) {
                const cartographic = Cesium.Cartographic.fromCartesian(intersection);
                const lat = Cesium.Math.toDegrees(cartographic.latitude);
                const lng = Cesium.Math.toDegrees(cartographic.longitude);
                onCenterChange(lat, lng);
            }
        }
    };

    return (
        <Viewer
            ref={viewerRef}
            full
            timeline={false}
            animation={false}
            baseLayerPicker={false} // We provide our own imagery
            geocoder={false} // We have our own search
            homeButton={false}
            sceneModePicker={false}
            navigationHelpButton={false}
            onCameraMoveEnd={handleCameraMoveEnd}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        >
            {/* 1. Base Layer: Realistic Satellite Imagery (ArcGIS World Imagery via Standard Tiles) */}
            <ImageryLayer
                imageryProvider={new Cesium.UrlTemplateImageryProvider({
                    url: "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
                    credit: "Esri, Maxar, Earthstar Geographics, and the GIS User Community"
                })}
            />

            {/* 2. Overlay Layer: Clear English Labels (CartoDB Voyager Labels Only) */}
            <ImageryLayer
                imageryProvider={new Cesium.UrlTemplateImageryProvider({
                    url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}.png",
                    subdomains: ['a', 'b', 'c', 'd'],
                    credit: "Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL."
                })}
                alpha={1.0} // Ensure labels are fully opaque
            />

            {destination && <CameraFlyTo destination={destination} duration={2} />}

            {/* Example Entity (Marker) */}
            <Entity
                position={Cesium.Cartesian3.fromDegrees(77.2090, 28.6139)}
                point={{ pixelSize: 10, color: Cesium.Color.RED }}
                description="New Delhi"
            />
        </Viewer>
    );
}
