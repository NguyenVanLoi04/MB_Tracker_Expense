import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../../constants/theme";
import { formatCurrency } from "../../utils";

interface ChartData {
  day: string;
  amount: number;
}

interface SpendingChartProps {
  data: ChartData[];
  title: string;
}

const StaticPillBar = ({
  height,
  isSelected,
  isMax,
  onPress,
}: {
  height: number;
  isSelected: boolean;
  isMax: boolean;
  onPress: () => void;
}) => {
  const barHeight = Math.max(height, 12);

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={styles.barTouchArea}
    >
      <View style={styles.trackBackground}>
        <View
          style={[
            styles.pillBar,
            {
              height: barHeight,
              backgroundColor: isSelected
                ? COLORS.primary
                : isMax
                ? "#059669"
                : COLORS.primaryLight,
            },
            isSelected && styles.pillBarSelected,
          ]}
        />
      </View>
    </TouchableOpacity>
  );
};

export const SpendingChart = ({ data, title }: SpendingChartProps) => {
  const totalAmount = data.reduce((sum, d) => sum + d.amount, 0);
  const maxAmount = Math.max(...data.map((d) => d.amount), 1);
  const averageAmount = Math.round(totalAmount / (data.length || 1));

  const [selectedIndex, setSelectedIndex] = useState<number>(data.length - 1);
  const selectedData = data[selectedIndex] || { day: "", amount: 0 };

  const percentageOfTotal =
    totalAmount > 0
      ? Math.round((selectedData.amount / totalAmount) * 100)
      : 0;

  return (
    <View style={styles.container}>
      {/* Top Accent Stripe */}
      <View style={styles.accentStripe} />

      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerTitleRow}>
          <View style={styles.tagBadge}>
            <Text style={styles.tagBadgeText}>Báo cáo tuần</Text>
          </View>
          <Text style={styles.titleText}>{title}</Text>
        </View>

        {/* Selected Day Amount Display */}
        <View style={styles.valueRow}>
          <View>
            <Text style={styles.amountText}>
              {formatCurrency(selectedData.amount)}
            </Text>
            <Text style={styles.subDayText}>
              {selectedData.day
                ? `Chi tiêu thứ ${selectedData.day} (${percentageOfTotal}% tuần)`
                : "Chưa chọn ngày"}
            </Text>
          </View>

          {/* Quick Average Pill */}
          <View style={styles.avgPill}>
            <Text style={styles.avgPillLabel}>TB/ngày</Text>
            <Text style={styles.avgPillValue}>
              {formatCurrency(averageAmount)}
            </Text>
          </View>
        </View>
      </View>

      {/* Static Chart Area */}
      <View style={styles.chartContainer}>
        {/* Background Grid Lines */}
        <View style={styles.gridContainer}>
          <View style={styles.gridLine} />
          <View style={styles.gridLine} />
          <View style={styles.gridLine} />
        </View>

        <View style={styles.barsRow}>
          {data.map((item, index) => {
            const barHeight = (item.amount / maxAmount) * 110;
            const isSelected = selectedIndex === index;
            const isMax = item.amount === maxAmount && item.amount > 0;

            return (
              <View key={item.day || index} style={styles.column}>
                {isSelected && item.amount > 0 && (
                  <View style={styles.tooltipPill}>
                    <Text style={styles.tooltipText}>
                      {Math.round(item.amount / 1000)}k
                    </Text>
                  </View>
                )}

                <StaticPillBar
                  height={barHeight}
                  isSelected={isSelected}
                  isMax={isMax}
                  onPress={() => setSelectedIndex(index)}
                />

                <Text
                  style={[
                    styles.dayLabel,
                    isSelected && styles.dayLabelSelected,
                  ]}
                >
                  {item.day}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Footer Metrics */}
      <View style={styles.footer}>
        <Text style={styles.footerLabel}>Tổng chi tiêu 7 ngày qua</Text>
        <Text style={styles.footerTotal}>{formatCurrency(totalAmount)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    ...SHADOWS.md,
    overflow: "hidden",
  },
  accentStripe: {
    height: 4,
    backgroundColor: COLORS.primary,
  },
  header: {
    padding: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  headerTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.sm,
  },
  tagBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  tagBadgeText: {
    color: COLORS.primaryDark,
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  titleText: {
    fontSize: 13,
    color: COLORS.gray[500],
    fontWeight: "600",
  },
  valueRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },
  amountText: {
    fontSize: 28,
    fontWeight: "900",
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  subDayText: {
    fontSize: 12,
    color: COLORS.gray[500],
    fontWeight: "500",
    marginTop: 2,
  },
  avgPill: {
    backgroundColor: COLORS.gray[100],
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.md,
    alignItems: "flex-end",
  },
  avgPillLabel: {
    fontSize: 10,
    color: COLORS.gray[500],
    fontWeight: "600",
    textTransform: "uppercase",
  },
  avgPillValue: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
  },
  chartContainer: {
    height: 175,
    paddingHorizontal: SPACING.md,
    position: "relative",
    justifyContent: "flex-end",
  },
  gridContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "space-between",
    paddingVertical: 25,
    paddingHorizontal: SPACING.md,
  },
  gridLine: {
    height: 1,
    backgroundColor: COLORS.gray[100],
    width: "100%",
  },
  barsRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    height: 150,
  },
  column: {
    flex: 1,
    alignItems: "center",
    position: "relative",
  },
  tooltipPill: {
    position: "absolute",
    top: -24,
    backgroundColor: COLORS.gray[900],
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
    zIndex: 10,
  },
  tooltipText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "700",
  },
  barTouchArea: {
    height: 120,
    width: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  trackBackground: {
    height: 110,
    width: 18,
    backgroundColor: COLORS.gray[100],
    borderRadius: RADIUS.full,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  pillBar: {
    width: "100%",
    borderRadius: RADIUS.full,
  },
  pillBarSelected: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 4,
  },
  dayLabel: {
    fontSize: 12,
    color: COLORS.gray[400],
    marginTop: 8,
    fontWeight: "600",
  },
  dayLabelSelected: {
    color: COLORS.primaryDark,
    fontWeight: "800",
  },
  footer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.gray[50],
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[100],
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerLabel: {
    fontSize: 13,
    color: COLORS.gray[600],
    fontWeight: "500",
  },
  footerTotal: {
    fontSize: 15,
    fontWeight: "800",
    color: COLORS.text,
  },
});
