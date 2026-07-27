import React from "react";
import { ActivityIndicator, Text, View, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

type DeviceWebViewProps = {
  url: string;
  onLoadStart?: () => void;
  onLoadEnd?: () => void;
  onError?: (event: unknown) => void;
};

export default function DeviceWebView({ url, onLoadStart, onLoadEnd, onError }: DeviceWebViewProps) {
  return (
    <WebView
      originWhitelist={["*"]}
      source={{ uri: url }}
      onLoadStart={onLoadStart}
      onLoadEnd={onLoadEnd}
      onError={onError}
      javaScriptEnabled
      domStorageEnabled
      startInLoadingState
      renderLoading={() => (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#72d6ff" />
          <Text style={styles.loadingText}>Carregando ASCEND...</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  loadingOverlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#030611"
  },
  loadingText: {
    color: "#98afcf",
    fontSize: 14,
    marginTop: 12
  }
});
