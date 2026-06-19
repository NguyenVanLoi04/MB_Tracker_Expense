import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn, FadeInDown, Layout } from "react-native-reanimated";
import { COLORS, RADIUS, SPACING } from "../../constants/theme";
import { CategoryStat } from "../../interfaces/category/interface";
import { formatCurrency } from "../../utils";
import { Icon } from "../Icon";

interface CategoryStatsProps {
  categoryStats: CategoryStat[];
}

export const CategoryStats = React.memo(({ categoryStats }: CategoryStatsProps) => {
  if (categoryStats.length === 0) return null;

  return (
    <Animated.View
      entering={FadeInDown.delay(900)}
      layout={Layout.springify()}
    >
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Phân bổ chi tiêu</Text>
      </View>
      <View style={styles.categoryStats}>
        {categoryStats.map((item, index) => (
          <Animated.View
            key={item.id}
            entering={FadeInDown.delay(1000 + index * 50)}
            layout={Layout.springify()}
            style={styles.statItem}
          >
            <View
              style={[
                styles.statIcon,
                { backgroundColor: item.color + "15" },
              ]}
            >
              <Icon name={item.icon} size={16} color={item.color} />
            </View>
            <View style={styles.statInfo}>
              <View style={styles.statHeader}>
                <Text style={styles.statName}>{item.name}</Text>
                <Text style={styles.statValue}>
                  {formatCurrency(item.total)}
                </Text>
              </View>
              <View style={styles.progressBarBgSmall}>
                <Animated.View
                  entering={FadeIn.duration(1000).delay(
                    1100 + index * 50,
                  )}
                  style={[
                    styles.progressBarFill,
                    {
                      width: `${item.percentage}%`,
                      backgroundColor: item.color,
                    },
                  ]}
                />
              </View>
            </View>
          </Animated.View>
        ))}
      </View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
  },
  categoryStats: {
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.lg,
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.md,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.sm,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  statInfo: {
    flex: 1,
  },
  statHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  statName: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.text,
  },
  statValue: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.text,
  },
  progressBarBgSmall: {
    height: 6,
    backgroundColor: COLORS.gray[100],
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 5,
  },
});
