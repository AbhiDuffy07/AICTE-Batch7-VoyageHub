// Web version of the map: react-native-maps has no web support, so on web we
// show an OpenStreetMap embed that frames the destination and every marker.
import React, { forwardRef, useImperativeHandle, useMemo, useState } from "react";
import { View } from "react-native";

export function Marker() {
  // Markers are read by MapView below; nothing renders on its own.
  return null;
}

function collectCoords(children) {
  const coords = [];
  React.Children.forEach(children, (child) => {
    if (!child) return;
    if (Array.isArray(child)) {
      coords.push(...collectCoords(child));
      return;
    }
    const c = child.props && child.props.coordinate;
    if (c && typeof c.latitude === "number" && typeof c.longitude === "number") {
      coords.push(c);
    }
  });
  return coords;
}

function bboxFor(coords, region) {
  if (coords.length > 1) {
    const lats = coords.map((c) => c.latitude);
    const lngs = coords.map((c) => c.longitude);
    const pad = 0.02;
    return [
      Math.min(...lngs) - pad,
      Math.min(...lats) - pad,
      Math.max(...lngs) + pad,
      Math.max(...lats) + pad,
    ];
  }
  const center = coords[0] || region;
  const dLat = (region && region.latitudeDelta) || 0.15;
  const dLng = (region && region.longitudeDelta) || 0.15;
  return [
    center.longitude - dLng / 2,
    center.latitude - dLat / 2,
    center.longitude + dLng / 2,
    center.latitude + dLat / 2,
  ];
}

const MapView = forwardRef(function MapView({ style, initialRegion, children }, ref) {
  const [nonce, setNonce] = useState(0);
  const coords = useMemo(() => collectCoords(children), [children]);

  // ResultScreen calls fitToCoordinates when "Recenter" is pressed.
  useImperativeHandle(ref, () => ({
    fitToCoordinates: () => setNonce((n) => n + 1),
    animateToRegion: () => setNonce((n) => n + 1),
  }));

  if (!initialRegion && coords.length === 0) return <View style={style} />;

  const [w, s, e, n] = bboxFor(coords, initialRegion);
  const pin = coords[0] || initialRegion;
  const src =
    "https://www.openstreetmap.org/export/embed.html" +
    `?bbox=${w},${s},${e},${n}&layer=mapnik` +
    `&marker=${pin.latitude},${pin.longitude}`;

  return (
    <View style={style}>
      <iframe
        key={nonce}
        title="Trip map"
        src={src}
        style={{ border: 0, width: "100%", height: "100%" }}
        loading="lazy"
      />
    </View>
  );
});

export default MapView;
