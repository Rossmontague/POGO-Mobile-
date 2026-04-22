import { Capacitor } from "@capacitor/core";

/**
 * Initialise native plugins that need to run at app startup.
 * Safe to call on web — each plugin checks for native platform.
 */
export async function initNativePlugins() {
  if (!Capacitor.isNativePlatform()) return;

  // Status bar — light text on dark background
  const { StatusBar, Style } = await import("@capacitor/status-bar");
  await StatusBar.setStyle({ style: Style.Dark });
  await StatusBar.setBackgroundColor({ color: "#1a1a2e" });

  // Splash screen — hide after React has mounted
  const { SplashScreen } = await import("@capacitor/splash-screen");
  await SplashScreen.hide({ fadeOutDuration: 300 });
}

/**
 * Trigger a light haptic tap (for button presses, tab switches, etc.)
 */
export async function hapticTap() {
  if (!Capacitor.isNativePlatform()) return;
  const { Haptics, ImpactStyle } = await import("@capacitor/haptics");
  await Haptics.impact({ style: ImpactStyle.Light });
}
