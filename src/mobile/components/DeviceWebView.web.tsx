import React from "react";
import { StyleSheet, View } from "react-native";

type DeviceWebViewProps = {
  url: string;
};

export default function DeviceWebView({ url }: DeviceWebViewProps) {
  return (
    <View style={styles.container}>
      <iframe
        title="ASCEND Web Interface"
        src={url}
        style={styles.iframe as unknown as React.CSSProperties}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: "100vh" as any,
    backgroundColor: "#050814",
    position: "relative"
  },
  iframe: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    borderWidth: 0,
    backgroundColor: "#050814"
  }
});
