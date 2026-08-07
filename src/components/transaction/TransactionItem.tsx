import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { CATEGORIES } from "../../constants/categories";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../../constants/theme";
import { ETransactionType } from "../../enums/transaction";
import { Transaction } from "../../interfaces/transaction/interface";
import { formatCurrency, formatFullDateTime } from "../../utils";
import { Icon } from "../common/Icon";

interface TransactionItemProps {
  transaction: Transaction;
  onPress?: (transaction: Transaction) => void;
}

export const TransactionItem = React.memo(
  ({ transaction, onPress }: TransactionItemProps) => {
    const category =
      transaction.category ||
      CATEGORIES.find((c) => c.id === transaction.categoryId) ||
      CATEGORIES[7];
    const isExpense = transaction.type === ETransactionType.EXPENSE;

    return (
      <Pressable
        style={({ pressed }) => [styles.container, pressed && styles.pressed]}
        onPress={() => onPress?.(transaction)}
      >
        {/* Category Soft Icon Circle */}
        <View
          style={[
            styles.iconBox,
            { backgroundColor: (category.color || COLORS.primary) + "18" },
          ]}
        >
          <Icon
            name={category.icon || "tag"}
            size={20}
            color={category.color || COLORS.primary}
          />
        </View>

        {/* Info Column */}
        <View style={styles.infoCol}>
          <View style={styles.topRow}>
            <Text style={styles.noteTitle} numberOfLines={1}>
              {transaction.note || category.name}
            </Text>
            <Text
              style={[
                styles.amountText,
                { color: isExpense ? COLORS.danger : COLORS.success },
              ]}
            >
              {isExpense ? "-" : "+"}
              {formatCurrency(transaction.amount)}
            </Text>
          </View>

          <View style={styles.bottomRow}>
            <View style={styles.categoryPill}>
              <Text
                style={[
                  styles.categoryPillText,
                  { color: category.color || COLORS.gray[600] },
                ]}
              >
                {category.name}
              </Text>
            </View>

            <Text style={styles.dateText}>
              {formatFullDateTime(transaction.transactionDate)}
            </Text>
          </View>
        </View>
      </Pressable>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.md,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
    borderWidth: 1,
    borderColor: COLORS.gray[100],
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  infoCol: {
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  noteTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
    flex: 1,
    marginRight: SPACING.sm,
  },
  amountText: {
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: -0.2,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  categoryPill: {
    backgroundColor: COLORS.gray[100],
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
  },
  categoryPillText: {
    fontSize: 11,
    fontWeight: "700",
  },
  dateText: {
    fontSize: 11,
    color: COLORS.gray[400],
    fontWeight: "500",
  },
});
