import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StatusBar, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AddTransactionModal } from "../../src/components/modals/AddTransactionModal";
import { EditTransactionModal } from "../../src/components/modals/EditTransactionModal";
import { CategoryStats } from "../../src/components/home/CategoryStats";
import { HomeHeader } from "../../src/components/home/HomeHeader";
import { RecentTransactionsList } from "../../src/components/home/RecentTransactionsList";
import { Icon } from "../../src/components/common/Icon";
import { SpendingChart } from "../../src/components/home/SpendingChart";
import { SummaryCard } from "../../src/components/home/SummaryCard";
import { TransactionDetailModal } from "../../src/components/modals/TransactionDetailModal";
import { COLORS, SHADOWS } from "../../src/constants/theme";
import { useDashboard } from "../../src/hooks/useDashboard";
import { Transaction } from "../../src/interfaces/transaction/interface";
import { useSettings } from "../../src/context/SettingsContext";
import { DARK_COLORS } from "../../src/constants/theme";

export default function DashboardScreen() {
  const { isDarkMode, t } = useSettings();
  const themeColors = isDarkMode ? DARK_COLORS : COLORS;

  const {
    summary,
    recentTransactions,
    categoryStats,
    modalVisible,
    setModalVisible,
    detailVisible,
    setDetailVisible,
    selectedTransaction,
    setSelectedTransaction,
    weeklySpending,
  } = useDashboard();

  const [editModalVisible, setEditModalVisible] = useState(false);

  const router = useRouter();
  const handleTransactionPress = React.useCallback(
    (transaction: Transaction) => {
      setSelectedTransaction(transaction);
      setDetailVisible(true);
    },
    [setSelectedTransaction, setDetailVisible]
  );

  const handleEditTransaction = (transaction: Transaction) => {
    setDetailVisible(false);
    setSelectedTransaction(transaction);
    setEditModalVisible(true);
  };

  const handleAddNewPress = () => {
    setSelectedTransaction(null);
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]} edges={["top", "left", "right"]}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
      <HomeHeader />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <SummaryCard
          balance={summary.balance}
          income={summary.income}
          expense={summary.expense}
        />

        <SpendingChart data={weeklySpending} title="Chi tiêu tuần này" />

        <RecentTransactionsList
          transactions={recentTransactions}
          onSeeAll={() => router.push("/explore")}
          onTransactionPress={handleTransactionPress}
        />

        <CategoryStats categoryStats={categoryStats} />
      </ScrollView>

      {/* Modern Static FAB */}
      <View style={styles.fabContainer}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.fab}
          onPress={handleAddNewPress}
        >
          <Icon name="plus" size={28} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {/* Dedicated Add Modal */}
      <AddTransactionModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />

      {/* Dedicated Edit Modal */}
      <EditTransactionModal
        visible={editModalVisible}
        transaction={selectedTransaction}
        onClose={() => {
          setEditModalVisible(false);
          setSelectedTransaction(null);
        }}
      />

      {/* Transaction Detail View Modal */}
      <TransactionDetailModal
        transaction={selectedTransaction}
        visible={detailVisible}
        onClose={() => {
          setDetailVisible(false);
          setSelectedTransaction(null);
        }}
        onEdit={handleEditTransaction}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 110,
  },
  fabContainer: {
    position: "absolute",
    bottom: 24,
    right: 24,
    zIndex: 100,
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primaryDark,
    justifyContent: "center",
    alignItems: "center",
    ...SHADOWS.primary,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
});
