import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../../constants/theme";
import { formatCurrency } from "../../utils";

interface SummaryCardProps {
  balance: number;
  income: number;
  expense: number;
}

const LiquidMeshBackground = () => {
  const blob1Rotation = useSharedValue(0);
  const blob2Rotation = useSharedValue(0);

  useEffect(() => {
    blob1Rotation.value = withRepeat(
      withTiming(360, { duration: 18000, easing: Easing.linear }),
      -1,
      false
    );
    blob2Rotation.value = withRepeat(
      withTiming(-360, { duration: 22000, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  const styleBlob1 = useAnimatedStyle(() => ({
    transform: [{ rotate: `${blob1Rotation.value}deg` }],
  }));

  const styleBlob2 = useAnimatedStyle(() => ({
    transform: [{ rotate: `${blob2Rotation.value}deg` }],
  }));

  return (
    <View style={StyleSheet.absoluteFillObject}>
      <Animated.View style={[styles.meshOrb1, styleBlob1]} />
      <Animated.View style={[styles.meshOrb2, styleBlob2]} />
    </View>
  );
};

export const SummaryCard = ({ balance, income, expense }: SummaryCardProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.mainCard}>
        <LiquidMeshBackground />

        {/* Header */}
        <View style={styles.balanceHeader}>
          <View>
            <Text style={styles.label}>Tổng Số Dư Khả Dụng</Text>
            <Text style={styles.balance}>{formatCurrency(balance)}</Text>
          </View>
          <View style={styles.statusPill}>
            <View style={styles.liveDot} />
            <Text style={styles.statusText}>Thời gian thực</Text>
          </View>
        </View>

        {/* Glass Stats Row */}
        <View style={styles.statsGlassRow}>
          {/* Income Item */}
          <View style={styles.statItem}>
            <View style={styles.incomeDot} />
            <View>
              <Text style={styles.statLabel}>Thu nhập</Text>
              <Text style={styles.statValue}>{formatCurrency(income)}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Expense Item */}
          <View style={styles.statItem}>
            <View style={styles.expenseDot} />
            <View>
              <Text style={styles.statLabel}>Chi tiêu</Text>
              <Text style={styles.statValue}>{formatCurrency(expense)}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  mainCard: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    ...SHADOWS.primary,
    overflow: "hidden",
    position: "relative",
  },
  meshOrb1: {
    position: "absolute",
    top: -60,
    right: -40,
    width: 220,
    height: 220,
    backgroundColor: "rgba(52, 211, 153, 0.25)",
    borderRadius: 110,
  },
  meshOrb2: {
    position: "absolute",
    bottom: -80,
    left: -50,
    width: 240,
    height: 240,
    backgroundColor: "rgba(99, 102, 241, 0.2)",
    borderRadius: 120,
  },
  balanceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SPACING.xl,
  },
  label: {
    color: "rgba(255, 255, 255, 0.75)",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  balance: {
    color: COLORS.white,
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    gap: 6,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#34d399",
  },
  statusText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "700",
  },
  statsGlassRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  incomeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#34d399",
  },
  expenseDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#f43f5e",
  },
  statLabel: {
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  statValue: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "800",
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 28,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    marginHorizontal: 12,
  },
});
