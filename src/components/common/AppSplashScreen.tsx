import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { COLORS, RADIUS, SPACING } from "../../constants/theme";

const { width } = Dimensions.get("window");

export const AppSplashScreen = () => {
  return (
    <View style={styles.container}>
      {/* Background Soft Glow Orbs */}
      <View style={styles.glowOrb1} />
      <View style={styles.glowOrb2} />

      {/* Center Content */}
      <View style={styles.centerContent}>
        {/* Micro Badge */}
        <View style={styles.badge}>
          <View style={styles.badgeDot} />
          <Text style={styles.badgeText}>FINANCE MANAGEMENT</Text>
        </View>

        {/* Minimalist Modern Typography */}
        <View style={styles.titleContainer}>
          <Text style={styles.titleExpense}>Expense</Text>
          <Text style={styles.titleTracker}>Tracker</Text>
        </View>

        {/* Subtitle */}
        <Text style={styles.subtitle}>Quản Lý Chi Tiêu Thông Minh</Text>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.copyrightText}>Powered by AI & Automation</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#061325", // Premium deep dark navy
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  glowOrb1: {
    position: "absolute",
    top: -width * 0.2,
    left: -width * 0.2,
    width: width * 1.2,
    height: width * 1.2,
    borderRadius: (width * 1.2) / 2,
    backgroundColor: "rgba(16, 185, 129, 0.08)",
  },
  glowOrb2: {
    position: "absolute",
    bottom: -width * 0.2,
    right: -width * 0.2,
    width: width * 1.2,
    height: width * 1.2,
    borderRadius: (width * 1.2) / 2,
    backgroundColor: "rgba(99, 102, 241, 0.08)",
  },
  centerContent: {
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    marginBottom: SPACING.lg,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "rgba(255, 255, 255, 0.8)",
    letterSpacing: 2,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 8,
  },
  titleExpense: {
    fontSize: 40,
    fontWeight: "900",
    color: COLORS.white,
    letterSpacing: -1,
  },
  titleTracker: {
    fontSize: 40,
    fontWeight: "900",
    color: COLORS.primary,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "rgba(255, 255, 255, 0.6)",
    letterSpacing: 1,
    marginTop: SPACING.xs,
  },
  footer: {
    position: "absolute",
    bottom: 50,
    alignItems: "center",
  },
  copyrightText: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.4)",
    fontWeight: "400",
    letterSpacing: 0.5,
  },
});
