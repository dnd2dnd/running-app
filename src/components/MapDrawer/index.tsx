import React, { useRef, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import WebView from 'react-native-webview';
import type { Coordinate } from '@/types/route';
import { DrawingToolbar } from './DrawingToolbar';

const MAP_HTML = `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: 100vw; height: 100vh; overflow: hidden; }
    #map { width: 100%; height: 100%; }
    .leaflet-container.crosshair-cursor { cursor: crosshair; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    var map = L.map('map', { zoomControl: true }).setView([37.5665, 126.978], 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    var polyline = null;
    var startMarker = null;
    var endMarker = null;
    var isDrawing = false;

    map.on('click', function(e) {
      if (!isDrawing) return;
      var msg = JSON.stringify({ type: 'tap', lat: e.latlng.lat, lng: e.latlng.lng });
      window.ReactNativeWebView.postMessage(msg);
    });

    function updateRoute(coords) {
      if (polyline) { map.removeLayer(polyline); polyline = null; }
      if (startMarker) { map.removeLayer(startMarker); startMarker = null; }
      if (endMarker) { map.removeLayer(endMarker); endMarker = null; }

      if (coords.length >= 2) {
        var latLngs = coords.map(function(c) { return [c.lat, c.lng]; });
        polyline = L.polyline(latLngs, { color: '#FF6B35', weight: 4 }).addTo(map);
      }
      if (coords.length > 0) {
        startMarker = L.circleMarker([coords[0].lat, coords[0].lng], {
          radius: 8, color: '#2ecc71', fillColor: '#2ecc71', fillOpacity: 1, weight: 2,
        }).addTo(map);
      }
      if (coords.length > 1) {
        var last = coords[coords.length - 1];
        endMarker = L.circleMarker([last.lat, last.lng], {
          radius: 8, color: '#e74c3c', fillColor: '#e74c3c', fillOpacity: 1, weight: 2,
        }).addTo(map);
      }
    }

    function setDrawingMode(enabled) {
      isDrawing = enabled;
      if (enabled) {
        map.getContainer().classList.add('crosshair-cursor');
      } else {
        map.getContainer().classList.remove('crosshair-cursor');
      }
    }
  </script>
</body>
</html>`;

type Props = {
  coordinates: Coordinate[];
  isDrawing: boolean;
  onToggleDrawing: () => void;
  onAddCoordinate: (coord: Coordinate) => void;
  onUndo: () => void;
  onClear: () => void;
};

export function MapDrawer({
  coordinates,
  isDrawing,
  onToggleDrawing,
  onAddCoordinate,
  onUndo,
  onClear,
}: Props) {
  const webViewRef = useRef<WebView>(null);

  useEffect(() => {
    webViewRef.current?.injectJavaScript(
      `updateRoute(${JSON.stringify(coordinates)}); true;`,
    );
  }, [coordinates]);

  useEffect(() => {
    webViewRef.current?.injectJavaScript(`setDrawingMode(${isDrawing}); true;`);
  }, [isDrawing]);

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{ html: MAP_HTML }}
        style={styles.map}
        originWhitelist={['*']}
        onMessage={(e) => {
          try {
            const data = JSON.parse(e.nativeEvent.data) as { type: string; lat: number; lng: number };
            if (data.type === 'tap' && isDrawing) {
              onAddCoordinate({ lat: data.lat, lng: data.lng });
            }
          } catch {
            // 파싱 실패 무시
          }
        }}
        scrollEnabled={false}
        javaScriptEnabled
        domStorageEnabled
      />
      <DrawingToolbar
        isDrawing={isDrawing}
        hasPoints={coordinates.length > 0}
        onToggleDrawing={onToggleDrawing}
        onUndo={onUndo}
        onClear={onClear}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});
