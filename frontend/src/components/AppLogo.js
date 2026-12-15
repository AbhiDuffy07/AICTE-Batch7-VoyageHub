import React from "react";
import { Image } from "react-native";

// VoyageHub logo mark (the map graphic from VH_icon2.png, without the wordmark),
// shown next to page titles in the headers.
export default function AppLogo({ size = 28, style }) {
  return (
    <Image
      source={require("../../assets/VH_logo_mark.png")}
      style={[
        {
          width: size,
          height: size,
          borderRadius: size * 0.22,
          marginRight: 8,
          borderWidth: 1.5,
          borderColor: "rgba(255,255,255,0.85)",
        },
        style,
      ]}
      resizeMode="cover"
      accessibilityLabel="VoyageHub logo"
    />
  );
}
