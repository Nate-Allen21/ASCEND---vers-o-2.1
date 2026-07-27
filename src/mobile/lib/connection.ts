import Constants from "expo-constants";

export const extractHost = (candidate?: string) => {
  if (!candidate) return null;
  try {
    const normalized = String(candidate).includes("://") ? String(candidate) : `http://${String(candidate)}`;
    return new URL(normalized).hostname;
  } catch {
    return String(candidate).split(":")[0] || null;
  }
};

export const getMetroHost = () => {
  const c = Constants as any;
  for (const candidate of [c.expoConfig?.hostUri, c.expoGoConfig?.debuggerHost, c.expoConfig?.debuggerHost]) {
    const host = extractHost(candidate);
    if (host) return host;
  }
  return "127.0.0.1";
};

export const buildApiBaseUrl = (host: string) => `http://${host}:8082/api`;

export const buildFrontendCandidates = (host: string) => {
  const hosts = Array.from(new Set([host, "127.0.0.1", "localhost", "10.0.2.2"]));
  const ports = ["5501", "5500", "8086"];
  const paths = ["/", "/index.html"];
  const urls = new Set<string>();

  hosts.forEach((candidateHost) => {
    ports.forEach((port) => {
      paths.forEach((path) => {
        const url = new URL(`http://${candidateHost}:${port}${path}`);
        url.searchParams.set("apiBase", buildApiBaseUrl(host));
        urls.add(url.toString());
      });
    });
  });

  return Array.from(urls);
};
