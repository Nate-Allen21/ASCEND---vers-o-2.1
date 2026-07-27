import React, { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import DeviceWebView from "./components/DeviceWebView";
import { buildFrontendCandidates, getMetroHost } from "./lib/connection";

export default function AppShell() {
  const host = useMemo(() => getMetroHost(), []);
  const frontendCandidates = useMemo(() => buildFrontendCandidates(host), [host]);
  const [currentUrl, setCurrentUrl] = useState(frontendCandidates[0]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isResolvingUrl, setIsResolvingUrl] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const resolveFrontendUrl = async () => {
      for (const candidate of frontendCandidates) {
        try {
          const response = await fetch(candidate, { method: "HEAD" });
          if (response.ok) {
            if (!cancelled) setCurrentUrl(candidate);
            return;
          }
        } catch {
          // Try the next candidate.
        }
      }

      if (!cancelled) {
        setErrorMessage("Não foi possível localizar o frontend local. Inicie o servidor estático na porta 5501, 5500 ou 8086.");
      }
    };

    resolveFrontendUrl().finally(() => {
      if (!cancelled) setIsResolvingUrl(false);
    });

    return () => {
      cancelled = true;
    };
  }, [frontendCandidates]);

  const handleWebViewError = () => {
    setErrorMessage("Não foi possível abrir a interface web completa. Verifique se o servidor do frontend está ativo.");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {errorMessage ? (
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Erro ao carregar</Text>
          <Text style={styles.bannerText}>{errorMessage}</Text>
          <Text style={styles.bannerText}>URL atual: {currentUrl}</Text>
        </View>
      ) : null}

      {isResolvingUrl ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#72d6ff" />
          <Text style={styles.loadingText}>Localizando frontend...</Text>
        </View>
      ) : (
        <DeviceWebView url={currentUrl} onError={handleWebViewError} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050814"
  },
  banner: {
    position: "absolute",
    top: 16,
    left: 16,
    right: 16,
    zIndex: 5,
    backgroundColor: "rgba(8, 16, 35, 0.96)",
    borderWidth: 1,
    borderColor: "rgba(0, 200, 255, 0.2)",
    borderRadius: 16,
    padding: 14
  },
  bannerTitle: {
    color: "#9ce5ff",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 4
  },
  bannerText: {
    color: "#9aa5bf",
    fontSize: 12,
    marginBottom: 8
  },
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12
  },
  loadingText: {
    color: "#9aa5bf",
    fontSize: 14
  }
});
