// Web date picker: a native browser <input type="date"> that calls onChange
// the same way @react-native-community/datetimepicker does on Android:
// onChange({ type: "set" }, date) or onChange({ type: "dismissed" }, undefined).
import React, { useEffect, useRef } from "react";
import { View } from "react-native";

const toInputValue = (d) => {
  if (!d) return "";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

const fromInputValue = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export default function DatePicker({ value, minimumDate, maximumDate, onChange }) {
  const ref = useRef(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.focus();
    try {
      if (typeof el.showPicker === "function") el.showPicker();
    } catch {
      // Some browsers only allow showPicker on a direct click; the field is still usable.
    }
  }, []);

  const finish = (event, date) => {
    if (done.current) return;
    done.current = true;
    if (onChange) onChange(event, date);
  };

  return (
    <View style={{ paddingVertical: 8 }}>
      <input
        ref={ref}
        type="date"
        defaultValue={toInputValue(value)}
        min={toInputValue(minimumDate)}
        max={toInputValue(maximumDate)}
        onChange={(e) => {
          if (e.target.value) finish({ type: "set" }, fromInputValue(e.target.value));
        }}
        onBlur={() => finish({ type: "dismissed" }, undefined)}
        style={{
          fontSize: 16,
          padding: 10,
          borderRadius: 10,
          border: "1px solid #c4b5fd",
          width: "100%",
          boxSizing: "border-box",
        }}
      />
    </View>
  );
}
