import type { ComponentType } from "react";
import { Platform } from "react-native";
import DeviceWebViewNative from "./DeviceWebView.native";
import DeviceWebViewWeb from "./DeviceWebView.web";

type DeviceWebViewProps = {
  url: string;
  onLoadStart?: () => void;
  onLoadEnd?: () => void;
  onError?: (event: unknown) => void;
};

const DeviceWebView = Platform.OS === "web"
  ? (DeviceWebViewWeb as ComponentType<DeviceWebViewProps>)
  : (DeviceWebViewNative as ComponentType<DeviceWebViewProps>);

export default DeviceWebView;
