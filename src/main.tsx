import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import App from "./App";
import { theme } from "./theme/pogoTheme";
import { GlobalStyles } from "./theme/globalStyles";
import { UserProvider } from "./context/UserContext";
import { initNativePlugins } from "./services/nativeSetup";
import { initPushNotifications } from "./services/notifications";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <UserProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </UserProvider>
    </ThemeProvider>
  </React.StrictMode>
);

// Initialise native plugins after first render
initNativePlugins();
initPushNotifications(
  (token) => {
    // TODO: send token to your backend for push targeting
    console.log("[App] Push token ready:", token.value);
  },
  (notification) => {
    // TODO: handle in-app notification display / deep linking
    console.log("[App] Notification:", notification.title, notification.body);
  },
);
