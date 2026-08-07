import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../../constants/theme";
import { CategoryStat } from "../../interfaces/category/interface";
import { formatCurrency } from "../../utils";
import { Icon } from "../common/Icon";

interface CategoryStatsProps {
  categoryStats: CategoryStat[];
}

export const CategoryStats = React.memo(({ categoryStats }: CategoryStatsProps) => {
  if (categoryStats.length === 0) return null;

  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Phân bổ chi tiêu</Text>
        <Text style={styles.sectionSubtitle}>
          {categoryStats.length} danh mục phát sinh
        </Text>
      </View>

      <View style={styles.cardContainer}>
        {categoryStats.map((item) => (
          <View key={item.id} style={styles.statRow}>
            <View
              style={[
                styles.iconBadge,
                { backgroundColor: (item.color || COLORS.primary) + "18" },
              ]}
            >
              <Icon
                name={item.icon || "tag"}
                size={18}
                color={item.color || COLORS.primary}
              />
            </View>

            <View style={styles.infoCol}>
              <View style={styles.textRow}>
                <Text style={styles.catName}>{item.name}</Text>
                <View style={styles.amountWrap}>
                  <Text style={styles.percentText}>
                    {Math.round(item.percentage)}%
                  </Text>
                  <Text style={styles.amountText}>
                    {formatCurrency(item.total)}
                  </Text>
                </View>
              </View>

              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${item.percentage}%`,
                      backgroundColor: item.color || COLORS.primary,
                    },
                  ]}
                />
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
});

CategoryStats.displayName = "CategoryStats";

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
    fontWeight: "800",
    color: COLORS.text,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: COLORS.gray[500],
    fontWeight: "500",
  },
  cardContainer: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    marginHorizontal: SPACING.lg,
    padding: SPACING.lg,
    ...SHADOWS.sm,
    borderWidth: 1,
    borderColor: COLORS.gray[100],
    gap: SPACING.md,
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  iconBadge: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.md,
    justifyContent: "center",
    alignItems: "center",
  },
  infoCol: {
    flex: 1,
  },
  textRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  catName: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
  },
  amountWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  percentText: {
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.primaryDark,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
  },
  amountText: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.text,
  },
  progressTrack: {
    height: 7,
    backgroundColor: COLORS.gray[100],
    borderRadius: RADIUS.full,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: RADIUS.full,
  },
});
