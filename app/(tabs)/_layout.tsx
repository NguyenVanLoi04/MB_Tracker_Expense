import { Icon } from "@/components/common/Icon";
import { COLORS, DARK_COLORS, SHADOWS } from "@/constants/theme";
import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useSettings } from "../../src/context/SettingsContext";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { isDarkMode, t } = useSettings();
  const themeColors = isDarkMode ? DARK_COLORS : COLORS;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: themeColors.primaryDark,
        tabBarInactiveTintColor: themeColors.gray[400],
        headerShown: false,
        sceneContainerStyle: { backgroundColor: themeColors.background },
        tabBarStyle: {
          backgroundColor: themeColors.white,
          borderTopWidth: 1,
          borderTopColor: themeColors.gray[100],
          ...SHADOWS.md,
          shadowOffset: { width: 0, height: -4 },
          height: 60 + insets.bottom,
          paddingBottom: Platform.OS === "ios" ? insets.bottom : Math.max(8, insets.bottom - 12),
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "700",
          marginBottom: Platform.OS === "ios" && insets.bottom === 0 ? 4 : 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t("overview"),
          tabBarIcon: ({ color, size }) => (
            <Icon name="layout-dashboard" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: t("history"),
          tabBarIcon: ({ color, size }) => (
            <Icon name="history" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t("settings"),
          tabBarIcon: ({ color, size }) => (
            <Icon name="settings" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
