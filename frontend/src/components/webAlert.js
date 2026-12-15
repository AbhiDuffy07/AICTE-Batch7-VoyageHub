// React Native's Alert.alert does nothing in a browser, so on the web every
// warning, error and confirmation in the app was silently skipped.
// This maps Alert.alert to the browser's alert/confirm dialogs on web only.
import { Alert, Platform } from "react-native";

if (Platform.OS === "web" && typeof window !== "undefined") {
  Alert.alert = (title, message, buttons) => {
    const text = [title, message].filter(Boolean).join("\n\n");
    const list = Array.isArray(buttons) ? buttons : [];

    if (list.length < 2) {
      window.alert(text);
      if (list[0] && list[0].onPress) list[0].onPress();
      return;
    }

    const cancel = list.find((b) => b.style === "cancel") || list[0];
    const confirm = list.find((b) => b !== cancel) || list[list.length - 1];
    if (window.confirm(`${text}\n\nOK = ${confirm.text}   ·   Cancel = ${cancel.text}`)) {
      if (confirm.onPress) confirm.onPress();
    } else if (cancel.onPress) {
      cancel.onPress();
    }
  };
}
