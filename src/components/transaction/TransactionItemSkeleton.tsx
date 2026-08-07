import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { COLORS, RADIUS, SPACING } from "../../constants/theme";

export const TransactionItemSkeleton = () => {
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 500 }),
        withTiming(0.5, { duration: 500 })
      ),
      -1,
      true
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.iconContainer, animatedStyle]} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Animated.View style={[styles.categoryName, animatedStyle]} />
          <Animated.View style={[styles.amount, animatedStyle]} />
        </View>
        <View style={styles.footer}>
          <Animated.View style={[styles.note, animatedStyle]} />
          <Animated.View style={[styles.date, animatedStyle]} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.md,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.sm,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.gray[200],
    marginRight: SPACING.md,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  categoryName: {
    width: "40%",
    height: 16,
    backgroundColor: COLORS.gray[200],
    borderRadius: 4,
  },
  amount: {
    width: "25%",
    height: 16,
    backgroundColor: COLORS.gray[200],
    borderRadius: 4,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  note: {
    width: "50%",
    height: 12,
    backgroundColor: COLORS.gray[100],
    borderRadius: 4,
  },
  date: {
    width: "20%",
    height: 12,
    backgroundColor: COLORS.gray[100],
    borderRadius: 4,
  },
});
