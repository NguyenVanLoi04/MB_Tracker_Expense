import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import * as NavigationBar from "expo-navigation-bar";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { Platform, View } from "react-native";
import { COLORS, DARK_COLORS } from "../src/constants/theme";
import "react-native-reanimated";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { Provider, useDispatch, useSelector } from "react-redux";
import { AppSplashScreen } from "../src/components/common/AppSplashScreen";
import { STORAGE_KEYS } from "../src/constants/storage";
import { ExpenseProvider } from "../src/context/ExpenseContext";
import { SettingsProvider, useSettings } from "../src/context/SettingsContext";
import { useColorScheme } from "../src/hooks/use-color-scheme";
import { setStoredUserName } from "../src/mock/mockStore";
import { RootState, store } from "../src/store";
import {
  completeInitialization,
  setToken,
  setUser,
} from "../src/store/slices/authSlice";

// Create a client
const queryClient = new QueryClient();

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [appReady, setAppReady] = useState(false);

  const [loaded] = useFonts({});

  useEffect(() => {
    if (loaded) {
      const prepareApp = async () => {
        try {
          if (Platform.OS === "android") {
            await NavigationBar.setVisibilityAsync("hidden");
            await NavigationBar.setBehaviorAsync("overlay-swipe");
          }
        } catch (e) {
          console.warn("NavigationBar initialization warning:", e);
        }

        try {
          await new Promise((resolve) => setTimeout(resolve, 1200));
          setAppReady(true);
          await SplashScreen.hideAsync();
        } catch (e) {
          console.warn("SplashScreen hide warning:", e);
          setAppReady(true);
        }
      };

      prepareApp();
    }
  }, [loaded]);

  if (!loaded || !appReady) {
    return <AppSplashScreen />;
  }

  return (
    <Provider store={store}>
      <InitialAuthLoader>
        <QueryClientProvider client={queryClient}>
          <SettingsProvider>
            <ExpenseProvider>
              <AppContent />
            </ExpenseProvider>
          </SettingsProvider>
        </QueryClientProvider>
      </InitialAuthLoader>
    </Provider>
  );
}

function AppContent() {
  const { isDarkMode } = useSettings();
  const themeColors = isDarkMode ? DARK_COLORS : COLORS;

  useEffect(() => {
    if (Platform.OS === "android") {
      NavigationBar.setBackgroundColorAsync(themeColors.background);
      NavigationBar.setButtonStyleAsync(isDarkMode ? "light" : "dark");
    }
  }, [isDarkMode, themeColors]);

  const customTheme = {
    ...(isDarkMode ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDarkMode ? DarkTheme.colors : DefaultTheme.colors),
      background: themeColors.background,
      card: themeColors.white,
    },
  };

  return (
    <SafeAreaProvider style={{ flex: 1, backgroundColor: themeColors.background }}>
      <ThemeProvider value={customTheme}>
        <Stack initialRouteName="index" screenOptions={{ contentStyle: { backgroundColor: themeColors.background } }}>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="profile" options={{ headerShown: false }} />
          <Stack.Screen name="security" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style={isDarkMode ? "light" : "dark"} />
        <Toast autoHide={true} visibilityTime={2500} topOffset={50} />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function InitialAuthLoader({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  const { isInitialized } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const loadSavedUser = async () => {
      try {
        const savedName = await AsyncStorage.getItem(STORAGE_KEYS.USER_NAME);
        const token = await AsyncStorage.getItem(STORAGE_KEYS.USER_TOKEN);

        if (savedName || token) {
          const userName = savedName || "Nguyễn Văn Lợi";
          setStoredUserName(userName);
          dispatch(
            setUser({
              id: 1,
              name: userName,
              userName: userName.toLowerCase().replace(/\s+/g, ""),
              isAdmin: false,
              categoryCount: 12,
              transactionCount: 10,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            })
          );
          dispatch(setToken(token || "mock_session_token"));
        } else {
          dispatch(completeInitialization());
        }
      } catch (e) {
        console.error("Failed to load user name", e);
        dispatch(completeInitialization());
      }
    };
    loadSavedUser();
  }, [dispatch]);

  if (!isInitialized) {
    return <AppSplashScreen />;
  }

  return <>{children}</>;
}
