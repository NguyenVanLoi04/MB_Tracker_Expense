import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeIn, FadeInDown, Layout } from "react-native-reanimated";
import { COLORS, SPACING } from "../../constants/theme";
import { Transaction } from "../../interfaces/transaction/interface";
import { Icon } from "../Icon";
import { TransactionItem } from "../TransactionItem";

interface RecentTransactionsListProps {
  transactions: Transaction[];
  onSeeAll: () => void;
  onTransactionPress: (transaction: Transaction) => void;
}

export const RecentTransactionsList = React.memo(({
  transactions,
  onSeeAll,
  onTransactionPress,
}: RecentTransactionsListProps) => {
  return (
    <Animated.View entering={FadeIn.delay(600)} layout={Layout.springify()}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Giao dịch gần đây</Text>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={styles.seeAll}>Tất cả</Text>
        </TouchableOpacity>
      </View>

      {transactions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconContainer}>
            <Icon name="receipt" size={48} color={COLORS.gray[300]} />
          </View>
          <Text style={styles.emptyText}>Chưa có giao dịch nào</Text>
          <Text style={styles.emptySubtext}>
            Nhấn để bắt đầu theo dõi chi tiêu của bạn
          </Text>
        </View>
      ) : (
        <View style={styles.transactionList}>
          {transactions.map((item, index) => (
            <Animated.View
              key={item.id}
              entering={FadeInDown.delay(700 + index * 100)}
              layout={Layout.springify()}
            >
              <TransactionItem
                transaction={item}
                onPress={onTransactionPress}
              />
            </Animated.View>
          ))}
        </View>
      )}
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
  seeAll: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "600",
  },
  transactionList: {
    paddingHorizontal: SPACING.lg,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.gray[100],
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: "center",
  },
});
