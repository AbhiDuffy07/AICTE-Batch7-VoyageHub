// Native (Android/iOS): use react-native-maps as before.
// The web build picks up Maps.web.js instead, because react-native-maps
// does not run in the browser.
import MapView, { Marker } from "react-native-maps";

export { Marker };
export default MapView;
